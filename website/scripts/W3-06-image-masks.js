/* ============================================================
   W3-06 · Image Masks & Transitions
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   ID: W3-06 (image-masks) | Segmento: Website (Elementos Visuais Complementares)
   Arquivos: website/scripts/W3-06-image-masks.js · website/styles/W3-06-image-masks.css
   HTML: website/visuais.html#image-masks ([data-pattern="image-masks"])
   ------------------------------------------------------------
   O que faz:      Máscaras CSS (clip-path orgânica, diagonal e arco editorial sobre
     ilustração SVG offline) e transições entre seções (onda SVG, corte diagonal, cartão
     sobreposto).
   Comportamento:  - Clique em `[data-im-mask]` atualiza `aria-pressed` e `data-mask` em
     `[data-im-art]`, mudando o `clip-path` CSS. - Clique em `[data-im-trans]` alterna
     `hidden` entre os 3 divisores de seção e anuncia em `[data-im-status]`.
   Acessibilidade: - Em `<= 720px`, `.im-showcase` colapsa de 2 colunas para `1fr` mantendo
     `aspect-ratio: 4 / 3` na ilustração sem distorção ou overflow.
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
  /* --- W3-06 · Image Masks & Transitions --- */
  function initImageMasks() {
    var sec = document.querySelector('[data-pattern="image-masks"]');
    if (!sec) return;

    var frame = sec.querySelector("[data-im-frame]");
    var maskBtns = Array.prototype.slice.call(sec.querySelectorAll("[data-im-mask]"));
    maskBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-im-mask");
        maskBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        if (frame) {
          frame.classList.remove("im-mask--organic", "im-mask--diagonal", "im-mask--arch");
          frame.classList.add("im-mask--" + mode);
        }
      });
    });

    var transStage = sec.querySelector("[data-im-trans-stage]");
    var transBtns = Array.prototype.slice.call(sec.querySelectorAll("[data-im-trans]"));
    transBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-im-trans");
        transBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        if (transStage) {
          transStage.classList.remove("im-trans--wave", "im-trans--slant", "im-trans--overlap");
          transStage.classList.add("im-trans--" + mode);
        }
      });
    });
  }

  initLocalVariantTabs(document.querySelector('[data-pattern="image-masks"]'));
  initImageMasks();
})();
