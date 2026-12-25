/* =====================================================================
   TechOrbit — Homepage Interactive Experience Controller
   Drives: Hero Orbit Console, Before/After Toggle, Service Explorer,
   Service Finder, Industry Blueprints, 4 Interactive Sample Demos,
   How We Work Timeline, FAQ Accordion, and 4-Step Demo Studio.
   ===================================================================== */
(function () {
  const T = window.TECHORBIT;
  if (!T) return;

  const $ = (id) => document.getElementById(id);

  // ---------------- 1. HERO ORBIT CONSOLE ----------------
  const heroFlows = {
    chatbot: {
      label: "AI Chatbot · WhatsApp & Web",
      slug: "ai-chatbots",
      nodes: [
        { idx: "IN", title: "Customer Enquiry", sub: "Website widget or WhatsApp message", tag: "24/7" },
        { idx: "AI", title: "Grounded Knowledge Check", sub: "Approved FAQs, hours & service rules", tag: "No Guessing" },
        { idx: "DB", title: "Lead & Slot Capture", sub: "Name, contact & requirement structured", tag: "Validated" },
        { idx: "OUT", title: "CRM / Sheet Sync", sub: "Logged for instant team visibility", tag: "Automated" }
      ]
    },
    voice: {
      label: "Voice AI · Tamil & English",
      slug: "voice-ai",
      nodes: [
        { idx: "TRG", title: "Reminder / Update Queue", sub: "Clinic visits or delivery schedule", tag: "Scheduled" },
        { idx: "VOX", title: "Bilingual Voice Agent", sub: "Natural Tamil & English call flow", tag: "TA / EN" },
        { idx: "NLP", title: "Response Capture", sub: "Confirm, reschedule, or callback note", tag: "Live" },
        { idx: "LOG", title: "Staff Exception List", sub: "Only reschedules need manual action", tag: "Clear Log" }
      ]
    },
    ocr: {
      label: "Document & Data Automation",
      slug: "document-data-automation",
      nodes: [
        { idx: "PDF", title: "Invoice / Bill Upload", sub: "PDF scan, receipt, or form photo", tag: "Input" },
        { idx: "OCR", title: "OCR + AI Field Parsing", sub: "Vendor, date, line items & totals", tag: "Extract" },
        { idx: "CHK", title: "Validation Check", sub: "Flags missing or mismatched totals", tag: "Review" },
        { idx: "XLS", title: "Clean Excel Export", sub: "Structured rows ready for accounts", tag: "Export" }
      ]
    },
    api: {
      label: "API Integration · Connected Stack",
      slug: "api-integration",
      nodes: [
        { idx: "EVT", title: "Order / Payment Webhook", sub: "Single business event triggers flow", tag: "Event" },
        { idx: "API", title: "Secure Server Middleware", sub: "Keys kept in backend env vars", tag: "Protected" },
        { idx: "CRM", title: "Zoho & Tally Sync", sub: "Records updated without re-typing", tag: "Connected" },
        { idx: "MSG", title: "WhatsApp & Sheets Update", sub: "Customer notified & sheet logged", tag: "Unified" }
      ]
    }
  };

  let heroPulseTimer;
  function renderHeroFlow(key) {
    const f = heroFlows[key];
    if (!f || !$("heroFlowNodes")) return;
    $("heroConsoleLabel").textContent = f.label;
    $("heroFlowLink").href = `service.html?s=${encodeURIComponent(f.slug)}`;
    $("heroFlowNodes").innerHTML = f.nodes
      .map(
        (n, i) => `
        <div class="flow-node card-enter-x" style="--i:${i}" data-step="${i}">
          <span class="flow-node-idx">${n.idx}</span>
          <span><strong>${n.title}</strong><small>${n.sub}</small></span>
          <span class="flow-node-tag">${n.tag}</span>
        </div>`
      )
      .join("");

    document.querySelectorAll(".console-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.flow === key);
    });

    // Subtle sequential highlight (respects reduced motion)
    clearInterval(heroPulseTimer);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      let idx = 0;
      const nodes = $("heroFlowNodes").querySelectorAll(".flow-node");
      const tick = () => {
        nodes.forEach((n, i) => n.classList.toggle("pulse", i === idx));
        idx = (idx + 1) % nodes.length;
      };
      tick();
      heroPulseTimer = setInterval(tick, 1800);
    }
  }
  document.querySelectorAll(".console-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderHeroFlow(btn.dataset.flow));
  });
  renderHeroFlow("chatbot");

  // ---------------- 2. BEFORE / AFTER REALITY ----------------
  function renderBeforeAfter(id) {
    const item = T.beforeAfter.find((x) => x.id === id) || T.beforeAfter[0];
    document.querySelectorAll("[data-ba]").forEach((b) =>
      b.classList.toggle("active", b.dataset.ba === item.id)
    );
    $("baGrid").innerHTML = `
      <div class="ba-panel card-enter" style="--i:0">
        <span class="pill pill-signal">Without Automation</span>
        <h3>${item.beforeTitle}</h3>
        <ul class="ba-list">
          ${item.beforePoints.map((p) => `<li><span class="ba-mark" aria-hidden="true">&minus;</span><span>${p}</span></li>`).join("")}
        </ul>
      </div>
      <div class="ba-panel after card-enter" style="--i:1">
        <span class="pill pill-dark">With Practical TechOrbit AI</span>
        <h3>${item.afterTitle}</h3>
        <ul class="ba-list">
          ${item.afterPoints.map((p) => `<li><span class="ba-mark" aria-hidden="true">&#10003;</span><span>${p}</span></li>`).join("")}
        </ul>
        <div class="ba-cta">
          <a href="service.html?s=${encodeURIComponent(item.serviceSlug)}" class="btn btn-ghost-dark btn-sm">Explore how this works &rarr;</a>
        </div>
      </div>
    `;
  }
  if ($("baTabs")) {
    $("baTabs").innerHTML = T.beforeAfter
      .map((x, i) => `<button type="button" class="tab-btn ${i === 0 ? "active" : ""}" data-ba="${x.id}">${x.label}</button>`)
      .join("");
    $("baTabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-ba]");
      if (b) renderBeforeAfter(b.dataset.ba);
    });
    renderBeforeAfter(T.beforeAfter[0].id);
  }

  // ---------------- 3. SERVICE EXPLORER (ALL 8 SERVICES) ----------------
  let activeCat = "all";
  let activeSlug = T.services[0].slug;

  function renderServiceRail() {
    const filtered = activeCat === "all" ? T.services : T.services.filter((s) => s.category === activeCat);
    if (!filtered.some((s) => s.slug === activeSlug)) activeSlug = filtered[0].slug;

    $("serviceRail").innerHTML = filtered
      .map(
        (s, i) => `
        <button type="button" class="svc-rail-item card-enter-x ${s.slug === activeSlug ? "active" : ""}" style="--i:${i}" data-slug="${s.slug}">
          <span class="svc-idx">${s.index}</span>
          <span>
            <strong>${s.shortTitle}</strong>
            <small>${s.categoryLabel}</small>
          </span>
          <span aria-hidden="true">&rarr;</span>
        </button>`
      )
      .join("");
    renderServiceDetail(activeSlug);
  }

  function renderServiceDetail(slug) {
    const s = T.services.find((x) => x.slug === slug) || T.services[0];
    $("serviceDetail").innerHTML = `
      <div class="svc-detail-head">
        <span class="pill pill-cobalt">${s.index} &middot; ${s.categoryLabel}</span>
        <span class="mono" style="font-size:0.72rem;color:var(--muted);">Verified TechOrbit Offering</span>
      </div>
      <h3>${s.shortTitle}</h3>
      <p class="svc-detail-lead">${s.summary}</p>

      <div class="svc-mini-grid">
        <div class="svc-mini-box">
          <label>Problem It Solves</label>
          <p>${s.whatItSolves}</p>
        </div>
        <div class="svc-mini-box">
          <label>Who Needs It</label>
          <p>${s.whoNeedsIt}</p>
        </div>
        <div class="svc-mini-box">
          <label>How TechOrbit Provides It</label>
          <p>${s.howWeBuild}</p>
        </div>
        <div class="svc-mini-box">
          <label>Expected Value</label>
          <p>${s.expectedValue}</p>
        </div>
      </div>

      <div class="svc-flow-bar">
        <span class="mono">${s.sampleExample.label} (Sample Workflow)</span>
        <div class="svc-flow-steps">
          ${s.sampleExample.flow.map((f, i) => `<span class="svc-flow-chip">${f}</span>${i < s.sampleExample.flow.length - 1 ? '<span class="svc-flow-arrow">&rarr;</span>' : ""}`).join("")}
        </div>
      </div>

      <div class="svc-tech-row">
        ${s.tech.map((t) => `<span class="pill">${t}</span>`).join("")}
      </div>

      <div class="svc-detail-actions">
        <a href="service.html?s=${encodeURIComponent(s.slug)}" class="btn btn-primary btn-sm">Full Service Guide &rarr;</a>
        <button type="button" class="btn btn-accent btn-sm" id="addSvcToDemoBtn">Request Demo for This</button>
        <button type="button" class="btn btn-outline btn-sm" id="askSvcBotBtn">Ask Assistant</button>
      </div>
    `;
    window.TechOrbitAnimate?.swap($("serviceDetail"));
    window.TechOrbitAnimate?.stagger($("serviceDetail").querySelector(".svc-mini-grid"), "card-flip");
    $("addSvcToDemoBtn").onclick = () => {
      if (typeof window.prefillDemoForm === "function") {
        window.prefillDemoForm({ services: [s.id] });
      }
    };
    $("askSvcBotBtn").onclick = () => {
      window.TechOrbitAssistant?.open(`Tell me more about ${s.id} and how TechOrbit implements it.`);
    };
  }

  document.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      document.querySelectorAll("[data-cat]").forEach((b) => b.classList.toggle("active", b === btn));
      renderServiceRail();
    });
  });
  if ($("serviceRail")) {
    $("serviceRail").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-slug]");
      if (!btn) return;
      activeSlug = btn.dataset.slug;
      $("serviceRail").querySelectorAll(".svc-rail-item").forEach((b) => b.classList.toggle("active", b.dataset.slug === activeSlug));
      renderServiceDetail(activeSlug);
    });
    renderServiceRail();
  }

  // ---------------- 4. INTERACTIVE SERVICE FINDER ----------------
  const finderQuestions = [
    {
      key: "goal",
      q: "What are you mainly trying to achieve right now?",
      options: [
        { val: "customers", label: "Respond to customers faster", sub: "Chat, WhatsApp, or bilingual phone calls" },
        { val: "manual", label: "Cut manual admin & data entry", sub: "Invoices, PDFs, leads, follow-ups, tickets" },
        { val: "insight", label: "Understand data & spot risks early", sub: "Forecasts, dashboards, alerts, recommendations" },
        { val: "build", label: "Build or connect software tools", sub: "Custom apps, CRMs, Zoho, Tally, Sheets, payments" }
      ]
    },
    {
      key: "challenge",
      q: "What kind of challenge slows you down most?",
      options: [
        { val: "volume", label: "Repetitive messages or calls", sub: "Staff answering the same questions daily" },
        { val: "docs", label: "Paperwork & scattered bills", sub: "Manual typing from PDFs or forms into Excel" },
        { val: "silos", label: "Disconnected apps & spreadsheets", sub: "Re-entering data across separate systems" },
        { val: "blind", label: "Reactive decisions & surprises", sub: "Issues spotted only after downtime or delay" }
      ]
    },
    {
      key: "channel",
      q: "Which focus matters most to your team?",
      options: [
        { val: "tamil", label: "Tamil & English voice calls", sub: "Reminders, updates & customer enquiries" },
        { val: "whatsapp", label: "Website / WhatsApp chat", sub: "Lead capture, FAQs & appointment booking" },
        { val: "excel", label: "Excel, Tally, Zoho, or Sheets", sub: "Clean exports and connected pipelines" },
        { val: "custom", label: "A custom dashboard or web portal", sub: "Built around your specific workflow" }
      ]
    },
    {
      key: "stage",
      q: "Where are you in your project journey?",
      options: [
        { val: "idea", label: "Exploring an idea", sub: "Want guidance on what is realistic first" },
        { val: "existing", label: "Improving an existing workflow", sub: "Already have tools and processes running" }
      ]
    }
  ];

  const finderState = { step: 0, answers: {} };

  function computeRecommendations(a) {
    const scores = {};
    const add = (slug, pts) => (scores[slug] = (scores[slug] || 0) + pts);

    if (a.goal === "customers") { add("ai-chatbots", 3); add("voice-ai", 3); }
    if (a.goal === "manual") { add("smart-automation", 3); add("document-data-automation", 3); }
    if (a.goal === "insight") { add("predictive-analytics", 3); add("machine-learning", 3); }
    if (a.goal === "build") { add("software-development", 3); add("api-integration", 3); }

    if (a.challenge === "volume") { add("ai-chatbots", 2); add("voice-ai", 2); }
    if (a.challenge === "docs") { add("document-data-automation", 4); }
    if (a.challenge === "silos") { add("api-integration", 4); add("smart-automation", 2); }
    if (a.challenge === "blind") { add("predictive-analytics", 4); add("machine-learning", 2); }

    if (a.channel === "tamil") add("voice-ai", 4);
    if (a.channel === "whatsapp") add("ai-chatbots", 4);
    if (a.channel === "excel") { add("document-data-automation", 2); add("api-integration", 3); }
    if (a.channel === "custom") { add("software-development", 4); add("predictive-analytics", 2); }

    return Object.entries(scores)
      .sort((x, y) => y[1] - x[1])
      .slice(0, 3)
      .map(([slug]) => T.services.find((s) => s.slug === slug))
      .filter(Boolean);
  }

  function renderFinder() {
    const box = $("finderBox");
    if (!box) return;

    if (finderState.step >= finderQuestions.length) {
      const recs = computeRecommendations(finderState.answers);
      const stageNote = finderState.answers.stage === "idea"
        ? "Since you're exploring an idea, starting with a short discovery call on one focused use case is the lowest-risk path."
        : "Since you have an existing workflow, we'll review your current tools first so nothing gets replaced unnecessarily.";
      box.innerHTML = `
        <div class="finder-progress">${finderQuestions.map(() => `<span class="finder-dot done"></span>`).join("")}</div>
        <span class="pill pill-emerald">Recommended Starting Points</span>
        <h3 class="finder-q" style="margin-top:12px;">Based on your answers, start by exploring:</h3>
        <p style="color:var(--muted);font-size:0.94rem;">${stageNote}</p>
        <div class="finder-results">
          ${recs
            .map(
              (r, i) => `
              <div class="finder-rec card-flip" style="--i:${i}">
                <span class="mono" style="font-size:0.7rem;color:var(--cobalt);">${r.index} &middot; ${r.categoryLabel}</span>
                <h4>${r.shortTitle}</h4>
                <p>${r.tagline}</p>
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;">
                  <a href="service.html?s=${encodeURIComponent(r.slug)}" class="btn btn-outline btn-sm">Explore</a>
                  <button type="button" class="btn btn-accent btn-sm" data-rec-demo="${r.id}">Demo</button>
                </div>
              </div>`
            )
            .join("")}
        </div>
        <div class="finder-nav">
          <button type="button" class="btn btn-outline btn-sm" id="finderReset">&larr; Start Over</button>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button type="button" class="btn btn-outline btn-sm" id="finderAskBot">Ask Assistant</button>
            <button type="button" class="btn btn-primary btn-sm" id="finderDemoAll">Request Demo for All Recommended</button>
          </div>
        </div>
      `;
      box.querySelectorAll("[data-rec-demo]").forEach((b) =>
        b.addEventListener("click", () => window.prefillDemoForm?.({ services: [b.dataset.recDemo] }))
      );
      $("finderReset").onclick = () => { finderState.step = 0; finderState.answers = {}; renderFinder(); };
      $("finderAskBot").onclick = () => window.TechOrbitAssistant?.open(`I used the service finder and got recommended: ${recs.map((r) => r.id).join(", ")}. Can you compare them for me?`);
      $("finderDemoAll").onclick = () => window.prefillDemoForm?.({ services: recs.map((r) => r.id) });
      return;
    }

    const q = finderQuestions[finderState.step];
    box.innerHTML = `
      <div class="finder-progress">
        ${finderQuestions.map((_, i) => `<span class="finder-dot ${i <= finderState.step ? "done" : ""}"></span>`).join("")}
      </div>
      <span class="mono" style="font-size:0.72rem;color:var(--cobalt);text-transform:uppercase;">Question ${finderState.step + 1} of ${finderQuestions.length}</span>
      <h3 class="finder-q" style="margin-top:8px;">${q.q}</h3>
      <div class="finder-options">
        ${q.options
          .map(
            (o, i) => `
            <button type="button" class="finder-opt card-enter ${finderState.answers[q.key] === o.val ? "selected" : ""}" style="--i:${i}" data-val="${o.val}">
              <strong>${o.label}</strong>
              <small>${o.sub}</small>
            </button>`
          )
          .join("")}
      </div>
      <div class="finder-nav">
        <button type="button" class="btn btn-outline btn-sm" id="finderBack" ${finderState.step === 0 ? "disabled" : ""}>&larr; Back</button>
        <span style="font-size:0.82rem;color:var(--muted);">Optional helper &mdash; pick an answer to continue</span>
      </div>
    `;
    box.querySelectorAll("[data-val]").forEach((btn) =>
      btn.addEventListener("click", () => {
        finderState.answers[q.key] = btn.dataset.val;
        finderState.step += 1;
        renderFinder();
      })
    );
    $("finderBack").onclick = () => {
      if (finderState.step > 0) { finderState.step -= 1; renderFinder(); }
    };
  }
  renderFinder();

  // ---------------- 5. INDUSTRY BLUEPRINTS ----------------
  function renderIndustry(id) {
    const ind = T.industries.find((x) => x.id === id) || T.industries[0];
    document.querySelectorAll("[data-ind]").forEach((b) =>
      b.classList.toggle("active", b.dataset.ind === ind.id)
    );
    $("industryPanel").innerHTML = `
      <div>
        <span class="pill pill-signal">${ind.kicker} &middot; ${ind.name}</span>
        <h3>${ind.headline}</h3>
        <p class="lead-copy">${ind.summary}</p>
        <h4 style="font-size:0.8rem;font-family:var(--font-mono);text-transform:uppercase;color:var(--muted);margin-bottom:10px;">Common Operational Friction</h4>
        <ul class="ind-list">
          ${ind.challenges.map((c) => `<li>${c}</li>`).join("")}
        </ul>
      </div>
      <div>
        <h4 style="font-size:0.8rem;font-family:var(--font-mono);text-transform:uppercase;color:var(--cobalt);margin-bottom:12px;">Relevant TechOrbit Services</h4>
        <div class="ind-sol-stack">
          ${ind.solutions
            .map((sol, i) => {
              const svc = T.services.find((s) => s.id === sol.name);
              const href = svc ? `service.html?s=${encodeURIComponent(svc.slug)}` : "#services";
              return `
                <a class="ind-sol-card card-enter-x" style="--i:${i}" href="${href}">
                  <span><strong>${sol.name}</strong><small>${sol.note}</small></span>
                  <span style="color:var(--cobalt);font-weight:700;">&rarr;</span>
                </a>`;
            })
            .join("")}
        </div>
        <div class="ind-flow-note">
          <strong>Sample flow:</strong> ${ind.sampleFlow}
        </div>
      </div>
    `;
    window.TechOrbitAnimate?.swap($("industryPanel"));
  }
  if ($("industryTabs")) {
    $("industryTabs").innerHTML = T.industries
      .map((x, i) => `<button type="button" class="tab-btn ${i === 0 ? "active" : ""}" data-ind="${x.id}">${x.name}</button>`)
      .join("");
    $("industryTabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-ind]");
      if (b) renderIndustry(b.dataset.ind);
    });
    renderIndustry(T.industries[0].id);
  }

  // ---------------- 6. INTERACTIVE CAPABILITY DEMOS (LABELED SAMPLES) ----------------
  function renderLab(tab) {
    document.querySelectorAll("[data-lab]").forEach((b) =>
      b.classList.toggle("active", b.dataset.lab === tab)
    );
    const stage = $("labStage");
    if (!stage) return;

    if (tab === "chat") {
      stage.innerHTML = `
        <div class="lab-info">
          <span class="pill pill-dark">Sample Demo &middot; Voice AI &amp; Chatbots</span>
          <h3>Bilingual Tamil &amp; English Enquiry Flow</h3>
          <p>Click between sample customer scenarios to preview how a grounded assistant replies clearly and captures booking details without inventing policies.</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;">
            <button type="button" class="console-tab active" data-sim-lang="en">English Clinic Booking</button>
            <button type="button" class="console-tab" data-sim-lang="ta">Tamil Reminder Call</button>
          </div>
          <div class="lab-disclaimer">Interactive Sample Demonstration — simulated browser preview representing a typical workflow, not a live customer transcript.</div>
        </div>
        <div class="lab-widget">
          <div class="mono" style="font-size:0.7rem;color:#93c5fd;margin-bottom:8px;">SIMULATED TRANSCRIPT PREVIEW</div>
          <div class="sim-msg-list" id="simChatList"></div>
        </div>
      `;
      const show = (lang) => {
        stage.querySelectorAll("[data-sim-lang]").forEach((b) => b.classList.toggle("active", b.dataset.simLang === lang));
        const msgs = lang === "ta"
          ? [
              ["out", "வணக்கம்! நாளை காலை 10:30 மணிக்கு உங்கள் சந்திப்பை உறுதிப்படுத்த TechOrbit உதவியாளர் அழைக்கிறேன்."],
              ["in", "ஆம், நாளை 10:30 மணிக்கு வருகிறேன்."],
              ["out", "நன்றி! உங்கள் சந்திப்பு உறுதி செய்யப்பட்டது. நேரில் சந்திப்போம்."],
              ["in", "[System Log] Status updated → Confirmed (Tamil Voice Call)"]
            ]
          : [
              ["in", "Hi, can I book a general checkup for tomorrow evening?"],
              ["out", "I can help note your preferred slot. Our sample clinic hours run until 8 PM. Could you share your name and preferred time?"],
              ["in", "Karthik — around 6:30 PM."],
              ["out", "Thank you, Karthik. Your enquiry for tomorrow at 6:30 PM is queued for confirmation."]
            ];
        $("simChatList").innerHTML = msgs.map(([t, m]) => `<div class="sim-msg ${t}">${m}</div>`).join("");
      };
      stage.querySelectorAll("[data-sim-lang]").forEach((b) => b.addEventListener("click", () => show(b.dataset.simLang)));
      show("en");
    }

    if (tab === "ocr") {
      stage.innerHTML = `
        <div class="lab-info">
          <span class="pill pill-dark">Sample Demo &middot; OCR + AI Extraction</span>
          <h3>From Messy Invoice to Clean Spreadsheet</h3>
          <p>Select a sample bill below and run the simulated parser to see how OCR and AI extract structured fields ready for Excel export.</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;">
            <button type="button" class="btn btn-accent btn-sm" id="runOcrBtn">Run Sample Extraction</button>
          </div>
          <div class="lab-disclaimer">Interactive Sample Demonstration — synthetic bill data used purely to illustrate extraction structure.</div>
        </div>
        <div class="lab-widget">
          <div class="mono" style="font-size:0.7rem;color:#93c5fd;">SAMPLE INPUT DOCUMENT (RAW TEXT)</div>
          <pre style="margin:10px 0 0;padding:12px;background:rgba(255,255,255,0.04);border-radius:8px;font-family:var(--font-mono);font-size:0.76rem;color:#cbd5e1;overflow-x:auto;">SAMPLE BILL #INV-2041
Vendor: Example Traders Chennai
Date:   12-Nov-2026
Items:  Thermal Paper Rolls (x10)
Status: Tax Invoice Copy (Scan)</pre>
          <div id="ocrOut" style="margin-top:14px;font-size:0.84rem;color:#9db0ca;">Click "Run Sample Extraction" to map fields into structured Excel columns.</div>
        </div>
      `;
      $("runOcrBtn").onclick = () => {
        $("ocrOut").innerHTML = `
          <div class="mono" style="font-size:0.69rem;color:#6ee7b7;margin-bottom:4px;">EXTRACTED STRUCTURED TABLE (READY FOR EXCEL/CSV)</div>
          <table class="ocr-table">
            <thead><tr><th>Field</th><th>Parsed Value</th><th>Check</th></tr></thead>
            <tbody>
              <tr><td>Invoice No</td><td>INV-2041</td><td style="color:#6ee7b7;">Verified</td></tr>
              <tr><td>Vendor</td><td>Example Traders Chennai</td><td style="color:#6ee7b7;">Verified</td></tr>
              <tr><td>Date</td><td>2026-11-12</td><td style="color:#6ee7b7;">Normalized</td></tr>
              <tr><td>Line Item</td><td>Thermal Paper Rolls &times; 10</td><td style="color:#fdba74;">Review qty</td></tr>
            </tbody>
          </table>`;
      };
    }

    if (tab === "analytics") {
      stage.innerHTML = `
        <div class="lab-info">
          <span class="pill pill-dark">Sample Demo &middot; Predictive Analytics</span>
          <h3>Early-Warning Trend Detection</h3>
          <p>Toggle between normal operating patterns and a drifting trend to preview how predictive dashboards flag issues before a breakdown occurs.</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;">
            <button type="button" class="console-tab active" data-mode="normal">Normal Baseline</button>
            <button type="button" class="console-tab" data-mode="drift">Simulate Drift Alert</button>
          </div>
          <div class="lab-disclaimer">Interactive Sample Demonstration — illustrative trend bars only, not live machine data.</div>
        </div>
        <div class="lab-widget">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="mono" style="font-size:0.7rem;color:#93c5fd;">SAMPLE METRIC TREND</span>
            <span class="mono" id="driftBadge" style="font-size:0.7rem;color:#6ee7b7;">STATUS: WITHIN BASELINE</span>
          </div>
          <div class="spark-bars" id="sparkBars" style="margin-bottom:26px;"></div>
          <p id="driftMsg" style="font-size:0.83rem;color:#cbd5e1;margin-top:8px;">All readings sit comfortably inside expected operating range.</p>
        </div>
      `;
      const draw = (mode) => {
        stage.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
        const vals = mode === "drift" ? [38, 42, 46, 54, 63, 74, 86, 94] : [36, 41, 39, 44, 42, 38, 43, 40];
        $("sparkBars").innerHTML = vals
          .map((v, i) => `<div class="spark-bar ${mode === "drift" && v >= 74 ? "alert" : ""}" style="height:${v}%"><span>D${i + 1}</span></div>`)
          .join("");
        $("driftBadge").textContent = mode === "drift" ? "STATUS: EARLY ALERT" : "STATUS: WITHIN BASELINE";
        $("driftBadge").style.color = mode === "drift" ? "#fdba74" : "#6ee7b7";
        $("driftMsg").textContent = mode === "drift"
          ? "Gradual upward drift detected over 3 cycles — triggers an early inspection alert before threshold breach."
          : "All readings sit comfortably inside expected operating range.";
      };
      stage.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => draw(b.dataset.mode)));
      draw("normal");
    }

    if (tab === "api") {
      stage.innerHTML = `
        <div class="lab-info">
          <span class="pill pill-dark">Sample Demo &middot; API Integration</span>
          <h3>One Event Updating Your Entire Stack</h3>
          <p>Trigger a simulated order or enquiry event to watch how TechOrbit connects WhatsApp, Zoho, Tally, and Google Sheets through one secure server-side pipeline.</p>
          <div style="margin-top:18px;">
            <button type="button" class="btn btn-accent btn-sm" id="fireEvtBtn">Simulate Incoming Event</button>
          </div>
          <div class="lab-disclaimer">Interactive Sample Demonstration — simulated webhook propagation, no external services called.</div>
        </div>
        <div class="lab-widget">
          <div class="mono" style="font-size:0.7rem;color:#93c5fd;margin-bottom:12px;">CONNECTED PIPELINE LOG</div>
          <div class="flow-nodes" id="apiSimNodes">
            ${[
              ["01", "Website / Payment Event", "Awaiting trigger..."],
              ["02", "TechOrbit Backend API", "Validates payload & secrets"],
              ["03", "Zoho CRM / Google Sheets", "Creates structured record"],
              ["04", "Tally / WhatsApp Dispatch", "Prepares billing & sends update"]
            ]
              .map(
                ([i, t, s]) => `
                <div class="flow-node" data-an="${i}">
                  <span class="flow-node-idx">${i}</span>
                  <span><strong>${t}</strong><small>${s}</small></span>
                  <span class="flow-node-tag">Idle</span>
                </div>`
              )
              .join("")}
          </div>
        </div>
      `;
      $("fireEvtBtn").onclick = () => {
        const nodes = $("apiSimNodes").querySelectorAll(".flow-node");
        nodes.forEach((n) => {
          n.classList.remove("pulse");
          n.querySelector(".flow-node-tag").textContent = "Queued";
        });
        nodes.forEach((n, idx) => {
          setTimeout(() => {
            n.classList.add("pulse");
            n.querySelector(".flow-node-tag").textContent = "Synced";
          }, idx * 360);
        });
      };
    }
    window.TechOrbitAnimate?.swap(stage);
  }
  if ($("labTabs")) {
    $("labTabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-lab]");
      if (b) renderLab(b.dataset.lab);
    });
    renderLab("chat");
  }

  // ---------------- 7. WHY TECHORBIT ----------------
  if ($("diffList")) {
    $("diffList").innerHTML = T.differentiators
      .map(
        (d) => `
        <div class="diff-row">
          <div class="diff-num">${d.num}</div>
          <div>
            <h3>${d.title}</h3>
            <div class="diff-q">${d.question}</div>
          </div>
          <p>${d.answer}</p>
        </div>`
      )
      .join("");
  }

  // ---------------- 8. HOW WE WORK TIMELINE ----------------
  function renderProcess(idx) {
    const step = T.processSteps[idx] || T.processSteps[0];
    document.querySelectorAll("[data-proc]").forEach((b, i) =>
      b.classList.toggle("active", i === idx)
    );
    $("processDetail").innerHTML = `
      <div>
        <span class="pill pill-cobalt">Stage ${step.num} &middot; ${step.label}</span>
        <h3>${step.title}</h3>
        <p style="color:var(--muted);font-size:1rem;line-height:1.72;">${step.detail}</p>
      </div>
      <div class="proc-meta-grid">
        <div class="proc-meta-box">
          <label>What You Receive</label>
          <ul>${step.deliverables.map((d) => `<li>${d}</li>`).join("")}</ul>
        </div>
        <div class="proc-meta-box">
          <label>What We Need From You</label>
          <p style="font-size:0.9rem;color:var(--ink-2);">${step.customerInput}</p>
        </div>
      </div>
    `;
    window.TechOrbitAnimate?.swap($("processDetail"));
    window.TechOrbitAnimate?.stagger($("processDetail").querySelector(".proc-meta-grid"), "card-enter-xr");
  }
  if ($("processRail")) {
    $("processRail").innerHTML = T.processSteps
      .map(
        (s, i) => `
        <button type="button" class="proc-step-btn ${i === 0 ? "active" : ""}" data-proc="${i}">
          <span class="mono">${s.num} &middot; ${s.label}</span>
          <strong>${s.title}</strong>
          <small>${s.short}</small>
        </button>`
      )
      .join("");
    $("processRail").addEventListener("click", (e) => {
      const b = e.target.closest("[data-proc]");
      if (b) renderProcess(Number(b.dataset.proc));
    });
    renderProcess(0);
  }

  // ---------------- 9. TRUST PREVIEW GRID ----------------
  if ($("trustGrid")) {
    $("trustGrid").innerHTML = T.trustItems
      .map((item) => {
        const cls = item.status === "Implemented"
          ? "pill-emerald"
          : item.status === "Active Policy"
          ? "pill-cobalt"
          : "pill-signal";
        return `
          <div class="trust-card">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;">
              <span class="mono" style="font-size:0.68rem;color:var(--muted);text-transform:uppercase;">${item.tag}</span>
              <span class="pill ${cls}">${item.status}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.body}</p>
          </div>`;
      })
      .join("");
  }

  // ---------------- 10. FAQ ACCORDION ----------------
  function renderFaqs(filter = "") {
    const q = filter.trim().toLowerCase();
    const list = T.faqs.filter(
      (f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
    );
    $("faqList").innerHTML = list.length
      ? list
          .map(
            (f, i) => `
            <div class="faq-item ${i === 0 && !q ? "open" : ""}">
              <button type="button" class="faq-q" aria-expanded="${i === 0 && !q}">
                <span>${f.q}</span>
                <span class="faq-icon" aria-hidden="true">+</span>
              </button>
              <div class="faq-a">${f.a}</div>
            </div>`
          )
          .join("")
      : `<p style="padding:20px 0;color:var(--muted);">No matching FAQs found. Ask the TechOrbit Assistant in the bottom-right corner!</p>`;
  }
  if ($("faqList")) {
    renderFaqs();
    $("faqList").addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-q");
      if (!btn) return;
      const item = btn.closest(".faq-item");
      const willOpen = !item.classList.contains("open");
      item.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
    $("faqSearch")?.addEventListener("input", (e) => renderFaqs(e.target.value));
  }

  // ---------------- 11. MULTI-STEP REQUEST A DEMO STUDIO ----------------
  const DEMO_EXTRAS = [
    { id: "Other / Custom Requirements", desc: "Describe a workflow or custom idea not listed above." },
    { id: "Not Sure Yet — Help Me Choose", desc: "We'll guide you to the simplest fitting option." }
  ];

  const demo = {
    step: 1,
    submitting: false,
    data: {
      name: "",
      email: "",
      company: "",
      phone: "",
      services: [],
      customRequirement: "",
      demoFormat: "Live video walkthrough",
      message: "",
      serviceDetails: {}
    }
  };

  function populateServicePicker() {
    const picker = $("svcPicker");
    if (!picker) return;
    const all = [
      ...T.services.map((s) => ({ id: s.id, desc: s.tagline })),
      ...DEMO_EXTRAS
    ];
    picker.innerHTML = all
      .map(
        (opt) => `
        <label class="svc-pick ${demo.data.services.includes(opt.id) ? "checked" : ""}">
          <input type="checkbox" value="${opt.id}" ${demo.data.services.includes(opt.id) ? "checked" : ""}>
          <span><strong>${opt.id}</strong><small>${opt.desc}</small></span>
        </label>`
      )
      .join("");

    picker.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) {
          if (!demo.data.services.includes(cb.value)) demo.data.services.push(cb.value);
        } else {
          demo.data.services = demo.data.services.filter((v) => v !== cb.value);
        }
        cb.closest(".svc-pick").classList.toggle("checked", cb.checked);
        renderDynamicDemoFields();
      });
    });
  }

  function renderDynamicDemoFields() {
    const customWrap = $("customReqWrap");
    if (customWrap) {
      customWrap.hidden = !demo.data.services.includes("Other / Custom Requirements");
    }
    const helpNote = $("notSureNote");
    if (helpNote) {
      helpNote.hidden = !demo.data.services.includes("Not Sure Yet — Help Me Choose");
    }
    const dynHost = $("dynamicServiceFields");
    if (!dynHost) return;
    const matched = T.services.filter((s) => demo.data.services.includes(s.id) && s.demoQuestion);
    dynHost.innerHTML = matched
      .map(
        (s) => `
        <div class="field">
          <label for="dyn_${s.slug}">${s.demoQuestion.label} <small>(${s.id})</small></label>
          <input id="dyn_${s.slug}" data-dyn-key="${s.demoQuestion.key}" type="text" placeholder="${s.demoQuestion.placeholder}" value="${(demo.data.serviceDetails[s.demoQuestion.key] || "").replace(/"/g, "&quot;")}">
        </div>`
      )
      .join("");
    dynHost.querySelectorAll("[data-dyn-key]").forEach((el) => {
      el.addEventListener("input", () => {
        demo.data.serviceDetails[el.dataset.dynKey] = el.value;
      });
    });
  }

  function showDemoFeedback(msg, type = "error") {
    const el = $("demoFeedback");
    if (!el) return;
    el.hidden = !msg;
    el.textContent = msg;
    el.className = `form-feedback ${type}`;
  }

  function syncInputsToState() {
    demo.data.name = $("dName")?.value.trim() || "";
    demo.data.email = $("dEmail")?.value.trim() || "";
    demo.data.company = $("dCompany")?.value.trim() || "";
    demo.data.phone = $("dPhone")?.value.trim() || "";
    demo.data.customRequirement = $("dCustom")?.value.trim() || "";
    demo.data.demoFormat = $("dFormat")?.value || "Live video walkthrough";
    demo.data.message = $("dMessage")?.value.trim() || "";
  }

  function validateDemoStep(step) {
    syncInputsToState();
    if (step === 1) {
      if (demo.data.name.length < 2) {
        showDemoFeedback("Please enter your full name to continue.");
        $("dName")?.focus();
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(demo.data.email)) {
        showDemoFeedback("Please enter a valid work email address.");
        $("dEmail")?.focus();
        return false;
      }
    }
    if (step === 2) {
      if (demo.data.services.length === 0) {
        showDemoFeedback("Please select at least one service, 'Other / Custom Requirements', or 'Not Sure Yet'.");
        return false;
      }
      if (demo.data.services.includes("Other / Custom Requirements") && !demo.data.customRequirement) {
        showDemoFeedback("Please briefly describe your custom requirement.");
        $("dCustom")?.focus();
        return false;
      }
    }
    showDemoFeedback("");
    return true;
  }

  function renderDemoStep() {
    if (!$("demoForm")) return;
    document.querySelectorAll("[data-step-pane]").forEach((pane) => {
      pane.hidden = Number(pane.dataset.stepPane) !== demo.step;
    });
    document.querySelectorAll(".step-ind").forEach((ind) => {
      const n = Number(ind.dataset.ind);
      ind.classList.toggle("active", n === demo.step);
      ind.classList.toggle("done", n < demo.step);
    });
    $("demoPrevBtn").hidden = demo.step === 1;
    $("demoNextBtn").hidden = demo.step === 4;
    $("demoSubmitBtn").hidden = demo.step !== 4;

    if (demo.step === 2) {
      window.TechOrbitAnimate?.stagger($("svcPicker"), "card-enter");
    }
    if (demo.step === 3) renderDynamicDemoFields();
    if (demo.step === 4) {
      syncInputsToState();
      $("demoReview").innerHTML = `
        <div class="review-row"><span>Contact</span><div><strong>${demo.data.name}</strong> &middot; ${demo.data.email}</div></div>
        ${demo.data.company ? `<div class="review-row"><span>Company</span><div>${demo.data.company}</div></div>` : ""}
        ${demo.data.phone ? `<div class="review-row"><span>Phone</span><div>${demo.data.phone}</div></div>` : ""}
        <div class="review-row"><span>Services</span><div>${demo.data.services.map((s) => `<span class="pill pill-cobalt" style="margin:2px 4px 2px 0;">${s}</span>`).join("")}</div></div>
        ${demo.data.customRequirement ? `<div class="review-row"><span>Custom Need</span><div>${demo.data.customRequirement}</div></div>` : ""}
        <div class="review-row"><span>Demo Format</span><div>${demo.data.demoFormat}</div></div>
        <div class="review-row"><span>Requirements</span><div>${demo.data.message || "<em>(No extra notes added)</em>"}</div></div>
      `;
    }
  }

  if ($("demoForm")) {
    populateServicePicker();
    renderDemoStep();

    $("demoNextBtn").addEventListener("click", () => {
      if (validateDemoStep(demo.step)) {
        demo.step = Math.min(4, demo.step + 1);
        renderDemoStep();
      }
    });
    $("demoPrevBtn").addEventListener("click", () => {
      showDemoFeedback("");
      demo.step = Math.max(1, demo.step - 1);
      renderDemoStep();
    });
    $("notSureAskBtn")?.addEventListener("click", () => {
      window.TechOrbitAssistant?.open("I'm not sure which TechOrbit service fits my business. Can you help me choose?");
    });

    $("demoForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (demo.submitting) return;
      if (!validateDemoStep(1) || !validateDemoStep(2)) return;

      demo.submitting = true;
      const submitBtn = $("demoSubmitBtn");
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";
      showDemoFeedback("");

      try {
        const res = await fetch(`${T.API_URL}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: demo.data.name,
            email: demo.data.email,
            phone: demo.data.phone,
            company: demo.data.company,
            requestType: "demo",
            service: demo.data.services.join(", "),
            services: demo.data.services,
            customRequirement: demo.data.customRequirement,
            demoFormat: demo.data.demoFormat,
            serviceDetails: demo.data.serviceDetails,
            message: demo.data.message,
            source: "demo-studio"
          })
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.message || `Submission failed (HTTP ${res.status})`);

        // Genuine backend success state
        $("demoForm").hidden = true;
        $("demoReceipt").hidden = false;
        const ref = json.data?.id ? String(json.data.id).slice(-6).toUpperCase() : "SAVED";
        $("receiptRef").textContent = `Reference ID: TO-${ref}`;
        $("receiptSummary").textContent = `Thank you, ${demo.data.name}. Your request covering ${demo.data.services.join(", ")} has been saved. Our team will reach out to ${demo.data.email}.`;
      } catch (err) {
        showDemoFeedback(
          `Could not submit your request right now: ${err.message || "Backend server is unreachable"}. Please check your connection and try again — nothing was lost.`,
          "error"
        );
      } finally {
        demo.submitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Demo Request";
      }
    });

    $("demoResetBtn")?.addEventListener("click", () => {
      demo.step = 1;
      demo.data = { name: "", email: "", company: "", phone: "", services: [], customRequirement: "", demoFormat: "Live video walkthrough", message: "", serviceDetails: {} };
      $("demoForm").reset();
      populateServicePicker();
      renderDynamicDemoFields();
      $("demoReceipt").hidden = true;
      $("demoForm").hidden = false;
      renderDemoStep();
    });
  }

  // Global prefill hook (from service cards, finder, assistant, or URL query)
  window.prefillDemoForm = function (payload = {}) {
    if (payload.name && $("dName")) $("dName").value = payload.name;
    if (payload.email && $("dEmail")) $("dEmail").value = payload.email;
    if (payload.company && $("dCompany")) $("dCompany").value = payload.company;
    if (payload.phone && $("dPhone")) $("dPhone").value = payload.phone;
    if (payload.message && $("dMessage")) $("dMessage").value = payload.message;
    if (payload.customRequirement && $("dCustom")) $("dCustom").value = payload.customRequirement;
    if (Array.isArray(payload.services) && payload.services.length) {
      demo.data.services = [...new Set([...demo.data.services, ...payload.services])];
      populateServicePicker();
      renderDynamicDemoFields();
    }
    if (payload.name && payload.email && demo.data.services.length) {
      demo.step = 4;
    } else if (payload.services && payload.services.length) {
      demo.step = 1;
    }
    renderDemoStep();
    $("demo")?.scrollIntoView({ behavior: "smooth" });
  };

  // Apply prefill passed from service.html / trust.html / assistant
  try {
    const saved = sessionStorage.getItem("to_demo_prefill");
    if (saved) {
      sessionStorage.removeItem("to_demo_prefill");
      window.prefillDemoForm(JSON.parse(saved));
    }
  } catch {}
  const params = new URLSearchParams(window.location.search);
  const preSvc = params.get("service");
  if (preSvc) {
    const match = T.services.find((s) => s.slug === preSvc || s.id.toLowerCase() === preSvc.toLowerCase());
    if (match) window.prefillDemoForm({ services: [match.id] });
  }
})();
