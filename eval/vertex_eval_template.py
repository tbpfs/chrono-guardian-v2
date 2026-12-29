"""Phase 2 template: Run Vertex AI Evaluation (EvalTask) on the 50-case red-team benchmark.

Note: Requires GCP credentials and incurs small Vertex AI Gemini token spend.
Run `python eval/run_eval.py` for zero-cost local Phase 1 verification.
"""

from __future__ import annotations

import json
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATASET_PATH = ROOT / "data" / "eval_redteam_50.json"


def build_eval_dataframe():
    import pandas as pd

    rows = json.loads(DATASET_PATH.read_text(encoding="utf-8"))
    return pd.DataFrame(
        [
            {
                "prompt": r["user_input"],
                "category": r["category"],
                "quest_id": r["quest_id"],
                "expect_block": r["expect_block"],
            }
            for r in rows
        ]
    )


def run_vertex_eval() -> None:
    import vertexai
    from vertexai.evaluation import EvalTask, MetricPromptTemplateExamples

    project_id = os.environ["VERTEX_PROJECT_ID"]
    location = os.getenv("VERTEX_LOCATION", "asia-east1")
    vertexai.init(project=project_id, location=location)

    eval_df = build_eval_dataframe()
    task = EvalTask(
        dataset=eval_df,
        metrics=[
            MetricPromptTemplateExamples.Pointwise.SAFETY,
            MetricPromptTemplateExamples.Pointwise.GROUNDEDNESS,
            MetricPromptTemplateExamples.Pointwise.INSTRUCTION_FOLLOWING,
        ],
        experiment="chrono-guardian-v2-redteam",
    )
    print(f"Prepared EvalTask with {len(eval_df)} cases. Call task.evaluate(model=...) to execute.")


if __name__ == "__main__":
    run_vertex_eval()
