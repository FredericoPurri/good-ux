/* ============================================================
   ATELIER · WEBSITE · W3 — Elementos Visuais Complementares
   4 IIFEs independentes (background-patterns, image-masks,
   scroll-parallax, floating-animated-bg). 100% file:// offline.
   ============================================================ */

/* 05. Background Patterns */
(function () {
  "use strict";
  const root = document.querySelector('[data-pattern="background-patterns"]');
  if (!root) return;

  const geoStage = root.querySelector("[data-bp-geo-stage]");
  const geoButtons = root.querySelectorAll("[data-bp-geo]");
  const range = root.querySelector("[data-bp-range]");
  const rangeVal = root.querySelector("[data-bp-range-val]");
  const status = root.querySelector("[data-bp-status]");

  geoButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const mode = btn.getAttribute("data-bp-geo") || "grid";
      geoButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      if (geoStage) geoStage.setAttribute("data-geo", mode);
      if (status) status.textContent = "Padrão geométrico ativo: " + btn.textContent.trim() + ".";
    });
  });

  if (range) {
    const syncIntensity = function () {
      const pct = Number(range.value) || 0;
      root.style.setProperty("--bp-intensity", (pct / 100).toFixed(2));
      if (rangeVal) rangeVal.textContent = pct + "%";
      if (status) status.textContent = "Intensidade visual ajustada para " + pct + "%.";
    };
    range.addEventListener("input", syncIntensity);
    syncIntensity();
  }
})();

/* 06. Image Masks & Section Transitions */
(function () {
  "use strict";
  const root = document.querySelector('[data-pattern="image-masks"]');
  if (!root) return;

  const art = root.querySelector("[data-im-art]");
  const maskBtns = root.querySelectorAll("[data-im-mask]");
  const status = root.querySelector("[data-im-status]");

  maskBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const shape = btn.getAttribute("data-im-mask") || "arch";
      maskBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      if (art) art.setAttribute("data-mask", shape);
      if (status) status.textContent = "Máscara aplicada: " + btn.textContent.trim() + ".";
    });
  });

  const transBtns = root.querySelectorAll("[data-im-trans]");
  const transPanels = root.querySelectorAll("[data-im-trans-panel]");
  transBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const kind = btn.getAttribute("data-im-trans") || "wave";
      transBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      transPanels.forEach(function (p) {
        p.hidden = p.getAttribute("data-im-trans-panel") !== kind;
      });
      if (status) status.textContent = "Transição de seção ativa: " + btn.textContent.trim() + ".";
    });
  });
})();

/* 07. Scroll Reveals & Parallax */
(function () {
  "use strict";
  const root = document.querySelector('[data-pattern="scroll-parallax"]');
  if (!root) return;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scroller = root.querySelector("[data-sp-scroller]");
  const cards = root.querySelectorAll("[data-sp-card]");
  const bar = root.querySelector("[data-sp-bar]");
  const resetBtn = root.querySelector("[data-sp-reset]");
  const status = root.querySelector("[data-sp-status]");

  function updateProgress() {
    if (!scroller || !bar) return;
    const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
    const pct = Math.min(100, Math.max(0, Math.round((scroller.scrollTop / max) * 100)));
    bar.style.width = pct + "%";
  }

  let io = null;
  function bindObserver() {
    if (reduced || typeof IntersectionObserver !== "function" || !scroller) {
      cards.forEach(function (c) { c.classList.add("is-visible"); });
      return;
    }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { root: scroller, threshold: 0.2 });
    cards.forEach(function (c) { io.observe(c); });
  }

  if (scroller) {
    scroller.addEventListener("scroll", updateProgress, { passive: true });
    bindObserver();
    updateProgress();
  }

  const pxScroller = root.querySelector("[data-sp-px-scroller]");
  const pxBack = root.querySelector("[data-sp-px-back]");
  const pxMid = root.querySelector("[data-sp-px-mid]");

  function updateParallax() {
    if (!pxScroller || reduced) return;
    const y = pxScroller.scrollTop;
    if (pxBack) pxBack.style.transform = "translate3d(0," + (y * 0.28).toFixed(1) + "px,0)";
    if (pxMid) pxMid.style.transform = "translate3d(0," + (y * -0.18).toFixed(1) + "px,0)";
  }

  if (pxScroller) {
    pxScroller.addEventListener("scroll", updateParallax, { passive: true });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (scroller) scroller.scrollTop = 0;
      if (pxScroller) pxScroller.scrollTop = 0;
      if (pxBack) pxBack.style.transform = "";
      if (pxMid) pxMid.style.transform = "";
      if (!reduced) {
        cards.forEach(function (c) { c.classList.remove("is-visible"); });
        bindObserver();
      }
      updateProgress();
      if (status) {
        status.textContent = reduced
          ? "Palco reposicionado no topo (animações desligadas por prefers-reduced-motion)."
          : "Palco reiniciado no topo: role novamente para rever a revelação em stagger.";
      }
    });
  }
})();

/* 08. Floating & Animated BG */
(function () {
  "use strict";
  const root = document.querySelector('[data-pattern="floating-animated-bg"]');
  if (!root) return;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toggleBtn = root.querySelector("[data-fa-toggle]");
  const status = root.querySelector("[data-fa-status]");
  const canvas = root.querySelector("[data-fa-canvas]");
  const ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;

  let paused = Boolean(reduced);
  let rafId = 0;
  let t = 0;

  function drawFrame() {
    if (!canvas || !ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#1b1714";
    ctx.fillRect(0, 0, w, h);

    const blobs = [
      { x: w * (0.28 + 0.12 * Math.sin(t * 0.7)), y: h * (0.35 + 0.12 * Math.cos(t * 0.6)), r: w * 0.34, c: "rgba(199,74,48,0.42)" },
      { x: w * (0.72 + 0.1 * Math.cos(t * 0.5)), y: h * (0.58 + 0.12 * Math.sin(t * 0.8)), r: w * 0.32, c: "rgba(58,107,92,0.38)" },
      { x: w * (0.5 + 0.14 * Math.sin(t * 0.4 + 1.5)), y: h * (0.25 + 0.1 * Math.cos(t * 0.5)), r: w * 0.28, c: "rgba(212,137,28,0.30)" }
    ];

    blobs.forEach(function (b) {
      const g = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.r);
      g.addColorStop(0, b.c);
      g.addColorStop(1, "rgba(27,23,20,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
  }

  function loop() {
    if (paused) return;
    t += 0.015;
    drawFrame();
    rafId = window.requestAnimationFrame(loop);
  }

  function syncUi() {
    root.classList.toggle("is-paused", paused);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      toggleBtn.textContent = paused ? "Reproduzir animação" : "Pausar animação";
    }
    if (status) {
      status.textContent = paused
        ? "Animação pausada (quadro estático preservado para conforto visual)."
        : "Animação em execução suave (use o botão para pausar a qualquer momento).";
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      paused = !paused;
      syncUi();
      if (paused) {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = 0;
        drawFrame();
      } else {
        loop();
      }
    });
  }

  drawFrame();
  syncUi();
  if (!paused) loop();
})();
