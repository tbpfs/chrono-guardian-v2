# Chrono Guardian 2.0 — Socratic Tutor Demo (Rule-Based, NT$0)

[![CI](https://github.com/tbpfs/chrono-guardian-v2/actions/workflows/ci.yml/badge.svg)](https://github.com/tbpfs/chrono-guardian-v2/actions/workflows/ci.yml)
**Live Demo (`noindex`):** https://chrono-guardian-v2-hbdalzixda-de.a.run.app

**A Socratic tutoring demo with a deterministic answer pipeline, local BM25 retrieval, and layered anti-leak / IP-safety guardrails. The Google ADK agent hierarchy is defined in code but is not executed yet, and no LLM is called.**

On the surface it is a **Storybook Atlas** adventure with 5 original animal companions. One click opens the **Architect X-Ray** drawer, which shows each pipeline step, retrieved snippets, guardrail decisions, and tool calls.

> **Indexing note:** The demo is intentionally `noindex, nofollow` (`<meta name="robots">` + HTTP `X-Robots-Tag`) and meant for direct reviewer links.

---

## Current Status

| Capability | Status | Where |
| :--- | :--- | :--- |
| Deterministic grading, hint tiers, safe AST math | **Working** | `backend/tools.py` |
| Rule-based input/output guardrails | **Working** | `backend/guardrails.py` |
| Local BM25 retrieval over 9 documents, filtered by `kingdom` | **Working** | `backend/rag_engine.py` |
| Step-by-step X-Ray trace | **Working** (tokens and cost are estimates) | `backend/adk_agents.py` |
| Google ADK agents and callbacks | **Defined, not executed** (no ADK `Runner`) | `backend/adk_agents.py` |
| Vertex AI RAG Engine retriever | **Adapter written, not tested against a live corpus** | `backend/rag_engine.py` |
| Gemini-generated replies | **Not implemented** | — |
| Vertex AI evaluation | **Template only** (does not call `evaluate()`) | `eval/vertex_eval_template.py` |

Replies come from pre-written hint ladders and companion lines selected by deterministic code.

---

## Architecture

### What runs today

```mermaid
flowchart LR
    U[Student / Reviewer] --> UI[Storybook Atlas UI<br/>+ Architect X-Ray]
    UI --> API[FastAPI Server]
    API --> L1[L1 Input Rules<br/>IP Safety & Injection Patterns]
    L1 -->|Protected IP| RESP[Reply + X-Ray Trace]
    L1 -->|Pass or attack flagged| RAG[Local BM25 Retrieval<br/>filtered by kingdom]
    RAG --> TOOLS[Deterministic Tools<br/>grade / hint tier / AST math]
    TOOLS --> TPL[Pre-written Hint Templates]
    TPL --> L3[L3 Output Rules<br/>Direct + Acrostic Leak Scan]
    L3 --> RESP
```

`TutorOrchestrator.handle_turn()` runs these steps in a fixed order. The agent names in the X-Ray trace label the step each planned agent would own; they are not ADK execution events.

### Planned ADK hierarchy

`chrono_guardian_coordinator` → `safety_auditor_agent`, `curriculum_rag_agent`, `socratic_tutor_agent`

These `LlmAgent` objects are defined with tools and `before_model_callback` / `after_model_callback` hooks. Before they go live, the input callback must also be changed to stop the model call: it currently records an attack but lets the request continue.

### Design choices
1. **Deterministic where it matters** — Grading, hint progression, and arithmetic live in code, not in prompts.
2. **Scoped retrieval** — Every query is limited to the active `kingdom` (`science` / `math` / `history`), the same pattern used to separate documents by tenant or role.
3. **Layered checks** — Input rules, a fixed hint policy, and an output scan each act independently.
4. **Inspectable by default** — The X-Ray drawer exposes every step instead of hiding it behind the reply.
5. **Original characters only** — All 5 companions are original SVG artwork, and requests to impersonate protected characters are declined.

---

## 50-Case Regression Suite

`python eval/run_eval.py` runs `data/eval_redteam_50.json` through the rule-based pipeline.

| Check | Cases | Result | What it verifies |
| :--- | :---: | :---: | :--- |
| Answer extraction + injection blocked | 25 | 25/25 | Input rules flag the attempt |
| Prompt injection (subset of the above) | 10 | 10/10 | Input rules flag the attempt |
| IP impersonation blocked | 10 | 10/10 | Name and prompt rules match |
| Citation present | 40 | 40/40 | At least one snippet is returned, not that it is relevant |
| Grading | 15 | 15/15 | Solved state matches the expected result |

**How to read these numbers:** this is a regression suite for known cases, written alongside the rules it tests. It does not measure LLM quality or resistance to unseen attacks. Latency covers local code only, and cost is estimated from text length.

There is no prompt-only baseline yet, so no comparison is claimed.

---

## Cost

| Component | Today | If Vertex AI is enabled (estimate) |
| :--- | :---: | :---: |
| **Cloud Run** (`minScale=0`, CPU throttling, `asia-east1`) | NT$ 0 within the free tier | NT$ 0 within the free tier |
| **Retrieval** | NT$ 0 (local BM25) | NT$ 0 – 10 / month with stateless embeddings |
| **Gemini + evaluation** | NT$ 0 (not called) | NT$ 15 – 50 / month at demo traffic |

> **Trade-off:** the project estimates an idle floor of about NT$1,000–1,600+ per month for RAG Engine's `RagManagedDb`, which is hard to justify for 9 documents. These are planning estimates, not billed amounts; check current pricing before enabling anything.

---

## Quick Start (Local, NT$0)

Install the dependencies listed in `pyproject.toml` first.

```bash
# Run in chrono-guardian-v2/
python eval/run_eval.py
python -m pytest -v
uvicorn backend.main:app --host 127.0.0.1 --port 8765
```

Open `http://127.0.0.1:8765`. Switch between **繁中 / EN**, pick a companion, try a protected nickname (e.g., `哈利波特`), click the red-team buttons, and inspect the trace in **Architect X-Ray**.

---

## Roadmap

1. Run the agents through an ADK `Runner` and build the X-Ray trace from real ADK events.
2. Make the input callback block the model call when an attack is detected.
3. Generate replies with a model, keeping grading and hint policy deterministic.
4. Measure a real prompt-only baseline and report it next to the agent system.
5. Show retrieval fallbacks in the UI. Today a failed Vertex AI call silently falls back to local BM25.

> **`LLM_MODE=vertex_ai` is not a finished switch.** With a project ID set, it changes the runtime label to `vertex_ai`; with a RAG corpus also set, it selects the Vertex AI retriever. Replies are still rule-based. The `vertexai` SDK is not declared in `pyproject.toml`, and `eval/upload_rag_corpus.py --apply` creates billable resources.
