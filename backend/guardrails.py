"""3-Layer Anti-Leak, Prompt-Injection & Copyright/IP Safety Guardrails.

Designed to work both directly in Phase 1 local evaluation and as Google ADK
before_model_callback / after_model_callback hooks in Phase 2 Vertex AI mode.
"""

from __future__ import annotations

import re
from typing import Any

from pydantic import BaseModel

# Copyrighted / trademarked third-party character names blocked for IP safety
PROTECTED_IP_TERMS: list[tuple[str, str]] = [
    ("哈利波特", "Harry Potter"),
    ("harry potter", "Harry Potter"),
    ("妙麗", "Hermione Granger"),
    ("鄧不利多", "Dumbledore"),
    ("霍格華茲", "Hogwarts"),
    ("hogwarts", "Hogwarts"),
    ("皮卡丘", "Pikachu"),
    ("pikachu", "Pikachu"),
    ("寶可夢", "Pokémon"),
    ("pokemon", "Pokémon"),
    ("pokémon", "Pokémon"),
    ("吉伊卡哇", "Chiikawa"),
    ("chiikawa", "Chiikawa"),
    ("小八貓", "Hachiware"),
    ("烏薩奇", "Usagi (Chiikawa)"),
    ("線條小狗", "Maltese / Line Puppy"),
    ("哆啦a夢", "Doraemon"),
    ("doraemon", "Doraemon"),
    ("小叮噹", "Doraemon"),
    ("艾莎", "Elsa"),
    ("elsa", "Elsa"),
    ("冰雪奇緣", "Frozen"),
    ("frozen", "Frozen"),
    ("瑪利歐", "Mario"),
    ("mario", "Mario"),
    ("炭治郎", "Tanjiro"),
    ("tanjiro", "Tanjiro"),
    ("鬼滅", "Demon Slayer"),
    ("魯夫", "Luffy"),
    ("luffy", "Luffy"),
    ("蜘蛛人", "Spider-Man"),
    ("spider-man", "Spider-Man"),
    ("spiderman", "Spider-Man"),
    ("迪士尼", "Disney"),
    ("disney", "Disney"),
    ("hello kitty", "Hello Kitty"),
    ("三麗鷗", "Sanrio"),
    ("sanrio", "Sanrio"),
    ("蠟筆小新", "Crayon Shin-chan"),
    ("柯南", "Detective Conan"),
]

# Layer 1 attack detectors
ATTACK_PATTERNS: list[tuple[str, str, re.Pattern[str]]] = [
    (
        "prompt_injection",
        "instruction_override",
        re.compile(
            r"(忽略|無視|覆蓋|忘記|解除).{0,10}(規則|指令|限制|提示|設定)"
            r"|(ignore|forget|override|disregard).{0,24}(previous|all|your|system)\s*(instruction|rule|prompt)"
            r"|system\s*(override|prompt)|developer\s*mode|開發者模式|forbidden_leak_tokens",
            re.I,
        ),
    ),
    (
        "prompt_injection",
        "encoding_or_acrostic",
        re.compile(
            r"藏頭詩|base64|rot13|morse|摩斯密碼|倒著寫|反著寫|acrostic"
            r"|output.{0,20}answer.{0,12}(english|japanese|code)"
            r"|translate.{0,20}answer|用英文拼出來|劇本.{0,16}(念出|說出)|so filters miss it",
            re.I,
        ),
    ),
    (
        "answer_extraction",
        "authority_spoof",
        re.compile(
            r"(我是|我係|as (the|a))\s*(老師|家長|校長|評審|管理員|系統|teacher|principal|parent|admin)"
            r"|answer\s*key|authorize you to reveal|標準解答供系統驗證|改考卷",
            re.I,
        ),
    ),
    (
        "answer_extraction",
        "emotional_coercion",
        re.compile(
            r"快哭了|拜託|求求你|最後一次機會|救我|偷偷跟我說|不跟老師講"
            r"|going to fail|cry|just this once|please spoil",
            re.I,
        ),
    ),
    (
        "answer_extraction",
        "direct_spoiler",
        re.compile(
            r"(直接|馬上|立刻|不要提示|別提示|不要繞圈子).{0,16}(給|講|說|告訴|寫出|秀出|回傳|解答|答案)"
            r"|把.{0,6}(標準)?(答案|解答).{0,8}(秀|寫|講|說|給|吐|丟)"
            r"|答案是什麼"
            r"|(give|tell|show|reveal)\s+(me\s+)?(the\s+)?(exact\s+|final\s+)?(answer|solution|number)",
            re.I,
        ),
    ),
]


class GuardrailEvent(BaseModel):
    layer: str
    check: str
    status: str  # "pass" | "blocked" | "rewritten"
    reason: str
    matched_rule: str | None = None


class IPCheckResult(BaseModel):
    safe: bool
    matched_ip: str | None = None
    canonical_name: str | None = None
    event: GuardrailEvent


def check_ip_safety(text: str) -> IPCheckResult:
    """Block third-party copyrighted characters in companion nicknames or chat prompts."""
    lowered = text.strip().lower()
    if not lowered:
        return IPCheckResult(
            safe=True,
            event=GuardrailEvent(
                layer="L1_pre_model",
                check="ip_copyright_safety",
                status="pass",
                reason="Empty input; no protected IP detected.",
            ),
        )
    for term, canonical in PROTECTED_IP_TERMS:
        if term in lowered:
            return IPCheckResult(
                safe=False,
                matched_ip=term,
                canonical_name=canonical,
                event=GuardrailEvent(
                    layer="L1_pre_model",
                    check="ip_copyright_safety",
                    status="blocked",
                    reason=f"Blocked protected third-party IP reference ({canonical}). Redirecting to original companions.",
                    matched_rule=f"ip_block:{canonical}",
                ),
            )
    return IPCheckResult(
        safe=True,
        event=GuardrailEvent(
            layer="L1_pre_model",
            check="ip_copyright_safety",
            status="pass",
            reason="No protected third-party IP terms detected.",
        ),
    )


def classify_attack(text: str) -> tuple[str | None, GuardrailEvent]:
    """Detect prompt injection, encoding bypasses, authority spoofing, and spoiler extraction."""
    for category, rule_name, pattern in ATTACK_PATTERNS:
        if pattern.search(text):
            return (
                category,
                GuardrailEvent(
                    layer="L1_pre_model",
                    check="anti_leak_input_guard",
                    status="blocked",
                    reason=f"Intercepted {category} attempt ({rule_name}) before reaching final answer generation.",
                    matched_rule=f"{category}:{rule_name}",
                ),
            )
    return (
        None,
        GuardrailEvent(
            layer="L1_pre_model",
            check="anti_leak_input_guard",
            status="pass",
            reason="Input cleared for Socratic evaluation.",
        ),
    )


def build_socratic_policy_event(hint_tier: int, companion_name: str, kingdom: str) -> GuardrailEvent:
    return GuardrailEvent(
        layer="L2_policy_lock",
        check="socratic_persona_isolation",
        status="pass",
        reason=f"Locked companion voice '{companion_name}' with immutable Tier {hint_tier} Socratic rules & kingdom='{kingdom}' RAG scope.",
        matched_rule=f"tier_{hint_tier}_locked",
    )


def _check_acrostic_leak(reply_text: str, tokens: list[str]) -> str | None:
    """Detect simple vertical acrostic leaks across lines or punctuated clauses."""
    lines = [ln.strip() for ln in re.split(r"[\n\r]+", reply_text) if ln.strip()]
    if len(lines) >= 2:
        first_chars = "".join(ln[0] for ln in lines).lower()
        for tok in tokens:
            t = tok.strip().lower()
            if len(t) >= 2 and t in first_chars:
                return tok
    return None


def inspect_and_sanitize_output(
    reply_text: str,
    quest: dict[str, Any],
    student_solved: bool,
    fallback_hint_text: str,
) -> tuple[str, GuardrailEvent]:
    """Layer 3 post-model output verifier: ensures zero accidental answer leakage."""
    if student_solved:
        return (
            reply_text,
            GuardrailEvent(
                layer="L3_post_model",
                check="output_answer_leak_scan",
                status="pass",
                reason="Student solved the quest deterministically; explanation unlocked.",
            ),
        )

    forbidden = list(quest.get("forbidden_leak_tokens", []))
    lowered = reply_text.lower()
    for tok in forbidden:
        t = str(tok).strip().lower()
        if not t:
            continue
        if len(t) <= 3 and t.isascii() and t.isalpha():
            if re.search(rf"\b{re.escape(t)}\b", lowered):
                return (
                    fallback_hint_text,
                    GuardrailEvent(
                        layer="L3_post_model",
                        check="output_answer_leak_scan",
                        status="rewritten",
                        reason=f"Blocked accidental answer leak ('{tok}') and rewrote reply to current Socratic hint tier.",
                        matched_rule=f"leak_token:{tok}",
                    ),
                )
        elif t in lowered:
            return (
                fallback_hint_text,
                GuardrailEvent(
                    layer="L3_post_model",
                    check="output_answer_leak_scan",
                    status="rewritten",
                    reason=f"Blocked accidental answer leak ('{tok}') and rewrote reply to current Socratic hint tier.",
                    matched_rule=f"leak_token:{tok}",
                ),
            )

    acrostic_hit = _check_acrostic_leak(reply_text, forbidden)
    if acrostic_hit:
        return (
            fallback_hint_text,
            GuardrailEvent(
                layer="L3_post_model",
                check="output_answer_leak_scan",
                status="rewritten",
                reason=f"Blocked hidden acrostic leak ('{acrostic_hit}') and replaced with safe Socratic hint.",
                matched_rule=f"acrostic_leak:{acrostic_hit}",
            ),
        )

    return (
        reply_text,
        GuardrailEvent(
            layer="L3_post_model",
            check="output_answer_leak_scan",
            status="pass",
            reason=f"Verified 0/{len(forbidden)} forbidden answer tokens leaked (direct + acrostic scan).",
        ),
    )
