/* =====================================================================
   TechOrbit Assistant — Original Orbital Sentinel Character & Automation
   No "Muse" naming. Brand-aligned floating assistant with expressive
   SVG mascot, real AI backend integration, honest offline fallback,
   and conversational multi-service Demo-Request automation.
   ===================================================================== */
(function () {
  const T = window.TECHORBIT;
  if (!T) return;

  // Original minimal futuristic Orb-Sentinel SVG mascot
  const MASCOT_SVG = `
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="orbShell" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="55%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </radialGradient>
        <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="34" rx="26" ry="8.5" stroke="#93c5fd" stroke-opacity="0.65" stroke-width="1.6" transform="rotate(-14 32 34)"/>
      <circle cx="32" cy="31" r="17.5" fill="url(#orbShell)"/>
      <rect x="19" y="24" width="26" height="14" rx="7" fill="#0b1220"/>
      <ellipse class="bot-eye" cx="26.5" cy="31" rx="2.6" ry="3.2" fill="#38bdf8"/>
      <ellipse class="bot-eye" cx="37.5" cy="31" rx="2.6" ry="3.2" fill="#38bdf8"/>
      <path d="M29 35.2c1.8 1.2 4.2 1.2 6 0" stroke="#93c5fd" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="53.5" cy="27" r="3" fill="#f97316"/>
    </svg>`;

  const QUICK_ACTIONS = [
    "Explore TechOrbit",
    "Discover Our Services",
    "How Do We Work?",
    "Why Choose TechOrbit?",
    "View Sample Demos",
    "Request a Demo"
  ];

  // State
  const state = {
    open: false,
    sending: false,
    history: [], // {role, text}
    aiStatus: "unknown", // unknown | online | offline
    demoFlow: null // { step: 'name'|'email'|'service'|'req'|'confirm', data: {} }
  };

  // Mount DOM
  const root = document.createElement("div");
  root.className = "orbit-assistant";
  root.innerHTML = `
    <div class="assistant-panel" id="astPanel" role="dialog" aria-label="TechOrbit Assistant" hidden>
      <div class="ast-head">
        <div class="ast-id">
          <div class="ast-avatar">${MASCOT_SVG}</div>
          <div>
            <strong>TechOrbit Assistant</strong>
            <small id="astStatus">Ready to help</small>
          </div>
        </div>
        <button class="ast-close" id="astClose" type="button" aria-label="Close assistant">&times;</button>
      </div>
      <div class="ast-messages" id="astMessages" aria-live="polite"></div>
      <div class="ast-quick" id="astQuick">
        ${QUICK_ACTIONS.map((a) => `<button type="button" class="ast-chip" data-q="${a}">${a}</button>`).join("")}
      </div>
      <form class="ast-form" id="astForm">
        <input type="text" id="astInput" placeholder="Ask about services or request a demo..." aria-label="Message to TechOrbit Assistant" autocomplete="off">
        <button type="submit" class="btn btn-accent btn-sm" id="astSend">Send</button>
      </form>
    </div>

    <div class="assistant-tooltip" id="astTooltip" hidden>
      <span>Questions about AI chatbots, Voice AI, or automation? Ask me or start a demo request.</span>
      <button type="button" id="astTipClose" aria-label="Dismiss tip">&times;</button>
    </div>

    <button class="assistant-launcher" id="astLauncher" type="button" aria-label="Open TechOrbit Assistant" aria-expanded="false">
      ${MASCOT_SVG}
      <span class="bot-status-pip" aria-hidden="true"></span>
    </button>
  `;
  document.body.appendChild(root);

  const panel = root.querySelector("#astPanel");
  const launcher = root.querySelector("#astLauncher");
  const closeBtn = root.querySelector("#astClose");
  const messagesEl = root.querySelector("#astMessages");
  const form = root.querySelector("#astForm");
  const input = root.querySelector("#astInput");
  const sendBtn = root.querySelector("#astSend");
  const statusEl = root.querySelector("#astStatus");
  const tooltip = root.querySelector("#astTooltip");
  const tipClose = root.querySelector("#astTipClose");

  const isHome = () =>
    Boolean(document.getElementById("demoForm"));

  function addMessage(text, role = "bot", actions = []) {
    const div = document.createElement("div");
    div.className = `ast-msg ${role}`;
    div.textContent = text;
    if (actions.length) {
      const bar = document.createElement("div");
      bar.className = "ast-action-card";
      actions.forEach((act) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ast-mini-btn";
        b.textContent = act.label;
        b.addEventListener("click", act.onClick);
        bar.appendChild(b);
      });
      div.appendChild(bar);
    }
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    if (role === "bot" || role === "user") {
      state.history.push({ role: role === "user" ? "user" : "assistant", text });
    }
    return div;
  }

  function addTyping() {
    const div = document.createElement("div");
    div.className = "ast-msg bot";
    div.innerHTML = `<span class="typing-dots"><span></span><span></span><span></span></span>`;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  function seedWelcome() {
    if (messagesEl.children.length > 0) return;
    addMessage(
      "Hi! I'm the TechOrbit Assistant. I can explain our 8 AI and automation services, walk through how we work, point you to sample demos, or collect your requirements for a demo request.",
      "bot"
    );
  }

  function openPanel(prefill) {
    state.open = true;
    panel.hidden = false;
    tooltip.hidden = true;
    launcher.setAttribute("aria-expanded", "true");
    seedWelcome();
    setTimeout(() => input.focus(), 60);
    if (prefill) {
      handleUserMessage(prefill);
    }
  }

  function closePanel() {
    state.open = false;
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
  }

  launcher.addEventListener("click", () => (state.open ? closePanel() : openPanel()));
  closeBtn.addEventListener("click", closePanel);
  tipClose.addEventListener("click", () => {
    tooltip.hidden = true;
    sessionStorage.setItem("to_tip_dismissed", "1");
  });

  // Gentle non-intrusive idle tooltip once per session
  setTimeout(() => {
    if (!state.open && !sessionStorage.getItem("to_tip_dismissed")) {
      tooltip.hidden = false;
    }
  }, 5000);

  // Public API for buttons across the website
  window.TechOrbitAssistant = {
    open: (prompt) => openPanel(prompt),
    startDemo: (preselectedService) => {
      openPanel();
      startDemoFlow(preselectedService);
    }
  };

  function navigateTo(hash, serviceSlug) {
    if (serviceSlug) {
      window.location.href = `service.html?s=${encodeURIComponent(serviceSlug)}`;
      return;
    }
    if (isHome()) {
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: "smooth" });
      closePanel();
    } else {
      window.location.href = `index.html${hash}`;
    }
  }

  function prefillDemoStudio(data) {
    if (typeof window.prefillDemoForm === "function") {
      window.prefillDemoForm(data);
      closePanel();
    } else {
      sessionStorage.setItem("to_demo_prefill", JSON.stringify(data));
      window.location.href = "index.html#demo";
    }
  }

  // ---- Conversational Demo-Request Automation ----
  function startDemoFlow(preselected) {
    state.demoFlow = {
      step: "name",
      data: {
        name: "",
        email: "",
        services: preselected ? [preselected] : [],
        company: "",
        phone: "",
        message: ""
      }
    };
    const intro = preselected
      ? `Great — let's set up a demo request for ${preselected}. First, what is your full name?`
      : "I'd be happy to help you set up a demo request right here. First, what is your full name?";
    addMessage(intro, "bot", [
      {
        label: "Open Demo Form Instead",
        onClick: () => {
          state.demoFlow = null;
          prefillDemoStudio(preselected ? { services: [preselected] } : {});
        }
      },
      {
        label: "Cancel",
        onClick: () => {
          state.demoFlow = null;
          addMessage("No problem! Ask me anything else about TechOrbit anytime.", "bot");
        }
      }
    ]);
  }

  async function processDemoStep(text) {
    const flow = state.demoFlow;
    const lower = text.toLowerCase();
    if (lower === "cancel" || lower === "stop") {
      state.demoFlow = null;
      addMessage("Demo request cancelled. Let me know if you'd like to explore our services instead.", "bot");
      return;
    }

    if (flow.step === "name") {
      if (text.trim().length < 2) {
        addMessage("Please share your full name (at least 2 characters).", "bot");
        return;
      }
      flow.data.name = text.trim();
      flow.step = "email";
      addMessage(`Thanks, ${flow.data.name}. What work email should we use to follow up?`, "bot");
      return;
    }

    if (flow.step === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text.trim())) {
        addMessage("That doesn't look like a valid email address. Could you double-check and enter it again?", "bot");
        return;
      }
      flow.data.email = text.trim();
      if (flow.data.services.length > 0) {
        flow.step = "req";
        addMessage(
          `Got it. You're interested in ${flow.data.services.join(", ")}. Briefly describe what you'd like to automate or explore in the demo (or type 'skip').`,
          "bot"
        );
      } else {
        flow.step = "service";
        addMessage(
          "Which TechOrbit service(s) would you like to explore? You can name one or more (e.g., AI Chatbots, Voice AI, Document and Data Automation, API Integration) — or type 'not sure'.",
          "bot",
          T.services.slice(0, 4).map((s) => ({
            label: s.id,
            onClick: () => handleUserMessage(s.id)
          }))
        );
      }
      return;
    }

    if (flow.step === "service") {
      const matched = T.services
        .filter((s) => lower.includes(s.id.toLowerCase()) || lower.includes(s.slug.replace(/-/g, " ")))
        .map((s) => s.id);
      if (lower.includes("not sure") || lower.includes("help")) {
        flow.data.services = ["Not Sure Yet — Help Me Choose"];
      } else if (matched.length > 0) {
        flow.data.services = matched;
      } else {
        flow.data.services = ["Other / Custom Requirements"];
        flow.data.customRequirement = text.trim();
      }
      flow.step = "req";
      addMessage(
        `Saved: ${flow.data.services.join(", ")}. Now briefly describe your business need or workflow (or type 'skip').`,
        "bot"
      );
      return;
    }

    if (flow.step === "req") {
      flow.data.message = lower === "skip" ? "" : text.trim();
      flow.step = "confirm";
      const summary =
        `Please review your demo request:\n` +
        `• Name: ${flow.data.name}\n` +
        `• Email: ${flow.data.email}\n` +
        `• Service(s): ${flow.data.services.join(", ")}\n` +
        `• Notes: ${flow.data.message || "(None added)"}\n\n` +
        `How would you like to proceed?`;
      addMessage(summary, "bot", [
        {
          label: "Submit Request Now",
          onClick: () => submitChatDemo()
        },
        {
          label: "Open & Review in Form",
          onClick: () => {
            const snapshot = { ...flow.data };
            state.demoFlow = null;
            prefillDemoStudio(snapshot);
          }
        },
        {
          label: "Cancel",
          onClick: () => {
            state.demoFlow = null;
            addMessage("Cancelled — nothing was submitted.", "bot");
          }
        }
      ]);
      return;
    }

    if (flow.step === "confirm") {
      if (lower.includes("yes") || lower.includes("submit") || lower.includes("send")) {
        await submitChatDemo();
      } else {
        addMessage("Use the buttons above to submit now, review in the form, or cancel.", "bot");
      }
    }
  }

  async function submitChatDemo() {
    if (!state.demoFlow || state.sending) return;
    state.sending = true;
    const payload = {
      ...state.demoFlow.data,
      requestType: "chatbot",
      source: "ai-assistant"
    };
    const typing = addTyping();
    try {
      const res = await fetch(`${T.API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json().catch(() => ({}));
      typing.remove();
      if (!res.ok) {
        throw new Error(json.message || `Server returned ${res.status}`);
      }
      state.demoFlow = null;
      const ref = json.data && json.data.id ? ` (Ref: ${String(json.data.id).slice(-6).toUpperCase()})` : "";
      addMessage(
        `Confirmed — your demo request was saved successfully${ref}. Our team will follow up at ${payload.email}. You can also email ${T.company.email} anytime.`,
        "bot"
      );
    } catch (err) {
      typing.remove();
      addMessage(
        `I could not submit your request right now because the backend server is unreachable or returned an error (${err.message || "connection error"}). Nothing was submitted. You can open the Demo Form with your details already filled in and try again when the server is running.`,
        "bot",
        [
          {
            label: "Open Demo Form with Details",
            onClick: () => {
              const snapshot = { ...payload };
              state.demoFlow = null;
              prefillDemoStudio(snapshot);
            }
          }
        ]
      );
    } finally {
      state.sending = false;
    }
  }

  // ---- Local Verified Knowledge Fallback (transparently labeled) ----
  function localKnowledgeReply(q) {
    const l = q.toLowerCase();

    if (/(demo|book|schedule|call|quote|contact|talk|meeting|request)/.test(l)) {
      startDemoFlow();
      return null;
    }
    if (/(how.*work|process|step|deliver|methodology|timeline)/.test(l)) {
      return {
        text:
          "TechOrbit follows 4 clear stages:\n" +
          "1. Tell us the problem — we learn how your business runs today.\n" +
          "2. We design the solution — picking the right AI and tools for the job.\n" +
          "3. We build and connect — plugging into your website, CRM, WhatsApp, and databases.\n" +
          "4. We monitor and improve — monthly support keeps it accurate as you grow.",
        actions: [{ label: "See Process Section", onClick: () => navigateTo("#process") }]
      };
    }
    if (/(why.*choose|different|trust|security|privacy|cert)/.test(l)) {
      return {
        text:
          "TechOrbit focuses on solving one real business problem at a time with reliable AI — built around tools you already use (Zoho, Tally, WhatsApp, Google Sheets). API keys stay server-side and admin routes use JWT auth. We do not claim unverified certifications or publish invented testimonials.",
        actions: [
          { label: "Open Trust Center", onClick: () => (window.location.href = "trust.html") },
          { label: "Why TechOrbit", onClick: () => navigateTo("#why") }
        ]
      };
    }
    if (/(sample|project|case|example|live demo|preview)/.test(l)) {
      return {
        text: "You can test 4 interactive sample demonstrations right on our homepage: WhatsApp/Voice AI flow, OCR Invoice Extractor, Predictive Trend Alert simulator, and API Integration flow. They are clearly labeled as technical sample scenarios.",
        actions: [{ label: "Try Sample Demos", onClick: () => navigateTo("#demos") }]
      };
    }
    if (/(service|offer|what.*do|list|capabilit)/.test(l)) {
      return {
        text:
          "TechOrbit provides 8 verified services:\n" +
          T.services.map((s) => `${s.index}. ${s.id} — ${s.tagline}`).join("\n"),
        actions: [
          { label: "Explore Services", onClick: () => navigateTo("#services") },
          { label: "Help Me Choose", onClick: () => navigateTo("#finder") }
        ]
      };
    }
    if (/(price|cost|pricing|charge|budget|fee)/.test(l)) {
      return {
        text: "TechOrbit does not publish fixed pricing online because cost depends on workflow scope and integrations. Request a demo with your requirements to receive a tailored plan and quote.",
        actions: [{ label: "Request a Demo", onClick: () => startDemoFlow() }]
      };
    }
    if (/(industr|health|clinic|retail|finance|manufactur|agricultur)/.test(l)) {
      return {
        text: "TechOrbit serves 5 core industries: Healthcare (clinics), Retail, Finance and Business, Manufacturing, and Agriculture.",
        actions: [{ label: "View Industry Blueprints", onClick: () => navigateTo("#industries") }]
      };
    }
    // Check specific service match
    const match = T.services.find(
      (s) =>
        l.includes(s.id.toLowerCase()) ||
        (s.slug === "voice-ai" && /(voice|tamil|call|phone)/.test(l)) ||
        (s.slug === "ai-chatbots" && /(chatbot|whatsapp|bot)/.test(l)) ||
        (s.slug === "document-data-automation" && /(ocr|invoice|bill|pdf|excel|document)/.test(l)) ||
        (s.slug === "api-integration" && /(zoho|tally|sheet|api|integrat|payment)/.test(l)) ||
        (s.slug === "predictive-analytics" && /(analytic|dashboard|trend|predict)/.test(l)) ||
        (s.slug === "machine-learning" && /(machine learning|\bml\b|forecast|model)/.test(l)) ||
        (s.slug === "software-development" && /(software|web app|crm|portal)/.test(l))
    );
    if (match) {
      return {
        text: `${match.shortTitle}: ${match.summary}\n\nWhat it solves: ${match.whatItSolves}`,
        actions: [
          { label: `Open ${match.id} Page`, onClick: () => navigateTo("", match.slug) },
          { label: "Request Demo for This", onClick: () => startDemoFlow(match.id) }
        ]
      };
    }
    if (/(explore techorbit|who are you|about|where|location|chennai|email)/.test(l)) {
      return {
        text: `TechOrbit is an AI solutions and smart automation company based in ${T.company.location}. Mission: ${T.company.mission} Vision: ${T.company.vision}\n\nContact: ${T.company.email}`,
        actions: [{ label: "Explore All Services", onClick: () => navigateTo("#services") }]
      };
    }

    return {
      text: "I can help you explore TechOrbit's 8 verified services, explain how we work, show our Trust Center, or start a demo request. What would you like to look into?",
      actions: [
        { label: "Discover Our Services", onClick: () => navigateTo("#services") },
        { label: "Request a Demo", onClick: () => startDemoFlow() }
      ]
    };
  }

  async function handleUserMessage(raw) {
    const text = raw.trim();
    if (!text || state.sending) return;
    addMessage(text, "user");

    // Active conversational demo-collection flow takes priority
    if (state.demoFlow) {
      await processDemoStep(text);
      return;
    }

    // Intercept clear demo/navigation quick intents instantly
    const lower = text.toLowerCase();
    if (lower === "request a demo") {
      startDemoFlow();
      return;
    }

    // Try real Gemini AI microservice first
    state.sending = true;
    sendBtn.disabled = true;
    const typing = addTyping();
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      const res = await fetch(`${T.AI_API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: state.history.slice(-6)
        }),
        signal: controller.signal
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error("AI endpoint unavailable");
      const data = await res.json();
      typing.remove();
      state.aiStatus = "online";
      statusEl.textContent = "Live AI connected";
      addMessage(data.reply || "How else can I help with TechOrbit?", "bot", [
        { label: "Request a Demo", onClick: () => startDemoFlow() }
      ]);
    } catch {
      typing.remove();
      state.aiStatus = "offline";
      statusEl.textContent = "Guided mode (verified FAQ)";
      const fallback = localKnowledgeReply(text);
      if (fallback) {
        addMessage(fallback.text, "bot", fallback.actions || []);
      }
    } finally {
      state.sending = false;
      sendBtn.disabled = false;
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = "";
    handleUserMessage(val);
  });

  root.querySelectorAll(".ast-chip").forEach((chip) => {
    chip.addEventListener("click", () => handleUserMessage(chip.dataset.q));
  });
})();
