"""Phase 2 helper: Upload `data/corpus/*.md` to Vertex AI RAG Engine (RagManagedDb).

Usage (ONLY after confirming GCP budget & setting env vars):
    export VERTEX_PROJECT_ID=gen-lang-client-0649311710
    export VERTEX_LOCATION=asia-east1
    python eval/upload_rag_corpus.py --dry-run
    python eval/upload_rag_corpus.py --apply
"""

from __future__ import annotations

import argparse
import os
from pathlib import Path

CORPUS_DIR = Path(__file__).resolve().parent.parent / "data" / "corpus"


def main() -> None:
    parser = argparse.ArgumentParser(description="Upload curriculum Markdown files to Vertex AI RAG Engine.")
    parser.add_argument("--dry-run", action="store_true", default=True, help="List files without calling GCP.")
    parser.add_argument("--apply", action="store_true", help="Create RagManagedDb corpus and upload files.")
    parser.add_argument("--display-name", default="chrono-guardian-curriculum-v2")
    args = parser.parse_args()

    files = sorted(CORPUS_DIR.glob("*.md"))
    print(f"Found {len(files)} curriculum documents in {CORPUS_DIR}:")
    for f in files:
        print(f"  - {f.name} ({f.stat().st_size} bytes)")

    if not args.apply:
        print("\n[DRY RUN] No GCP resources created. Re-run with --apply after budget approval.")
        return

    project_id = os.environ["VERTEX_PROJECT_ID"]
    location = os.getenv("VERTEX_LOCATION", "asia-east1")

    import vertexai
    from vertexai import rag

    vertexai.init(project=project_id, location=location)
    embedding_cfg = rag.RagEmbeddingModelConfig(
        vertex_prediction_endpoint=rag.VertexPredictionEndpoint(
            publisher_model="publishers/google/models/text-embedding-005"
        )
    )
    corpus = rag.create_corpus(
        display_name=args.display_name,
        backend_config=rag.RagVectorDbConfig(
            rag_managed_db=rag.RagManagedDb(),
            rag_embedding_model_config=embedding_cfg,
        ),
    )
    print(f"Created RAG corpus: {corpus.name}")
    for f in files:
        rag.upload_file(corpus_name=corpus.name, path=str(f), display_name=f.name)
        print(f"Uploaded: {f.name}")


if __name__ == "__main__":
    main()
