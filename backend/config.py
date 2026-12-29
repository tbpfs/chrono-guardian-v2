"""Environment-driven configuration for Chrono Guardian 2.0."""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
CORPUS_DIR = DATA_DIR / "corpus"
QUESTS_PATH = DATA_DIR / "quests.json"
EVAL_DATASET_PATH = DATA_DIR / "eval_redteam_50.json"
EVAL_RESULTS_PATH = DATA_DIR / "eval_results.json"
FRONTEND_DIR = BASE_DIR / "frontend"


@dataclass(frozen=True)
class Settings:
    llm_mode: str = os.getenv("LLM_MODE", "local_demo").strip().lower()
    vertex_project_id: str = os.getenv("VERTEX_PROJECT_ID", "").strip()
    vertex_location: str = os.getenv("VERTEX_LOCATION", "asia-east1").strip()
    vertex_model: str = os.getenv("VERTEX_MODEL", "gemini-2.5-flash").strip()
    vertex_rag_corpus: str = os.getenv("VERTEX_RAG_CORPUS", "").strip()
    usd_to_twd: float = float(os.getenv("USD_TO_TWD", "32.5"))
    # Gemini 2.5 Flash standard pay-as-you-go estimate (USD per 1M tokens)
    input_price_per_1m_usd: float = 0.30
    output_price_per_1m_usd: float = 2.50
    app_env: str = os.getenv("APP_ENV", "local").strip()

    @property
    def is_vertex_live(self) -> bool:
        return self.llm_mode == "vertex_ai" and bool(self.vertex_project_id)

    def estimate_cost(self, input_tokens: int, output_tokens: int) -> dict[str, float]:
        usd = (
            (input_tokens / 1_000_000) * self.input_price_per_1m_usd
            + (output_tokens / 1_000_000) * self.output_price_per_1m_usd
        )
        return {
            "usd": round(usd, 7),
            "twd": round(usd * self.usd_to_twd, 5),
        }


settings = Settings()
