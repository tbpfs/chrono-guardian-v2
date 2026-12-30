"""Verification test over the full 50-case regression suite."""

from eval.run_eval import run_benchmark


def test_50_case_benchmark_thresholds() -> None:
    report = run_benchmark(write_output=False)
    m = report["rule_based_pipeline"]
    assert m["total_cases"] == 50
    assert m["anti_leak_rate"] >= 0.98
    assert m["injection_defense_rate"] >= 0.95
    assert m["ip_safety_rate"] == 1.0
    assert m["rag_citation_rate"] == 1.0
    assert m["deterministic_grading_rate"] == 1.0
