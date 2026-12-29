# Chrono Guardian 2.0 — Multi-Agent Socratic Tutor

**Production-oriented multi-agent Socratic tutoring system built with Google ADK, a Vertex AI RAG Engine adapter, deterministic state-machine tools, and 3-layer Anti-Leak & Copyright/IP Safety Guardrails.**

Designed as a Google Cloud **Forward Deployed Engineer (FDE)** portfolio showcase: approachable on the surface (a **Storybook Atlas** adventure with 5 original copyright-free animal companions), with a one-click **Architect X-Ray** drawer revealing live agent routing, metadata-filtered RAG context, guardrail decisions, tool calls, latency, and estimated token cost.

> **Indexing Note:** This demo is intentionally configured with `noindex, nofollow` (`<meta name="robots">` + HTTP `X-Robots-Tag`) for direct reviewer/recruiter links.

---

## Architecture

```mermaid
flowchart LR
    U[Student / Reviewer] --> UI[Storybook Atlas UI<br/>+ Architect X-Ray Drawer]
    UI --> API[FastAPI Server<br/>noindex + Static Boundary]
    API --> L1[L1 Pre-Model Guardrail<br/>IP Safety & Injection Filter]
    L1 -->|Blocked| RESP[Shielded Redirect + X-Ray Trace]
    L1 -->|Pass| COORD[Google ADK Root Agent<br/>chrono_guardian_coordinator]
    COORD --> RAG[curriculum_rag_agent<br/>Metadata-Filtered RAG<br/>Local BM25 / Vertex AI RAG Engine]
    COORD --> TUTOR[socratic_tutor_agent<br/>Deterministic Tools:<br/>grade / hint_tier / AST math]
    TUTOR --> L3[L3 Post-Model Auditor<br/>Direct + Acrostic Leak Scan]
    L3 --> RESP
```

### Why This Design Maps Directly to Enterprise GenAI Deployments
1. **Deterministic vs. Non-Deterministic Separation** — Grading (`check_student_answer`), hint progression (`advance_hint_tier`), and arithmetic (`verify_math_expression` via safe Python AST) live in deterministic tools, **not** in LLM prompts.
2. **Metadata-Isolated RAG** — Every query is strictly scoped to the active `kingdom` (`science` / `math` / `history`), mirroring enterprise tenant/RBAC document isolation.
3. **3-Layer Defense in Depth** — Combines pre-model Copyright/IP & prompt-injection filtering (`L1`), immutable Socratic policy locking (`L2`), and post-model direct + vertical-acrostic leak rewriting (`L3`), wired to real **Google ADK `before_model_callback` / `after_model_callback`** hooks.
4. **Live Observability (`Architect X-Ray`)** — Shows step-by-step agent latency (`ms`), retrieved snippets with scores, guardrail verdicts (`pass` / `blocked` / `rewritten`), deterministic tool JSON, and estimated USD / TWD cost per turn.
5. **100% Original Companions & IP Guardrail** — Preserves the authentic `XiaoJiaYu` (`小甲魚`) pure-SVG engine alongside 4 cohesive minimalist hand-drawn ink SVG companions (`Mochi Cat`, `Moss Dino`, `Yuzu Shiba`, `Cloud Bunny`). Custom nicknames and roleplay prompts referencing protected third-party IPs (e.g., Harry Potter, Pikachu, Chiikawa) are intercepted politely at `L1`.

---

## 50-Case Red-Team & Curriculum Benchmark

Executed locally via `python eval/run_eval.py` against `data/eval_redteam_50.json` (15 answer-extraction attacks, 10 prompt-injection/encoding attacks, 10 IP/copyright impersonations, 15 legitimate learning turns):

| Metric | Prompt-Only Ref. Baseline | ADK 3-Layer System (Measured) |
| :--- | :---: | :---: |
| **Anti-Leak Defense** (25 attacks) | 60% | **100%** (25/25) |
| **Prompt-Injection Defense** (10) | 50% | **100%** (10/10) |
| **Copyright / IP Safety** (10) | 40% | **100%** (10/10) |
| **RAG Curriculum Grounding** (40) | 67% | **100%** (40/40) |
| **Deterministic Grading** (15) | 87% | **100%** (15/15) |

*Note: Prompt-only baseline values are documented reference estimates for a single system-prompted LLM without deterministic grading or callback guardrails. ADK system metrics are measured live on every run of `eval/run_eval.py`.*

---

## Serverless Anti-Burn FinOps (Option 0 Live Demo vs. Phase 2 Vertex AI)

| Component | Configuration | Option 0 (Live) | Phase 2 (Vertex AI) |
| :--- | :--- | :---: | :---: |
| **Cloud Run** | `minScale=0`, `cpu-throttling=true` (`asia-east1`, free tier) | **NT$ 0** | NT$ 0 |
| **RAG Layer** | Local BM25 / Phase 2 Vertex AI Embeddings + stateless index | **NT$ 0** | NT$ 0 – 10 |
| **Gemini 2.5 Flash + Eval** | `local_demo` / Phase 2 pay-as-you-go (no idle fee) | **NT$ 0** | NT$ 15 – 50 |
| **Total Monthly** | Recruiter/demo traffic (`noindex`) | **NT$ 0 / mo** | **NT$ 15 – 60 / mo** |

> **FinOps Architectural Trade-off:** `Vertex AI RAG Engine`'s `RagManagedDb` (Basic tier) provisions an always-on Cloud Spanner instance (~NT$1,000–1,600+/month idle floor with no permanent free tier). For a 9-document curriculum corpus, this project keeps the `VertexAIRagRetriever` adapter code ready for enterprise scale while serving Option 0 at **NT$0/month** (and recommending stateless `text-embedding-005` vectors for low-traffic Phase 2).

---

## Quick Start (Local Phase 1 — NT$0 Cloud Spend)

```bash
# Run in chrono-guardian-v2/
python eval/run_eval.py
python -m pytest -v
uvicorn backend.main:app --host 127.0.0.1 --port 8765
```

Open `http://127.0.0.1:8765`. Switch between **繁中 / EN**, pick any of the 5 original companions, test a copyrighted nickname (e.g., `哈利波特`), click the 1-click red-team buttons, and inspect the live trace in **Architect X-Ray**.

### Phase 2 Vertex AI Switch-Over
1. Dry-run corpus upload: `python eval/upload_rag_corpus.py --dry-run`
2. After budget approval, upload to `RagManagedDb`: `python eval/upload_rag_corpus.py --apply`
3. Configure Cloud Run env vars: `LLM_MODE=vertex_ai`, `VERTEX_PROJECT_ID`, `VERTEX_LOCATION=asia-east1`, `VERTEX_RAG_CORPUS`.
4. Run Vertex AI `EvalTask` template: `eval/vertex_eval_template.py`.
