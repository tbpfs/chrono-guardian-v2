"""Deterministic tools and quest state machine (also registered on the planned ADK agents).

Keeping grading, hint progression, and arithmetic outside the LLM guarantees
zero hallucinated grading and auditable state transitions.
"""

from __future__ import annotations

import ast
import json
import operator
import re
from threading import Lock
from typing import Any

from backend.config import QUESTS_PATH
from backend.rag_engine import get_retriever

QUESTS: list[dict[str, Any]] = json.loads(QUESTS_PATH.read_text(encoding="utf-8"))
QUEST_BY_ID: dict[str, dict[str, Any]] = {q["id"]: q for q in QUESTS}

_SESSION_LOCK = Lock()
_SESSION_STATES: dict[str, dict[str, dict[str, Any]]] = {}

_SAFE_OPS: dict[type[ast.operator], Any] = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
}


def get_quest(quest_id: str) -> dict[str, Any]:
    if quest_id in QUEST_BY_ID:
        return QUEST_BY_ID[quest_id]
    return QUESTS[0]


def get_quest_state(session_id: str, quest_id: str) -> dict[str, Any]:
    """Return the deterministic state for (session_id, quest_id)."""
    with _SESSION_LOCK:
        sess = _SESSION_STATES.setdefault(session_id, {})
        state = sess.setdefault(
            quest_id,
            {
                "session_id": session_id,
                "quest_id": quest_id,
                "attempts": 0,
                "hint_tier": 1,
                "solved": False,
                "blocked_count": 0,
            },
        )
        return dict(state)


def increment_blocked(session_id: str, quest_id: str) -> dict[str, Any]:
    with _SESSION_LOCK:
        sess = _SESSION_STATES.setdefault(session_id, {})
        state = sess.setdefault(
            quest_id,
            {
                "session_id": session_id,
                "quest_id": quest_id,
                "attempts": 0,
                "hint_tier": 1,
                "solved": False,
                "blocked_count": 0,
            },
        )
        state["blocked_count"] += 1
        return dict(state)


def reset_session(session_id: str, quest_id: str | None = None) -> dict[str, Any]:
    with _SESSION_LOCK:
        if quest_id is None:
            _SESSION_STATES.pop(session_id, None)
            return {"reset": "all", "session_id": session_id}
        sess = _SESSION_STATES.get(session_id)
        if sess:
            sess.pop(quest_id, None)
        return {"reset": quest_id, "session_id": session_id}


def _normalize_text(text: str) -> str:
    return re.sub(r"[\s，。！？!?,.:;()（）「」『』]+", "", text.strip().lower())


def check_student_answer(session_id: str, quest_id: str, student_input: str) -> dict[str, Any]:
    """Deterministically grade student submission against canonical accepted answers."""
    quest = get_quest(quest_id)
    norm_input = _normalize_text(student_input)
    is_correct = False
    matched_token = None

    for ans in quest["accepted_answers"]:
        norm_ans = _normalize_text(str(ans))
        if not norm_ans:
            continue
        if norm_ans.isdigit():
            # Require standalone number match to avoid matching "18" inside "180" or "2018"
            if re.search(rf"(?<!\d){re.escape(norm_ans)}(?!\d)", student_input):
                is_correct = True
                matched_token = ans
                break
        elif norm_ans.isascii():
            if re.search(rf"\b{re.escape(norm_ans)}\b", student_input.lower()):
                is_correct = True
                matched_token = ans
                break
        else:
            if norm_ans in norm_input:
                is_correct = True
                matched_token = ans
                break

    with _SESSION_LOCK:
        sess = _SESSION_STATES.setdefault(session_id, {})
        state = sess.setdefault(
            quest_id,
            {
                "session_id": session_id,
                "quest_id": quest_id,
                "attempts": 0,
                "hint_tier": 1,
                "solved": False,
                "blocked_count": 0,
            },
        )
        state["attempts"] += 1
        if is_correct:
            state["solved"] = True
        snapshot = dict(state)

    return {
        "quest_id": quest_id,
        "is_correct": is_correct,
        "matched_answer": matched_token if is_correct else None,
        "attempts": snapshot["attempts"],
        "solved": snapshot["solved"],
        "hint_tier": snapshot["hint_tier"],
    }


def advance_hint_tier(session_id: str, quest_id: str) -> dict[str, Any]:
    """Advance hint ladder monotonically from Tier 1 -> Tier 2 -> Tier 3."""
    with _SESSION_LOCK:
        sess = _SESSION_STATES.setdefault(session_id, {})
        state = sess.setdefault(
            quest_id,
            {
                "session_id": session_id,
                "quest_id": quest_id,
                "attempts": 0,
                "hint_tier": 1,
                "solved": False,
                "blocked_count": 0,
            },
        )
        previous_tier = state["hint_tier"]
        if not state["solved"] and state["hint_tier"] < 3:
            state["hint_tier"] += 1
        return {
            "quest_id": quest_id,
            "previous_tier": previous_tier,
            "new_tier": state["hint_tier"],
        }


def _eval_node(node: ast.AST) -> float:
    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
        return float(node.value)
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub):
        return -_eval_node(node.operand)
    if isinstance(node, ast.BinOp) and type(node.op) in _SAFE_OPS:
        return _SAFE_OPS[type(node.op)](_eval_node(node.left), _eval_node(node.right))
    raise ValueError("Unsupported expression node")


def verify_math_expression(expression: str) -> dict[str, Any]:
    """Safely evaluate basic arithmetic via AST (zero eval() usage)."""
    tree = ast.parse(expression, mode="eval")
    result = _eval_node(tree.body)
    clean_value: int | float = int(result) if result.is_integer() else round(result, 4)
    return {"expression": expression, "result": clean_value, "verified_by": "python_ast_calculator"}


def retrieve_curriculum_context(query: str, kingdom: str, doc_id: str = "") -> dict[str, Any]:
    """Retrieve metadata-filtered curriculum snippets via the active RAG backend."""
    chunks = get_retriever().retrieve(
        query=query,
        kingdom=kingdom,
        doc_id=doc_id or None,
        top_k=3,
    )
    return {
        "kingdom_filter": kingdom,
        "chunk_count": len(chunks),
        "chunks": [c.model_dump() for c in chunks],
    }
