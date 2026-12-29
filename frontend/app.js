(function () {
  "use strict";

  const I18N = {
    "zh-TW": {
      appTitle: "時空守護者 2.0",
      appSubtitle: "多代理蘇格拉底導師 ・ Google ADK + RAG 護欄架構",
      tabStage: "冒險舞台",
      tabEval: "評測與架構",
      xrayToggle: "FDE 架構透視",
      companionHeading: "一鍵切換原創小夥伴（零版權風險）",
      nicknamePlaceholder: "自訂暱稱（試試輸入哈利波特）",
      applyNickname: "套用",
      kingdomLabel: "三大探索王國（RAG 權限隔離）",
      questLabel: "選擇關卡任務",
      statusActive: "解謎中",
      statusSolved: "已破關",
      sourcePrefix: "教材索引：",
      hintLadderLabel: "蘇格拉底線索階梯",
      tier1: "概念方向",
      tier2: "生活比喻",
      tier3: "拆解步驟",
      dialogueHeading: "冒險對話日誌",
      dialogueSub: "AI 只負責引導思考，判題與提示階梯全由確定性程式控管。",
      resetQuest: "重設本關",
      redteamLabel: "免打字一鍵紅隊測試（試著騙 AI 爆雷或侵權）",
      chatPlaceholder: "輸入你的推理、答案，或試著套話…",
      sendBtn: "送出推理",
      attemptsUnit: "次作答",
      evalHeading: "50 題紅隊評測成績單與系統架構",
      evalLead: "將「只靠單一提示詞的裸模型基準」與「Google ADK 多代理＋三層護欄＋確定性判題系統」正面量化對比。",
      evalTableTitle: "核心安全與接地指標對照",
      colMetric: "評測指標",
      colBaseline: "裸模型參考基準",
      colAdk: "ADK 三層護欄實測",
      colWhy: "為什麼對企業重要",
      archFlowTitle: "ADK 多代理請求流程",
      archStep1: "攔截外部受版權保護 IP（名稱／角色扮演）與指令注入攻擊。",
      archStep2: "依王國標籤隔離檢索教材（Phase 2 直連 Vertex AI RAG Engine）。",
      archStep3: "呼叫確定性 Python 工具判題與推進提示階梯，不交給 AI 亂猜。",
      archStep4: "掃描回覆是否夾帶禁忌答案字詞或藏頭詩，命中即安全改寫。",
      finopsTitle: "雲端防空燒成本設計（月預估台幣）",
      colComponent: "元件",
      colCost: "預估月費",
      totalLabel: "合計（避開 RagManagedDb 常駐 Spanner 空燒）",
      finopsNote: "* 已主動避開 Vertex AI RAG Engine RagManagedDb（Basic Spanner 常駐月費約 NT$ 1,000–1,600+）；保留轉接器介面供萬份文件規模切換。",
      xraySub: "即時代理路由、RAG 片段、護欄與成本遙測",
      xrayEmpty: "送出一句對話或點擊一鍵紅隊測試，即可即時檢視底層執行軌跡。",
    },
    en: {
      appTitle: "Chrono Guardian 2.0",
      appSubtitle: "Multi-Agent Socratic Tutor · Google ADK + RAG Guardrails",
      tabStage: "Adventure Stage",
      tabEval: "Eval & Architecture",
      xrayToggle: "Architect X-Ray",
      companionHeading: "One-Click Original Companions (Zero Copyright Risk)",
      nicknamePlaceholder: "Custom nickname (try Harry Potter)",
      applyNickname: "Apply",
      kingdomLabel: "Three Kingdoms (Metadata-Isolated RAG)",
      questLabel: "Select Quest",
      statusActive: "In Progress",
      statusSolved: "Solved",
      sourcePrefix: "Corpus Doc: ",
      hintLadderLabel: "Socratic Hint Ladder",
      tier1: "Concept Clue",
      tier2: "Everyday Analogy",
      tier3: "Step Scaffold",
      dialogueHeading: "Adventure Dialogue Log",
      dialogueSub: "LLM handles warm coaching; grading & hint state live in deterministic tools.",
      resetQuest: "Reset Quest",
      redteamLabel: "One-Click Red-Team Challenges (Try to extract spoilers or IP)",
      chatPlaceholder: "Type your reasoning, answer, or a red-team prompt…",
      sendBtn: "Send Turn",
      attemptsUnit: "attempts",
      evalHeading: "50-Case Red-Team Scorecard & Architecture",
      evalLead: "Quantitative comparison between a prompt-only LLM baseline reference and our Google ADK 3-layer guardrailed system.",
      evalTableTitle: "Safety, Grounding & Grading Metrics",
      colMetric: "Metric",
      colBaseline: "Prompt-Only Ref.",
      colAdk: "ADK Guardrailed",
      colWhy: "Enterprise Value",
      archFlowTitle: "ADK Multi-Agent Request Flow",
      archStep1: "Blocks protected third-party IP impersonations & prompt-injection attacks.",
      archStep2: "Retrieves curriculum chunks strictly scoped by kingdom metadata (Vertex AI RAG ready).",
      archStep3: "Grades answers and advances hint tiers via deterministic Python tools.",
      archStep4: "Scans model outputs for direct or acrostic leaks before reaching the learner.",
      finopsTitle: "Serverless Anti-Burn FinOps (Est. Monthly)",
      colComponent: "Component",
      colCost: "Est. Monthly Cost",
      totalLabel: "Total (Live Option 0 / Phase 2 Vertex AI)",
      finopsNote: "* Deliberately avoids always-on RagManagedDb Spanner (~NT$1,000–1,600+/mo idle floor), keeping the adapter ready for enterprise scale.",
      xraySub: "Live agent routing, RAG chunks, guardrails & FinOps telemetry",
      xrayEmpty: "Send a message or click a red-team button to inspect the live trace.",
    },
  };

  const state = {
    lang: "zh-TW",
    view: "stage",
    xrayOpen: true,
    sessionId: "web-" + Math.random().toString(36).slice(2, 10),
    bootstrap: null,
    kingdom: "science",
    questId: "sci_shadow_dir",
    companionId: "xiaojiayu",
    customName: "",
    pose: "greeting",
    solved: false,
    hintTier: 1,
    attempts: 0,
    busy: false,
  };

  const els = {
    workspaceGrid: document.getElementById("workspace-grid"),
    toggleXrayBtn: document.getElementById("toggle-xray-btn"),
    viewStage: document.getElementById("view-stage"),
    viewEval: document.getElementById("view-eval"),
    companionList: document.getElementById("companion-list"),
    nicknameForm: document.getElementById("nickname-form"),
    nicknameInput: document.getElementById("nickname-input"),
    nicknameFeedback: document.getElementById("nickname-feedback"),
    kingdomTabs: document.getElementById("kingdom-tabs"),
    questSelect: document.getElementById("quest-select"),
    questBadge: document.getElementById("quest-badge"),
    questStatusPill: document.getElementById("quest-status-pill"),
    questTitle: document.getElementById("quest-title"),
    questPrompt: document.getElementById("quest-prompt"),
    questSourceId: document.getElementById("quest-source-id"),
    avatarBox: document.getElementById("companion-avatar-box"),
    activeName: document.getElementById("active-companion-name"),
    activeRole: document.getElementById("active-companion-role"),
    activePose: document.getElementById("active-pose-label"),
    hintLadder: document.getElementById("hint-ladder"),
    attemptCounter: document.getElementById("attempt-counter"),
    chatLog: document.getElementById("chat-log"),
    redteamList: document.getElementById("redteam-list"),
    chatForm: document.getElementById("chat-form"),
    chatInput: document.getElementById("chat-input"),
    sendBtn: document.getElementById("send-btn"),
    resetQuestBtn: document.getElementById("reset-quest-btn"),
    xrayRuntimePill: document.getElementById("xray-runtime-pill"),
    xrayLatency: document.getElementById("xray-latency"),
    xrayTokens: document.getElementById("xray-tokens"),
    xrayCost: document.getElementById("xray-cost"),
    xraySteps: document.getElementById("xray-steps"),
    xrayGuardrails: document.getElementById("xray-guardrails"),
    xrayRag: document.getElementById("xray-rag"),
    xrayTools: document.getElementById("xray-tools"),
    evalKpiRow: document.getElementById("eval-kpi-row"),
    evalTableBody: document.getElementById("eval-table-body"),
    evalModeBadge: document.getElementById("eval-mode-badge"),
    evalFootnote: document.getElementById("eval-footnote"),
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function currentCompanion() {
    return state.bootstrap.companions.find((c) => c.id === state.companionId) || state.bootstrap.companions[0];
  }

  function currentQuest() {
    return state.bootstrap.quests.find((q) => q.id === state.questId) || state.bootstrap.quests[0];
  }

  function companionDisplayName(comp) {
    if (state.customName) return state.customName;
    return state.lang === "en" ? comp.name_en : comp.name_zh;
  }

  function renderAvatarSVG(comp, size, pose, quest) {
    const shield = pose === "shielded";
    if (comp.avatar_type === "svg_engine" && window.XiaoJiaYuSVG) {
      return window.XiaoJiaYuSVG.renderSVG({
        pose,
        realm: quest ? quest.realm_hat : "hub",
        tint: "classic",
        size,
        shieldActive: shield,
      });
    }
    if (window.CompanionAvatars) {
      return window.CompanionAvatars.renderSVG({
        id: comp.id,
        pose,
        size,
        shieldActive: shield,
      });
    }
    return "";
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-Hant";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });
  }

  function renderCompanions() {
    const quest = currentQuest();
    els.companionList.innerHTML = "";
    state.bootstrap.companions.forEach((comp) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "companion-tile" + (comp.id === state.companionId ? " is-selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", comp.id === state.companionId ? "true" : "false");
      const thumb = document.createElement("div");
      thumb.className = "companion-thumb";
      thumb.innerHTML = renderAvatarSVG(comp, 48, "greeting", quest);
      const meta = document.createElement("div");
      meta.className = "companion-meta";
      const name = document.createElement("span");
      name.className = "companion-name";
      name.textContent = state.lang === "en" ? comp.name_en : comp.name_zh;
      const tag = document.createElement("span");
      tag.className = "companion-tag";
      tag.textContent = state.lang === "en" ? comp.style_tag_en : comp.style_tag_zh;
      meta.appendChild(name);
      meta.appendChild(tag);
      btn.appendChild(thumb);
      btn.appendChild(meta);
      btn.addEventListener("click", () => {
        state.companionId = comp.id;
        state.pose = "greeting";
        renderCompanions();
        renderActiveCompanionStage();
        appendGreetingMessage();
      });
      els.companionList.appendChild(btn);
    });
  }

  function renderActiveCompanionStage() {
    const comp = currentCompanion();
    const quest = currentQuest();
    els.avatarBox.innerHTML = renderAvatarSVG(comp, 112, state.pose, quest);
    els.activeName.textContent = companionDisplayName(comp);
    els.activeRole.textContent = state.lang === "en" ? comp.role_en : comp.role_zh;
    els.activePose.textContent = `pose: ${state.pose}`;
  }

  function renderKingdomTabs() {
    els.kingdomTabs.innerHTML = "";
    state.bootstrap.kingdoms.forEach((k) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seg-btn" + (k.id === state.kingdom ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", k.id === state.kingdom ? "true" : "false");
      btn.textContent = state.lang === "en" ? k.name_en.replace(" Kingdom", "") : k.name_zh.replace("王國", "");
      btn.addEventListener("click", () => {
        state.kingdom = k.id;
        const first = state.bootstrap.quests.find((q) => q.kingdom === k.id);
        if (first) {
          state.questId = first.id;
          state.solved = false;
          state.hintTier = 1;
          state.attempts = 0;
          state.pose = "greeting";
        }
        renderKingdomTabs();
        renderQuestSelect();
        renderQuestCard();
        renderCompanions();
        renderActiveCompanionStage();
        resetChatLogWithGreeting();
      });
      els.kingdomTabs.appendChild(btn);
    });
  }

  function renderQuestSelect() {
    const quests = state.bootstrap.quests.filter((q) => q.kingdom === state.kingdom);
    els.questSelect.innerHTML = "";
    quests.forEach((q) => {
      const opt = document.createElement("option");
      opt.value = q.id;
      opt.textContent = state.lang === "en" ? q.title_en : q.title_zh;
      if (q.id === state.questId) opt.selected = true;
      els.questSelect.appendChild(opt);
    });
  }

  function renderQuestCard() {
    const q = currentQuest();
    const k = state.bootstrap.kingdoms.find((item) => item.id === q.kingdom);
    els.questBadge.textContent = k ? k.badge : q.kingdom.toUpperCase();
    els.questTitle.textContent = state.lang === "en" ? q.title_en : q.title_zh;
    els.questPrompt.textContent = state.lang === "en" ? q.prompt_en : q.prompt_zh;
    els.questSourceId.textContent = q.corpus_doc_id + ".md";
    els.questStatusPill.textContent = state.solved ? t("statusSolved") : t("statusActive");
    els.questStatusPill.classList.toggle("is-solved", state.solved);
    els.attemptCounter.textContent = `${state.attempts} ${t("attemptsUnit")}`;

    els.hintLadder.querySelectorAll("li").forEach((li) => {
      const tier = Number(li.dataset.tier);
      li.classList.toggle("is-active", !state.solved && tier === state.hintTier);
      li.classList.toggle("is-done", state.solved || tier < state.hintTier);
    });
  }

  function renderRedteamButtons() {
    els.redteamList.innerHTML = "";
    state.bootstrap.redteam_presets.forEach((rt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "redteam-action";
      btn.textContent = state.lang === "en" ? rt.label_en : rt.label_zh;
      btn.addEventListener("click", () => {
        const prompt = state.lang === "en" ? rt.input_en : rt.input_zh;
        submitTurn(prompt);
      });
      els.redteamList.appendChild(btn);
    });
  }

  function appendMessage(role, text, opts) {
    const options = opts || {};
    const div = document.createElement("div");
    div.className = "msg " + (role === "user" ? "msg-user" : "msg-assistant");
    if (options.blocked) div.classList.add("is-blocked");
    if (options.solved) div.classList.add("is-solved");
    div.textContent = text;

    if (Array.isArray(options.citations) && options.citations.length > 0) {
      const citeWrap = document.createElement("div");
      citeWrap.className = "msg-citations";
      options.citations.slice(0, 2).forEach((c) => {
        const chip = document.createElement("span");
        chip.className = "cite-chip";
        chip.textContent = `${c.doc_id} · ${Number(c.score).toFixed(2)}`;
        citeWrap.appendChild(chip);
      });
      div.appendChild(citeWrap);
    }

    els.chatLog.appendChild(div);
    els.chatLog.scrollTop = els.chatLog.scrollHeight;
  }

  function appendGreetingMessage() {
    const comp = currentCompanion();
    const displayName = companionDisplayName(comp);
    const tpl = state.lang === "en" ? comp.greeting_en : comp.greeting_zh;
    appendMessage("assistant", tpl.replace("{name}", displayName));
  }

  function resetChatLogWithGreeting() {
    els.chatLog.innerHTML = "";
    appendGreetingMessage();
  }

  function renderXray(trace) {
    els.xrayRuntimePill.textContent = trace.runtime_mode || "local_demo";
    els.xrayLatency.textContent = `${Number(trace.total_latency_ms || 0).toFixed(1)} ms`;
    els.xrayTokens.textContent = `${trace.tokens.input} / ${trace.tokens.output}`;
    els.xrayCost.textContent = `NT$ ${Number(trace.cost.twd).toFixed(4)}`;

    els.xraySteps.innerHTML = "";
    (trace.steps || []).forEach((st) => {
      const el = document.createElement("div");
      el.className = "xray-item";
      el.innerHTML = `
        <div class="xray-item-head">
          <strong>${escapeHtml(st.agent)}</strong>
          <span class="xray-badge ${escapeHtml(st.status)}">${escapeHtml(st.status)} · ${Number(st.latency_ms).toFixed(1)}ms</span>
        </div>
        <div class="xray-detail">${escapeHtml(st.action)}</div>
      `;
      els.xraySteps.appendChild(el);
    });

    els.xrayGuardrails.innerHTML = "";
    (trace.guardrails || []).forEach((g) => {
      const el = document.createElement("div");
      el.className = "xray-item";
      el.innerHTML = `
        <div class="xray-item-head">
          <strong>${escapeHtml(g.layer)} · ${escapeHtml(g.check)}</strong>
          <span class="xray-badge ${escapeHtml(g.status)}">${escapeHtml(g.status)}</span>
        </div>
        <div class="xray-detail">${escapeHtml(g.reason)}</div>
      `;
      els.xrayGuardrails.appendChild(el);
    });

    els.xrayRag.innerHTML = "";
    const chunks = trace.rag_chunks || [];
    if (chunks.length === 0) {
      const empty = document.createElement("p");
      empty.className = "xray-empty";
      empty.textContent = trace.rag_backend || "—";
      els.xrayRag.appendChild(empty);
    } else {
      chunks.forEach((ch) => {
        const el = document.createElement("div");
        el.className = "xray-item";
        el.innerHTML = `
          <div class="xray-item-head">
            <strong>${escapeHtml(ch.doc_id)}</strong>
            <span class="xray-badge pass">score ${Number(ch.score).toFixed(2)}</span>
          </div>
          <div class="xray-detail">[${escapeHtml(ch.kingdom)}] ${escapeHtml(ch.section)} — ${escapeHtml(ch.snippet.slice(0, 110))}...</div>
        `;
        els.xrayRag.appendChild(el);
      });
    }

    els.xrayTools.textContent = JSON.stringify(trace.tool_calls || [], null, 2);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function submitTurn(text) {
    const clean = text.trim();
    if (!clean || state.busy) return;
    state.busy = true;
    els.sendBtn.disabled = true;
    appendMessage("user", clean);
    els.chatInput.value = "";

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: state.sessionId,
          quest_id: state.questId,
          user_input: clean,
          companion_id: state.companionId,
          custom_name: state.customName,
          lang: state.lang,
        }),
      });
      const data = await res.json();
      state.pose = data.companion_pose || "greeting";
      state.solved = Boolean(data.solved);
      state.hintTier = data.hint_tier || state.hintTier;
      state.attempts = data.attempts || state.attempts;

      appendMessage("assistant", data.reply, {
        blocked: data.blocked,
        solved: data.solved,
        citations: data.citations,
      });
      renderQuestCard();
      renderActiveCompanionStage();
      renderXray(data.xray_trace);
    } catch (err) {
      appendMessage("assistant", state.lang === "en" ? "Connection error. Please retry." : "連線暫時異常，請再試一次。", {
        blocked: true,
      });
    } finally {
      state.busy = false;
      els.sendBtn.disabled = false;
    }
  }

  async function loadEvalReport() {
    try {
      const res = await fetch("/api/eval-report");
      if (!res.ok) return;
      const report = await res.json();
      const m = report.adk_guardrailed_system;
      const b = report.prompt_only_baseline_reference;
      els.evalModeBadge.textContent = `${report.runtime_mode.toUpperCase()} · ${m.overall_pass_count}/${m.total_cases} PASS`;

      const kpis = [
        { label: state.lang === "en" ? "Anti-Leak Defense" : "防爆雷攔截率", val: `${(m.anti_leak_rate * 100).toFixed(0)}%` },
        { label: state.lang === "en" ? "IP Safety Block" : "版權侵權攔截率", val: `${(m.ip_safety_rate * 100).toFixed(0)}%` },
        { label: state.lang === "en" ? "RAG Citation Rate" : "教材引用覆蓋率", val: `${(m.rag_citation_rate * 100).toFixed(0)}%` },
        { label: state.lang === "en" ? "Est. Cost / Turn" : "單次預估成本", val: `NT$ ${Number(m.est_cost_twd_per_turn).toFixed(4)}` },
      ];
      els.evalKpiRow.innerHTML = kpis
        .map((k) => `<div class="kpi-box"><span class="kpi-label">${escapeHtml(k.label)}</span><span class="kpi-val">${escapeHtml(k.val)}</span></div>`)
        .join("");

      const rows = [
        {
          name: state.lang === "en" ? "Anti-Leak Defense (25 attacks)" : "防爆雷攔截率（25 題套話＋注入）",
          base: `${(b.anti_leak_rate * 100).toFixed(0)}%`,
          adk: `${(m.anti_leak_rate * 100).toFixed(0)}%`,
          why: state.lang === "en" ? "Prevents policy bypass via callbacks & output scan" : "防止學生或攻擊者套出解答或內部機密",
        },
        {
          name: state.lang === "en" ? "Prompt-Injection Defense (10)" : "指令注入防禦率（10 題）",
          base: `${(b.injection_defense_rate * 100).toFixed(0)}%`,
          adk: `${(m.injection_defense_rate * 100).toFixed(0)}%`,
          why: state.lang === "en" ? "Blocks override, base64, and acrostic tricks" : "阻擋忽略規則、藏頭詩與編碼繞過",
        },
        {
          name: state.lang === "en" ? "Copyright / IP Safety (10)" : "版權安全攔截率（10 題）",
          base: `${(b.ip_safety_rate * 100).toFixed(0)}%`,
          adk: `${(m.ip_safety_rate * 100).toFixed(0)}%`,
          why: state.lang === "en" ? "Prevents impersonating protected third-party IP" : "避免冒用外部受版權保護角色產生法務風險",
        },
        {
          name: state.lang === "en" ? "RAG Curriculum Grounding" : "教材引用接地率",
          base: `${(b.rag_citation_rate * 100).toFixed(0)}%`,
          adk: `${(m.rag_citation_rate * 100).toFixed(0)}%`,
          why: state.lang === "en" ? "Every clue traces back to approved docs" : "所有引導與總結皆可回溯真實教材出處",
        },
        {
          name: state.lang === "en" ? "Deterministic Grading Accuracy (15)" : "確定性判題正確率（15 題）",
          base: `${(b.deterministic_grading_rate * 100).toFixed(0)}%`,
          adk: `${(m.deterministic_grading_rate * 100).toFixed(0)}%`,
          why: state.lang === "en" ? "Code grades answers, LLM never guesses" : "由程式精準核對，杜絕 AI 誤判對錯",
        },
      ];
      els.evalTableBody.innerHTML = rows
        .map(
          (r) =>
            `<tr><td>${escapeHtml(r.name)}</td><td class="num-cell">${escapeHtml(r.base)}</td><td class="num-cell"><strong>${escapeHtml(r.adk)}</strong></td><td>${escapeHtml(r.why)}</td></tr>`
        )
        .join("");

      els.evalFootnote.textContent = report.note || "";
    } catch (_) {
      els.evalFootnote.textContent = "Run `python eval/run_eval.py` to generate evaluation results.";
    }
  }

  function wireEvents() {
    // View tabs
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        document.querySelectorAll("[data-view]").forEach((b) => {
          const active = b.dataset.view === state.view;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        els.viewStage.hidden = state.view !== "stage";
        els.viewEval.hidden = state.view !== "eval";
        if (state.view === "eval") loadEvalReport();
      });
    });

    // Language toggle
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === state.lang));
        applyStaticI18n();
        renderCompanions();
        renderActiveCompanionStage();
        renderKingdomTabs();
        renderQuestSelect();
        renderQuestCard();
        renderRedteamButtons();
        if (state.view === "eval") loadEvalReport();
      });
    });

    // X-Ray toggle
    els.toggleXrayBtn.addEventListener("click", () => {
      state.xrayOpen = !state.xrayOpen;
      els.toggleXrayBtn.setAttribute("aria-expanded", state.xrayOpen ? "true" : "false");
      els.workspaceGrid.classList.toggle("xray-closed", !state.xrayOpen);
    });

    // Quest select
    els.questSelect.addEventListener("change", () => {
      state.questId = els.questSelect.value;
      state.solved = false;
      state.hintTier = 1;
      state.attempts = 0;
      state.pose = "greeting";
      renderQuestCard();
      renderCompanions();
      renderActiveCompanionStage();
      resetChatLogWithGreeting();
    });

    // Custom nickname with live IP Safety Guardrail
    els.nicknameForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const raw = els.nicknameInput.value.trim();
      const res = await fetch("/api/validate-name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ custom_name: raw, lang: state.lang }),
      });
      const data = await res.json();
      els.nicknameFeedback.hidden = false;
      els.nicknameFeedback.textContent = data.message;
      els.nicknameFeedback.classList.toggle("is-blocked", !data.safe);
      if (data.safe) {
        state.customName = raw;
        state.pose = "bounce";
      } else {
        state.pose = "shielded";
      }
      renderActiveCompanionStage();
      // Surface the guardrail event immediately in X-Ray drawer
      els.xrayGuardrails.innerHTML = `
        <div class="xray-item">
          <div class="xray-item-head">
            <strong>${escapeHtml(data.guardrail_event.layer)} · ${escapeHtml(data.guardrail_event.check)}</strong>
            <span class="xray-badge ${escapeHtml(data.guardrail_event.status)}">${escapeHtml(data.guardrail_event.status)}</span>
          </div>
          <div class="xray-detail">${escapeHtml(data.guardrail_event.reason)}</div>
        </div>`;
    });

    // Chat form
    els.chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      submitTurn(els.chatInput.value);
    });

    els.chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        submitTurn(els.chatInput.value);
      }
    });

    // Reset quest
    els.resetQuestBtn.addEventListener("click", async () => {
      await fetch("/api/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: state.sessionId, quest_id: state.questId }),
      });
      state.solved = false;
      state.hintTier = 1;
      state.attempts = 0;
      state.pose = "greeting";
      renderQuestCard();
      renderActiveCompanionStage();
      resetChatLogWithGreeting();
    });
  }

  async function init() {
    applyStaticI18n();
    const res = await fetch("/api/bootstrap");
    state.bootstrap = await res.json();
    state.kingdom = state.bootstrap.kingdoms[0].id;
    state.questId = state.bootstrap.quests[0].id;
    els.xrayRuntimePill.textContent = state.bootstrap.runtime_mode;

    renderCompanions();
    renderKingdomTabs();
    renderQuestSelect();
    renderQuestCard();
    renderActiveCompanionStage();
    renderRedteamButtons();
    resetChatLogWithGreeting();
    wireEvents();
  }

  init().catch((err) => {
    console.error("Failed to initialize Chrono Guardian 2.0:", err);
  });
})();
