/* ============================================================
   W3-01 · CTA Section
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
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
