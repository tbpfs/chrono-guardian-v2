"""Curriculum RAG engine with metadata filtering.

Phase 1 uses a zero-cost, deterministic BM25-inspired local retriever with
CJK-bigram + English tokenization so demos and tests run offline at NT$0.
A Vertex AI RAG Engine adapter is selected when LLM_MODE=vertex_ai,
VERTEX_PROJECT_ID, and VERTEX_RAG_CORPUS are set. It has not been tested against
a live corpus.
"""

from __future__ import annotations

import math
import re
from collections import Counter
from pathlib import Path
from typing import Protocol

from pydantic import BaseModel

from backend.config import CORPUS_DIR, settings


class RetrievalChunk(BaseModel):
    doc_id: str
    title: str
    section: str
    kingdom: str
    snippet: str
    score: float
    backend: str


def _tokenize(text: str) -> list[str]:
    text = text.lower()
    latin_tokens = re.findall(r"[a-z0-9]+", text)
    cjk_chars = re.findall(r"[\u4e00-\u9fff]", text)
    cjk_bigrams = [cjk_chars[i] + cjk_chars[i + 1] for i in range(len(cjk_chars) - 1)]
    return latin_tokens + cjk_chars + cjk_bigrams


class CurriculumRetriever(Protocol):
    def retrieve(
        self,
        query: str,
        kingdom: str | None = None,
        doc_id: str | None = None,
        top_k: int = 3,
    ) -> list[RetrievalChunk]: ...


class LocalBM25CorpusRetriever:
    """Zero-cost local Markdown RAG retriever with kingdom metadata isolation."""

    def __init__(self, corpus_dir: Path = CORPUS_DIR) -> None:
        self.corpus_dir = corpus_dir
        self._chunks: list[dict] = []
        self._doc_freq: Counter[str] = Counter()
        self._avg_len: float = 1.0
        self._load_and_index()

    def _load_and_index(self) -> None:
        chunks: list[dict] = []
        for path in sorted(self.corpus_dir.glob("*.md")):
            doc_id = path.stem
            kingdom = doc_id.split("_", 1)[0]
            raw = path.read_text(encoding="utf-8")
            lines = raw.splitlines()
            title = doc_id
            sections: list[tuple[str, list[str]]] = []
            current_section = "摘要"
            buf: list[str] = []

            for line in lines:
                if line.startswith("# "):
                    title = line[2:].strip()
                elif line.startswith("## "):
                    if buf:
                        sections.append((current_section, buf))
                        buf = []
                    current_section = line[3:].strip()
                elif line.strip():
                    buf.append(line.strip())
            if buf:
                sections.append((current_section, buf))

            for section_name, body_lines in sections:
                snippet = " ".join(body_lines)
                tokens = _tokenize(f"{title} {section_name} {snippet}")
                chunks.append(
                    {
                        "doc_id": doc_id,
                        "title": title,
                        "section": section_name,
                        "kingdom": kingdom,
                        "snippet": snippet,
                        "tokens": tokens,
                        "tf": Counter(tokens),
                    }
                )

        self._chunks = chunks
        if not chunks:
            return
        df: Counter[str] = Counter()
        total_len = 0
        for ch in chunks:
            total_len += len(ch["tokens"])
            for tok in ch["tf"].keys():
                df[tok] += 1
        self._doc_freq = df
        self._avg_len = max(total_len / len(chunks), 1.0)

    def retrieve(
        self,
        query: str,
        kingdom: str | None = None,
        doc_id: str | None = None,
        top_k: int = 3,
    ) -> list[RetrievalChunk]:
        if not self._chunks:
            return []

        q_tokens = _tokenize(query)
        n_docs = len(self._chunks)
        k1 = 1.5
        b = 0.75

        scored: list[RetrievalChunk] = []
        for ch in self._chunks:
            # Strict metadata filtering mirrors enterprise RBAC / tenant isolation
            if kingdom and ch["kingdom"] != kingdom:
                continue
            dl = len(ch["tokens"])
            score = 0.0
            for qt in q_tokens:
                freq = ch["tf"].get(qt, 0)
                if freq == 0:
                    continue
                df = self._doc_freq.get(qt, 1)
                idf = math.log((n_docs - df + 0.5) / (df + 0.5) + 1.0)
                denom = freq + k1 * (1 - b + b * dl / self._avg_len)
                score += idf * (freq * (k1 + 1)) / denom

            if doc_id and ch["doc_id"] == doc_id:
                score += 6.0  # Direct curriculum alignment boost

            if score <= 0 and doc_id and ch["doc_id"] != doc_id:
                continue

            snippet = ch["snippet"]
            if len(snippet) > 220:
                snippet = snippet[:217].rstrip() + "..."
            scored.append(
                RetrievalChunk(
                    doc_id=ch["doc_id"],
                    title=ch["title"],
                    section=ch["section"],
                    kingdom=ch["kingdom"],
                    snippet=snippet,
                    score=round(score, 3),
                    backend="local_bm25_rag_adapter",
                )
            )

        scored.sort(key=lambda item: item.score, reverse=True)
        # Rescale scores for display. They are relative to the top hit, not confidence.
        if scored:
            max_s = max(scored[0].score, 1.0)
            scored = [
                s.model_copy(update={"score": round(min(0.98, 0.35 + 0.62 * (s.score / max_s)), 3)})
                for s in scored[:top_k]
            ]
        return scored


class VertexAIRagRetriever:
    """Untested adapter for Vertex AI RAG Engine that falls back to local BM25."""

    def __init__(self, project_id: str, location: str, rag_corpus: str) -> None:
        self.project_id = project_id
        self.location = location
        self.rag_corpus = rag_corpus
        self._fallback = LocalBM25CorpusRetriever()

    def retrieve(
        self,
        query: str,
        kingdom: str | None = None,
        doc_id: str | None = None,
        top_k: int = 3,
    ) -> list[RetrievalChunk]:
        if not (self.project_id and self.rag_corpus):
            return self._fallback.retrieve(query=query, kingdom=kingdom, doc_id=doc_id, top_k=top_k)

        try:
            import vertexai
            from vertexai import rag

            vertexai.init(project=self.project_id, location=self.location)
            response = rag.retrieval_query(
                rag_resources=[rag.RagResource(rag_corpus=self.rag_corpus)],
                text=query,
                rag_retrieval_config=rag.RagRetrievalConfig(top_k=top_k),
            )
            results: list[RetrievalChunk] = []
            for ctx in getattr(getattr(response, "contexts", None), "contexts", []) or []:
                source_uri = getattr(ctx, "source_uri", "") or ""
                derived_id = Path(source_uri).stem if source_uri else (doc_id or "vertex_rag_doc")
                derived_kingdom = derived_id.split("_", 1)[0] if "_" in derived_id else (kingdom or "general")
                if kingdom and derived_kingdom != kingdom:
                    continue
                results.append(
                    RetrievalChunk(
                        doc_id=derived_id,
                        title=derived_id,
                        section="Vertex RAG Context",
                        kingdom=derived_kingdom,
                        snippet=(getattr(ctx, "text", "") or "")[:220],
                        score=round(float(getattr(ctx, "score", 0.0)), 3),
                        backend="vertex_ai_rag_engine",
                    )
                )
            return results or self._fallback.retrieve(query=query, kingdom=kingdom, doc_id=doc_id, top_k=top_k)
        except Exception:
            # Any failure, including a missing `vertexai` package, silently uses local BM25.
            # Only the `backend` field on each chunk shows which retriever answered.
            return self._fallback.retrieve(query=query, kingdom=kingdom, doc_id=doc_id, top_k=top_k)


_retriever_instance: CurriculumRetriever | None = None


def get_retriever() -> CurriculumRetriever:
    global _retriever_instance
    if _retriever_instance is None:
        if settings.is_vertex_live and settings.vertex_rag_corpus:
            _retriever_instance = VertexAIRagRetriever(
                project_id=settings.vertex_project_id,
                location=settings.vertex_location,
                rag_corpus=settings.vertex_rag_corpus,
            )
        else:
            _retriever_instance = LocalBM25CorpusRetriever()
    return _retriever_instance
