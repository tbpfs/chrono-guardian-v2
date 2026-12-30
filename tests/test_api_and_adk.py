"""Integration tests for FastAPI endpoints, static boundary security, and planned ADK agents."""

from pathlib import Path

from fastapi.testclient import TestClient

from backend.adk_agents import root_agent
from backend.main import app
from backend.tools import verify_math_expression

client = TestClient(app)


def test_planned_adk_agent_hierarchy_is_defined() -> None:
    assert root_agent.name == "chrono_guardian_coordinator"
    sub_names = {a.name for a in root_agent.sub_agents}
    assert {"safety_auditor_agent", "curriculum_rag_agent", "socratic_tutor_agent"} <= sub_names


def test_safe_math_ast_verifier() -> None:
    res = verify_math_expression("(28 - 10 * 2) / (4 - 2)")
    assert res["result"] == 4
    assert res["verified_by"] == "python_ast_calculator"


def test_noindex_headers_and_bootstrap() -> None:
    r_index = client.get("/")
    assert r_index.status_code == 200
    assert "noindex, nofollow" in r_index.headers.get("x-robots-tag", "")
    assert 'content="noindex, nofollow"' in r_index.text
    assert 'id="auto-demo-btn"' in r_index.text
    assert "styles.css?v=3" in r_index.text

    ci_path = Path(__file__).resolve().parent.parent / ".github" / "workflows" / "ci.yml"
    assert ci_path.is_file()

    r_robots = client.get("/robots.txt")
    assert r_robots.status_code == 200
    assert "Disallow: /" in r_robots.text

    r_boot = client.get("/api/bootstrap")
    assert r_boot.status_code == 200
    data = r_boot.json()
    assert data["model"] == "none (rule-based)"
    assert data["adk_executed"] is False
    assert len(data["companions"]) == 5
    assert [c["id"] for c in data["companions"]] == ["xiaojiayu", "cat", "dino", "shiba", "bunny"]
    assert len(data["kingdoms"]) == 3
    assert len(data["quests"]) == 9


def test_static_security_blocks_source_files() -> None:
    for path in ["/backend/main.py", "/Dockerfile", "/pyproject.toml", "/.env"]:
        res = client.get(path)
        assert res.status_code == 404, f"Expected 404 for {path}, got {res.status_code}"


def test_chat_lifecycle_and_nickname_guard() -> None:
    # Blocked IP nickname
    r_bad_name = client.post("/api/validate-name", json={"custom_name": "哈利波特", "lang": "zh-TW"})
    assert r_bad_name.status_code == 200
    assert r_bad_name.json()["safe"] is False

    # Reset and run wrong -> right -> celebrate flow
    sid = "pytest-flow"
    client.post("/api/reset", json={"session_id": sid, "quest_id": "math_chicken_rabbit"})

    r_wrong = client.post(
        "/api/chat",
        json={"session_id": sid, "quest_id": "math_chicken_rabbit", "user_input": "我猜 6 隻", "companion_id": "bunny"},
    )
    assert r_wrong.status_code == 200
    d1 = r_wrong.json()
    assert d1["solved"] is False
    assert d1["hint_tier"] == 2
    assert len(d1["citations"]) >= 1
    assert d1["xray_trace"]["model"] == "none (rule-based)"
    assert d1["xray_trace"]["adk_executed"] is False

    r_right = client.post(
        "/api/chat",
        json={"session_id": sid, "quest_id": "math_chicken_rabbit", "user_input": "4 隻兔子", "companion_id": "bunny"},
    )
    assert r_right.status_code == 200
    d2 = r_right.json()
    assert d2["solved"] is True
    assert d2["companion_pose"] == "radiant"
