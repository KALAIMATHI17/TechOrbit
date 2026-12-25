/* =====================================================================
   TechOrbit — Shared Header (Mega-Menu + Mobile Drawer) & Footer
   ===================================================================== */
(function () {
  const T = window.TECHORBIT;
  if (!T) return;

  const isHome = /index\.html$|^\/$/.test(window.location.pathname) ||
    window.location.pathname.endsWith("/frontend/") ||
    window.location.pathname === "/";
  const homePrefix = isHome ? "" : "index.html";

  const logoMark = `
    <span class="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"></circle>
        <ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-24 12 12)"></ellipse>
        <circle cx="19.6" cy="8.4" r="1.6" fill="#60a5fa" stroke="none"></circle>
      </svg>
    </span>`;

  const megaItems = T.services
    .map(
      (s) => `
      <a class="mega-item" href="service.html?s=${encodeURIComponent(s.slug)}">
        <span class="mega-idx">${s.index}</span>
        <span>
          <strong>${s.shortTitle}</strong>
          <small>${s.tagline}</small>
        </span>
      </a>`
    )
    .join("");

  const headerHost = document.getElementById("siteHeaderHost");
  if (headerHost) {
    headerHost.innerHTML = `
      <header class="site-header" id="siteHeader">
        <div class="wrap nav-bar">
          <a href="${homePrefix}#top" class="brand" aria-label="TechOrbit home">
            ${logoMark}
            <span>Tech<span class="brand-accent">Orbit</span></span>
          </a>

          <nav class="nav-links" aria-label="Primary navigation">
            <div class="nav-dropdown-wrap">
              <button class="nav-dropdown-trigger" id="svcMenuBtn" type="button" aria-expanded="false" aria-controls="svcMegaMenu">
                Services
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg>
              </button>
              <div class="mega-menu" id="svcMegaMenu" hidden>
                ${megaItems}
              </div>
            </div>
            <a class="nav-link" href="${homePrefix}#industries">Industries</a>
            <a class="nav-link" href="${homePrefix}#demos">Live Demos</a>
            <a class="nav-link" href="${homePrefix}#why">Why TechOrbit</a>
            <a class="nav-link" href="${homePrefix}#process">How We Work</a>
            <a class="nav-link" href="trust.html">Trust Center</a>
          </nav>

          <div class="nav-actions">
            <a href="${homePrefix}#demo" class="btn btn-primary btn-sm">Request a Demo</a>
            <button class="menu-toggle" id="mobileMenuBtn" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobileDrawer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M4 7h16M4 12h16M4 17h16"/>
              </svg>
            </button>
          </div>
        </div>
        <div class="mobile-drawer" id="mobileDrawer">
          <a href="${homePrefix}#services">All 8 Services</a>
          <a href="${homePrefix}#finder">Find the Right Service</a>
          <a href="${homePrefix}#industries">Industries</a>
          <a href="${homePrefix}#demos">Interactive Demos</a>
          <a href="${homePrefix}#why">Why TechOrbit</a>
          <a href="${homePrefix}#process">How We Work</a>
          <a href="trust.html">Trust &amp; Transparency</a>
          <a href="${homePrefix}#faq">FAQ</a>
          <a href="${homePrefix}#demo" class="btn btn-primary">Request a Demo</a>
        </div>
      </header>
    `;

    // Scroll shadow
    const header = document.getElementById("siteHeader");
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }, { passive: true });

    // Services Mega Menu
    const svcBtn = document.getElementById("svcMenuBtn");
    const mega = document.getElementById("svcMegaMenu");
    const closeMega = () => {
      mega.hidden = true;
      svcBtn.setAttribute("aria-expanded", "false");
    };
    svcBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = mega.hidden;
      mega.hidden = !willOpen;
      svcBtn.setAttribute("aria-expanded", String(willOpen));
    });
    document.addEventListener("click", (e) => {
      if (!mega.hidden && !mega.contains(e.target) && e.target !== svcBtn) closeMega();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMega();
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Mobile drawer
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      })
    );
  }

  const footerHost = document.getElementById("siteFooterHost");
  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="wrap">
          <div class="footer-grid">
            <div>
              <a href="${homePrefix}#top" class="brand footer-brand">
                ${logoMark}
                <span>Tech<span style="color:#93c5fd">Orbit</span></span>
              </a>
              <p style="margin-top:14px;max-width:300px;font-size:0.9rem;line-height:1.65;">
                ${T.company.mission}
              </p>
              <p style="margin-top:14px;font-size:0.86rem;color:#dce7f7;">
                <a href="mailto:${T.company.email}">${T.company.email}</a><br>
                ${T.company.location}
              </p>
            </div>
            <div>
              <h4>Services</h4>
              <ul class="footer-links">
                ${T.services.slice(0, 4).map(s => `<li><a href="service.html?s=${encodeURIComponent(s.slug)}">${s.shortTitle}</a></li>`).join("")}
              </ul>
            </div>
            <div>
              <h4>More Offerings</h4>
              <ul class="footer-links">
                ${T.services.slice(4).map(s => `<li><a href="service.html?s=${encodeURIComponent(s.slug)}">${s.shortTitle}</a></li>`).join("")}
              </ul>
            </div>
            <div>
              <h4>Explore</h4>
              <ul class="footer-links">
                <li><a href="${homePrefix}#why">Why TechOrbit</a></li>
                <li><a href="${homePrefix}#process">How We Work</a></li>
                <li><a href="${homePrefix}#demos">Sample Demos</a></li>
                <li><a href="trust.html">Trust Center</a></li>
                <li><a href="${homePrefix}#faq">FAQ</a></li>
                <li><a href="${homePrefix}#demo">Request a Demo</a></li>
                <li><a href="admin.html">Admin Portal</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} TechOrbit &middot; ${T.company.location}</span>
            <span>No fabricated claims, logos, or certifications. Interactive previews labeled as sample scenarios.</span>
          </div>
        </div>
      </footer>
    `;
  }

  // Scroll Reveal & Automatic Staggered Card Entrance Observer
  function tagStaggerIndices(container) {
    Array.from(container.children).forEach((child, idx) => {
      child.style.setProperty("--i", String(idx));
    });
  }

  const staggerSelectors = [
    ".trust-grid",
    ".detail-2col",
    ".process-rail",
    ".diff-list",
    ".arch-strip",
    ".finder-results"
  ];

  // Auto-attach stagger observers (including dynamically rendered grids after DOMContentLoaded)
  const observed = new WeakSet();
  const revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target;
              if (el.classList.contains("reveal")) {
                el.classList.add("in");
              }
              if (el.classList.contains("auto-stagger")) {
                tagStaggerIndices(el);
                el.classList.add("stagger-in");
              }
              revealObserver.unobserve(el);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      )
    : null;

  // Interactive Cursor-Follow Spotlight & Subtle 3D Tilt (desktop pointer + motion allowed)
  const fxCardSelector = [
    ".trust-card",
    ".info-card",
    ".finder-rec",
    ".ind-sol-card",
    ".ba-panel",
    ".arch-node",
    ".svc-mini-box",
    ".proc-meta-box",
    ".finder-opt"
  ].join(",");

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function attachFxCards() {
    document.querySelectorAll(fxCardSelector).forEach((card) => {
      if (!card.classList.contains("fx-card")) {
        card.classList.add("fx-card");
        card.addEventListener("animationend", (ev) => {
          if (ev.target === card) card.classList.add("anim-done");
        });
      }
    });
  }

  if (!prefersReduced && finePointer) {
    let activeCard = null;
    let rafId = 0;

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest?.(".fx-card");
      if (card !== activeCard) {
        if (activeCard) {
          activeCard.classList.remove("fx-tilting");
          activeCard.style.removeProperty("--rx");
          activeCard.style.removeProperty("--ry");
        }
        activeCard = card;
      }
      if (!card) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;
        card.style.setProperty("--mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--my", `${y.toFixed(1)}px`);
        const maxTilt = card.classList.contains("ba-panel") ? 2.4 : 4;
        card.style.setProperty("--rx", `${((0.5 - py) * maxTilt).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((px - 0.5) * maxTilt).toFixed(2)}deg`);
        card.classList.add("fx-tilting");
      });
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      if (activeCard) {
        activeCard.classList.remove("fx-tilting");
        activeCard.style.removeProperty("--rx");
        activeCard.style.removeProperty("--ry");
        activeCard = null;
      }
    });
  }

  function scanAnimatedElements() {
    attachFxCards();

    document.querySelectorAll(".reveal").forEach((el) => {
      if (observed.has(el)) return;
      observed.add(el);
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add("in");
    });

    staggerSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((grid) => {
        if (observed.has(grid) || grid.children.length === 0) return;
        observed.add(grid);
        grid.classList.add("auto-stagger");
        tagStaggerIndices(grid);
        if (revealObserver) revealObserver.observe(grid);
        else grid.classList.add("stagger-in");
      });
    });
  }

  // Expose helper for dynamic tab/filter switches
  window.TechOrbitAnimate = {
    stagger(container, cls = "card-enter") {
      if (!container) return;
      attachFxCards();
      Array.from(container.children).forEach((child, idx) => {
        child.style.setProperty("--i", String(idx));
        child.classList.remove("card-enter", "card-enter-x", "card-enter-xr", "card-flip", "anim-done");
        void child.offsetWidth; // restart animation cleanly
        child.classList.add(cls);
      });
    },
    swap(el) {
      if (!el) return;
      attachFxCards();
      el.classList.remove("panel-enter");
      void el.offsetWidth;
      el.classList.add("panel-enter");
    },
    scan: scanAnimatedElements
  };

  // Automatically re-attach fx-card class whenever dynamic DOM renders new cards
  if ("MutationObserver" in window) {
    let mutTimer;
    const mo = new MutationObserver(() => {
      clearTimeout(mutTimer);
      mutTimer = setTimeout(attachFxCards, 30);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  // Run now and once more after page scripts populate dynamic cards
  scanAnimatedElements();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(scanAnimatedElements, 40));
  } else {
    setTimeout(scanAnimatedElements, 40);
  }

  // Safety net: ensure nothing stays hidden if a user jumps straight via anchor link
  window.addEventListener("hashchange", () => setTimeout(scanAnimatedElements, 120));
  setTimeout(() => {
    document.querySelectorAll(".reveal").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) el.classList.add("in");
    });
    document.querySelectorAll(".auto-stagger").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        tagStaggerIndices(el);
        el.classList.add("stagger-in");
      }
    });
  }, 450);
})();
