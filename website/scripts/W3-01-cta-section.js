/* ============================================================
   W3-01 · CTA Section
   ID: W3-01 (cta-section) | Segmento: Website (Conversão e Comunicação)
   Arquivos: website/scripts/W3-01-cta-section.js · website/styles/W3-01-cta-section.css
   HTML: website/conversao.html#cta-section ([data-pattern="cta-section"])
   ------------------------------------------------------------
   O que faz:      Seções de chamada para ação e oferta com 3 variações: centrado de alto
     contraste, cartão promocional e layout dividido com garantias.
   Comportamento:  - A troca de abas é gerida por `00-shell.js` via `aria-selected` e
     `hidden`. - A IIFE `01. CTA Section` escuta `click` em `[data-cta-action]` e anuncia em
     `[data-cta-status]` a ação selecionada sem navegar nem recarregar a página.
   Acessibilidade: - Em `<= 720px`, `.cta-box--promo` e `.cta-box--split` colapsam para
     `1fr`, padding reduz para `20px 16px` e `.cta-btn` assume `width: 100%` com
     `min-height: 42px`, sem overflow horizontal.
   ============================================================ */
(function () {
  "use strict";
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function triggerShake(el) {
    if (!el || reducedMotion) return;
    el.classList.remove("is-shaking");
    void el.offsetWidth;
    el.classList.add("is-shaking");
  }
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(val || "").trim());
  }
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
  function initCtaSection() {
    var sec = document.querySelector('[data-pattern="cta-section"]');
    if (!sec) return;
    var statusEl = sec.querySelector("[data-cta-status]");

    sec.querySelectorAll("[data-cta-glow]").forEach(function (box) {
      box.addEventListener("pointermove", function (e) {
        var r = box.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var mx = ((e.clientX - r.left) / r.width) * 100;
        var my = ((e.clientY - r.top) / r.height) * 100;
        box.style.setProperty("--mx", mx.toFixed(1) + "%");
        box.style.setProperty("--my", my.toFixed(1) + "%");
      });
    });

    sec.querySelectorAll("[data-cta-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (statusEl) {
          statusEl.textContent = "Ação registrada: " + btn.getAttribute("data-cta-action") + ".";
        }
      });
    });
  }

  initLocalVariantTabs(document.querySelector('[data-pattern="cta-section"]'));
  initCtaSection();
})();

/* --- Botão Copiar ID e título (cta-section) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="cta-section"]');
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
