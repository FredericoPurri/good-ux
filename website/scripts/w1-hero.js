/* ============================================================
   ATELIER · WEBSITE · W1 — Hero (3 componentes independentes)
   Cada IIFE respeita estritamente sua cerca [data-pattern="<id>"].
   ============================================================ */

/* --- 06. Hero Editorial --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="hero-editorial"]');
  if (!root) return;

  var status = root.querySelector("[data-he-status]");
  var scrollBtn = root.querySelector("[data-he-scroll-to-fold]");
  var fold = root.querySelector("[data-he-fold]");
  var wrap = root.querySelector("[data-he-full-wrap]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (scrollBtn && fold && wrap) {
    scrollBtn.addEventListener("click", function () {
      wrap.scrollTo({
        top: fold.offsetTop,
        behavior: reduce.matches ? "auto" : "smooth"
      });
      if (status) status.textContent = "Rolado até a primeira dobra abaixo do hero fullscreen.";
    });
  }

  Array.prototype.slice.call(root.querySelectorAll(".he-box a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "Ação de hero acionada: " + (a.textContent || "").trim() + ".";
    });
  });
})();

/* --- 07. Hero Split & Product Showcase --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="hero-split"]');
  if (!root) return;

  var status = root.querySelector("[data-hs-status]");
  var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-hs-view]"));
  var metricTitle = root.querySelector("[data-hs-metric-title]");
  var metricVal = root.querySelector("[data-hs-metric-val]");
  var metricDesc = root.querySelector("[data-hs-metric-desc]");

  var views = {
    resumo: {
      title: "Visão executiva",
      val: "99,4% entregues no prazo",
      desc: "Linha do tempo consolidada por etapa sem sair da tela inicial."
    },
    fluxo: {
      title: "Fluxo de aprovação",
      val: "3 etapas · 0 gargalos",
      desc: "Cada card mostra responsável, contrato técnico e status em tempo real."
    },
    offline: {
      title: "Modo 100% file://",
      val: "0 KB de bundler",
      desc: "HTML, CSS e JS independentes abrindo direto do disco sem servidor."
    }
  };

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-hs-view");
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      if (views[key]) {
        if (metricTitle) metricTitle.textContent = views[key].title;
        if (metricVal) metricVal.textContent = views[key].val;
        if (metricDesc) metricDesc.textContent = views[key].desc;
        if (status) status.textContent = "Vista do produto alterada para: " + views[key].title + ".";
      }
    });
  });

  Array.prototype.slice.call(root.querySelectorAll(".hs-grid a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA do hero acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();

/* --- 08. Hero Motion (Canvas ambiente + Entrada coreografada) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="hero-motion"]');
  if (!root) return;

  var canvas = root.querySelector("[data-hm-canvas]");
  var toggleBtn = root.querySelector("[data-hm-toggle]");
  var status = root.querySelector("[data-hm-status]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var paused = reduce.matches;
  var rafId = null;
  var phase = 0;

  function drawFrame() {
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    var grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#161a20");
    grad.addColorStop(0.55, "#2b1d19");
    grad.addColorStop(1, "#14161a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    var orbs = [
      { x: w * (0.28 + Math.sin(phase * 0.7) * 0.12), y: h * (0.35 + Math.cos(phase * 0.5) * 0.14), r: w * 0.34, c: "rgba(224,106,79,0.42)" },
      { x: w * (0.74 + Math.cos(phase * 0.6) * 0.11), y: h * (0.62 + Math.sin(phase * 0.8) * 0.12), r: w * 0.38, c: "rgba(56,134,151,0.36)" }
    ];
    orbs.forEach(function (o) {
      var rg = ctx.createRadialGradient(o.x, o.y, 10, o.x, o.y, o.r);
      rg.addColorStop(0, o.c);
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function tick() {
    if (paused) return;
    phase += 0.014;
    drawFrame();
    rafId = requestAnimationFrame(tick);
  }

  function syncToggle() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    toggleBtn.textContent = paused ? "Reproduzir fundo" : "Pausar fundo";
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      paused = !paused;
      syncToggle();
      if (paused) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        if (status) status.textContent = "Fundo animado pausado.";
      } else {
        tick();
        if (status) status.textContent = "Fundo animado em reprodução.";
      }
    });
  }

  drawFrame();
  syncToggle();
  if (!paused) tick();

  /* Entrada coreografada */
  var choreo = root.querySelector("[data-hm-choreo]");
  var replayBtn = root.querySelector("[data-hm-replay]");
  function runChoreo() {
    if (!choreo) return;
    choreo.classList.remove("is-entered");
    if (reduce.matches) {
      choreo.classList.add("is-entered");
      return;
    }
    void choreo.offsetWidth;
    requestAnimationFrame(function () {
      choreo.classList.add("is-entered");
    });
  }
  if (replayBtn) {
    replayBtn.addEventListener("click", function () {
      runChoreo();
      if (status) status.textContent = reduce.matches ? "Entrada exibida instantaneamente (reduced motion)." : "Entrada coreografada reproduzida.";
    });
  }
  runChoreo();

  Array.prototype.slice.call(root.querySelectorAll(".hm-frame a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();
