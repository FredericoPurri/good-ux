/* ============================================================
   W3-05 · Background Patterns
   ID: W3-05 (background-patterns) | Segmento: Website (Elementos Visuais Complementares)
   Arquivos: website/scripts/W3-05-background-patterns.js · website/styles/W3-05-background-patterns.css
   HTML: website/visuais.html#background-patterns ([data-pattern="background-patterns"])
   ------------------------------------------------------------
   O que faz:      Padrões geométricos CSS puros (grade, pontos, diagonais), formas
     decorativas/blobs SVG inline e gradientes mesh com controle deslizante de intensidade.
   Comportamento:  - Clique em `[data-bp-geo]` atualiza `aria-pressed` e `data-geo` no palco
     geométrico. - Evento `input` em `[data-bp-range]` atualiza a custom property
     `--bp-intensity` (de `0.15` a `1.00`), o indicador `[data-bp-range-val]` e o status
     `[data-bp-status]`.
   Acessibilidade: - Controles fazem wrap limpo em `<= 720px`, padding do palco reduz para
     `16px 14px` e o palco tem `overflow: hidden` para impedir vazamento de blobs.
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
  /* --- W3-05 · Background Patterns --- */
  function initBackgroundPatterns() {
    var sec = document.querySelector('[data-pattern="background-patterns"]');
    if (!sec) return;

    var range = sec.querySelector("[data-bp-range]");
    var valEl = sec.querySelector("[data-bp-range-val]");
    var surfaces = Array.prototype.slice.call(sec.querySelectorAll("[data-bp-surface]"));
    var geoCanvas = sec.querySelector("[data-bp-canvas]");
    var geoBtns = Array.prototype.slice.call(sec.querySelectorAll("[data-bp-geo]"));

    function applyAlpha() {
      if (!range) return;
      var v = parseInt(range.value, 10) || 65;
      if (valEl) valEl.textContent = v + "%";
      surfaces.forEach(function (s) {
        s.style.setProperty("--bp-alpha", (v / 100).toFixed(2));
      });
    }

    if (range) {
      range.addEventListener("input", applyAlpha);
      applyAlpha();
    }

    geoBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-bp-geo");
        geoBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        if (geoCanvas) {
          geoCanvas.classList.remove("bp-canvas--grid", "bp-canvas--dots", "bp-canvas--diag");
          geoCanvas.classList.add("bp-canvas--" + mode);
        }
      });
    });
  }

  initLocalVariantTabs(document.querySelector('[data-pattern="background-patterns"]'));
  initBackgroundPatterns();
})();

/* --- Botão Copiar ID e título (background-patterns) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="background-patterns"]');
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
