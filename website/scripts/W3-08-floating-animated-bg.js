/* ============================================================
   W3-08 · Floating & Animated BG
   ID: W3-08 (floating-animated-bg) | Segmento: Website (Elementos Visuais Complementares)
   Arquivos: website/scripts/W3-08-floating-animated-bg.js · website/styles/W3-08-floating-animated-bg.css
   HTML: website/visuais.html#floating-animated-bg ([data-pattern="floating-animated-bg"])
   ------------------------------------------------------------
   O que faz:      Elementos flutuantes sutis e fundo animado em canvas/CSS offline (aurora
     suave) com controle Pausar/Reproduzir obrigatório e respeito a prefers-reduced-motion.
   Comportamento:  - Inicia reproduzindo quando movimento não está reduzido; inicia pausado
     (`paused = true`) quando `prefers-reduced-motion: reduce`. - Clique em
     `[data-fa-toggle]` alterna `paused`, atualiza `.is-paused` na raiz (que pausa
     `keyframes faFloat` via `animation-play-state: paused`), chama `cancelAnimationFrame`
     ou retoma `requestAnimationFram…
   Acessibilidade: - Palcos têm `overflow: hidden` e `min-height: 210px`; canvas preenche
     `100%` do contêiner sem causar overflow horizontal em `390px`.
   ============================================================ */
(function () {
  "use strict";
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function initLocalVariantTabs(sec) {
    if (!sec) return;
    sec.querySelectorAll("[data-variant-tabs]").forEach(function (group) {
      if (group.dataset.variantTabsBound) return;
      group.dataset.variantTabsBound = "1";
      var tabs = Array.prototype.slice.call(group.querySelectorAll("[data-variant-target]"));
      var stage = group.closest(".pattern__stage") || sec;
      function activate(tab, moveFocus) {
        var target = tab.getAttribute("data-variant-target");
        tabs.forEach(function (t) {
          var isOn = t === tab;
          t.setAttribute("aria-selected", isOn ? "true" : "false");
          t.tabIndex = isOn ? 0 : -1;
        });
        stage.querySelectorAll("[data-variant-panel]").forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-variant-panel") !== target;
        });
        if (moveFocus) tab.focus();
      }
      tabs.forEach(function (tab, idx) {
        tab.addEventListener("click", function () { activate(tab, false); });
        tab.addEventListener("keydown", function (e) {
          var next = idx;
          if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
          else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
          else if (e.key === "Home") next = 0;
          else if (e.key === "End") next = tabs.length - 1;
          else return;
          e.preventDefault();
          activate(tabs[next], true);
        });
      });
    });
  }
  /* --- W3-08 · Aurora Canvas 60fps & Floating Glass --- */
  function initFloatingAurora() {
    var sec = document.querySelector('[data-pattern="floating-animated-bg"]');
    if (!sec) return;

    var canvas = sec.querySelector("[data-fa-canvas]");
    var toggleBtn = sec.querySelector("[data-fa-toggle]");
    var toggleLbl = sec.querySelector("[data-fa-toggle-label]");
    var floatStage = sec.querySelector("[data-fa-float-stage]");
    var paused = reducedMotion;
    var t = 1.4;
    var rafId = null;

    function syncToggleUi() {
      sec.classList.toggle("is-paused", paused);
      if (toggleBtn) toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      if (toggleLbl) toggleLbl.textContent = paused ? "Reproduzir animação" : "Pausar animação";
    }

    function drawFrame(timeVal) {
      if (!canvas) return;
      var rect = canvas.getBoundingClientRect();
      var w = Math.max(300, Math.floor(rect.width));
      var h = Math.max(240, Math.floor(rect.height));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      var ctx = canvas.getContext("2d");
      if (!ctx) return;

      var isDark = document.documentElement.classList.contains("is-dark");
      var bg = ctx.createLinearGradient(0, 0, w, h);
      if (isDark) {
        bg.addColorStop(0, "#14110f");
        bg.addColorStop(1, "#1e1714");
      } else {
        bg.addColorStop(0, "#241e1b");
        bg.addColorStop(1, "#182825");
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      var blobs = [
        { x: 0.25 + 0.16 * Math.sin(timeVal * 0.7), y: 0.35 + 0.18 * Math.cos(timeVal * 0.6), r: 0.55, c: "rgba(194, 75, 50, 0.58)" },
        { x: 0.72 + 0.15 * Math.cos(timeVal * 0.55), y: 0.42 + 0.16 * Math.sin(timeVal * 0.8), r: 0.58, c: "rgba(36, 110, 96, 0.52)" },
        { x: 0.5 + 0.18 * Math.sin(timeVal * 0.45 + 1.5), y: 0.78 + 0.12 * Math.cos(timeVal * 0.5), r: 0.52, c: "rgba(224, 158, 86, 0.42)" }
      ];

      ctx.globalCompositeOperation = "screen";
      blobs.forEach(function (b) {
        var cx = b.x * w;
        var cy = b.y * h;
        var rad = Math.max(w, h) * b.r;
        var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, b.c);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalCompositeOperation = "source-over";
    }

    function loop() {
      if (paused) {
        rafId = null;
        return;
      }
      t += 0.014;
      drawFrame(t);
      rafId = requestAnimationFrame(loop);
    }

    drawFrame(t);
    syncToggleUi();
    if (!paused) loop();

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        paused = !paused;
        syncToggleUi();
        if (!paused && !rafId) loop();
      });
    }

    if (floatStage && !reducedMotion) {
      floatStage.addEventListener("pointermove", function (e) {
        var r = floatStage.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = ((e.clientX - r.left) / r.width - 0.5) * 2;
        var py = ((e.clientY - r.top) / r.height - 0.5) * 2;
        floatStage.style.setProperty("--px", px.toFixed(2));
        floatStage.style.setProperty("--py", py.toFixed(2));
      });
      floatStage.addEventListener("pointerleave", function () {
        floatStage.style.setProperty("--px", "0");
        floatStage.style.setProperty("--py", "0");
      });
    }
  }

  initLocalVariantTabs(document.querySelector('[data-pattern="floating-animated-bg"]'));
  initFloatingAurora();
})();

/* --- Botão Copiar ID e título (floating-animated-bg) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="floating-animated-bg"]');
  if (!sec) return;
  var btn = sec.querySelector("[data-copy-ref]");
  if (!btn || btn.dataset.copyBound) return;
  btn.dataset.copyBound = "1";
  var label = btn.querySelector("[data-copy-label]");
  var status = sec.querySelector("[data-copy-status]");
  var defaultText = label ? label.textContent : btn.textContent;
  var timer = null;

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function showCopied(text) {
    btn.classList.add("is-copied");
    if (label) label.textContent = "Copiado";
    else btn.textContent = "Copiado";
    if (status) status.textContent = "Copiado: " + text;
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      btn.classList.remove("is-copied");
      if (label) label.textContent = defaultText;
      else btn.textContent = defaultText;
    }, 1800);
  }

  btn.addEventListener("click", function () {
    var text = btn.getAttribute("data-copy-ref") || "";
    if (!text) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        showCopied(text);
      }).catch(function () {
        if (fallbackCopy(text)) showCopied(text);
      });
    } else {
      if (fallbackCopy(text)) showCopied(text);
    }
  });
})();
