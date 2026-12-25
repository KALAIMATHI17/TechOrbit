/* =====================================================================
   TechOrbit — Dedicated Service Detail Page Renderer
   Handles all 8 verified services via ?s=<slug>
   ===================================================================== */
(function () {
  const T = window.TECHORBIT;
  const root = document.getElementById("servicePageRoot");
  if (!T || !root) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("s") || T.services[0].slug;
  const svc = T.services.find((s) => s.slug === slug) || T.services[0];
  document.title = `${svc.shortTitle} | TechOrbit`;

  const others = T.services.filter((s) => s.slug !== svc.slug).slice(0, 3);

  root.innerHTML = `
    <section class="service-hero">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">Home</a><span>/</span>
          <a href="index.html#services">Services</a><span>/</span>
          <span style="color:#fff;">${svc.id}</span>
        </nav>
        <span class="kicker light">${svc.index} &middot; ${svc.categoryLabel}</span>
        <h1>${svc.shortTitle}</h1>
        <p class="lead">${svc.summary}</p>
        <div class="hero-cta-row">
          <a href="index.html?service=${encodeURIComponent(svc.slug)}#demo" class="btn btn-accent">Request a Demo for ${svc.id} &rarr;</a>
          <button type="button" class="btn btn-ghost-dark" id="askThisSvcBtn">Ask Assistant About This</button>
        </div>

        <div class="arch-strip" aria-label="Architecture flow diagram">
          ${svc.diagram
            .map(
              (node, i) => `
              <div class="arch-node">
                <small>Stage 0${i + 1}</small>
                <strong>${node}</strong>
              </div>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section-white">
      <div class="wrap">
        <div class="detail-2col">
          <div class="info-card">
            <span class="pill pill-cobalt">What It Means</span>
            <h3>In plain business terms</h3>
            <p>${svc.whatItMeans}</p>
          </div>
          <div class="info-card">
            <span class="pill pill-signal">Problem It Solves</span>
            <h3>Friction this removes</h3>
            <p>${svc.whatItSolves}</p>
          </div>
          <div class="info-card">
            <span class="pill">Who Needs It</span>
            <h3>Teams that benefit most</h3>
            <p>${svc.whoNeedsIt}</p>
          </div>
          <div class="info-card">
            <span class="pill pill-emerald">Why It Matters</span>
            <h3>Expected operational value</h3>
            <p>${svc.whyItMatters} ${svc.expectedValue}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap detail-2col" style="align-items:start;">
        <div>
          <span class="kicker">Implementation</span>
          <h2 class="sec-title" style="font-size:2.2rem;">How TechOrbit builds it</h2>
          <p class="sec-lead" style="margin-top:12px;">${svc.howWeBuild}</p>
          <div class="svc-tech-row" style="margin-top:20px;">
            ${svc.tech.map((t) => `<span class="pill pill-cobalt">${t}</span>`).join("")}
          </div>
        </div>
        <div class="svc-flow-bar" style="margin-top:0;padding:24px;">
          <span class="mono">${svc.sampleExample.label} &mdash; Sample Technical Scenario</span>
          <p style="color:#cbd5e1;font-size:0.9rem;margin-bottom:14px;">${svc.sampleExample.problem}</p>
          <div class="flow-nodes">
            ${svc.sampleExample.flow
              .map(
                (step, i) => `
                <div class="flow-node">
                  <span class="flow-node-idx">0${i + 1}</span>
                  <span><strong>${step}</strong></span>
                  <span class="flow-node-tag">Step</span>
                </div>`
              )
              .join("")}
          </div>
          <p style="color:#93c5fd;font-size:0.84rem;margin-top:14px;"><strong>Expected outcome:</strong> ${svc.sampleExample.outcome}</p>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="wrap">
        <span class="kicker">Workflow</span>
        <h2 class="sec-title" style="font-size:2.2rem;margin-bottom:28px;">Step-by-step delivery path</h2>
        <div class="process-rail">
          ${svc.workflow
            .map(
              (w, i) => `
              <div class="proc-step-btn" style="cursor:default;">
                <span class="mono">0${i + 1}</span>
                <strong>${w.step}</strong>
                <small>${w.desc}</small>
              </div>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section-white">
      <div class="wrap faq-layout">
        <div>
          <span class="kicker">Service FAQs</span>
          <h2 class="sec-title" style="font-size:2rem;">Common questions about ${svc.id}</h2>
          <p style="color:var(--muted);margin-top:12px;font-size:0.94rem;">Have a specific workflow edge case? Ask our assistant or book a short discovery walkthrough.</p>
          <a href="index.html?service=${encodeURIComponent(svc.slug)}#demo" class="btn btn-primary btn-sm" style="margin-top:18px;">Request a Demo &rarr;</a>
        </div>
        <div class="faq-list" id="svcFaqList">
          ${svc.faqs
            .map(
              (f, i) => `
              <div class="faq-item ${i === 0 ? "open" : ""}">
                <button type="button" class="faq-q" aria-expanded="${i === 0}">
                  <span>${f.q}</span><span class="faq-icon">+</span>
                </button>
                <div class="faq-a">${f.a}</div>
              </div>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section-dark">
      <div class="wrap">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:20px;margin-bottom:28px;">
          <div>
            <span class="kicker light">Keep Exploring</span>
            <h2 class="sec-title" style="font-size:2rem;">Related TechOrbit capabilities</h2>
          </div>
          <a href="index.html#services" class="btn btn-ghost-dark btn-sm">View All 8 Services</a>
        </div>
        <div class="trust-grid">
          ${others
            .map(
              (o) => `
              <a href="service.html?s=${encodeURIComponent(o.slug)}" class="trust-card" style="background:var(--bg-dark-card);border-color:var(--line-dark);color:#fff;">
                <span class="mono" style="font-size:0.72rem;color:#93c5fd;">${o.index} &middot; ${o.categoryLabel}</span>
                <h3 style="color:#fff;">${o.shortTitle}</h3>
                <p style="color:#a9b8ce;">${o.tagline}</p>
                <span style="color:#93c5fd;font-size:0.86rem;font-weight:600;">Explore &rarr;</span>
              </a>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;

  document.getElementById("askThisSvcBtn").addEventListener("click", () => {
    window.TechOrbitAssistant?.open(`Can you walk me through how TechOrbit delivers ${svc.id} and what I should prepare?`);
  });

  document.getElementById("svcFaqList").addEventListener("click", (e) => {
    const b = e.target.closest(".faq-q");
    if (!b) return;
    const item = b.closest(".faq-item");
    const open = !item.classList.contains("open");
    item.classList.toggle("open", open);
    b.setAttribute("aria-expanded", String(open));
  });
})();
