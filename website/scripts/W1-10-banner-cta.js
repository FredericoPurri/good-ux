/* ============================================================
   W1-10 · CTA, Full-width, Image & Split Banners
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   ID: W1-10 (banner-cta) | Segmento: Website (Banners)
   Arquivos: website/scripts/W1-10-banner-cta.js · website/styles/W1-10-banner-cta.css
   HTML: website/banners.html#banner-cta ([data-pattern="banner-cta"])
   ------------------------------------------------------------
   O que faz:      Banners de chamada intermediária nas variações full-width alto contraste,
     imagem offline com scrim e split 50/50.
   Comportamento:  - Funcionamento: As variações são controladas pelas abas acessíveis da
     casca; a IIFE escopada intercepta cliques de demonstração para dar feedback imediato na
     região viva. - Estados: 3 variações visuais selecionáveis via `[data-variant-tabs]`
     (`hidden`). - Eventos: `click` nos links `.bc-stage a`. - Interações: Alternar abas
     exibe cada a…
   Acessibilidade: - Desktop: Full-width em linha, split em 2 colunas 50/50. - Tablet:
     Mantém 2 colunas no split até `720px`. - Mobile: Em `<= 720px`, `.bc-split` empilha em
     1 coluna (`grid-template-columns: 1fr`) e `.bc-full` faz `flex-wrap: wrap`. -
     Alterações de estrutura: Empilhamento vertical…
   ============================================================ */
/* --- 10. Banner CTA (luz radial acompanhando o ponteiro) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="banner-cta"]');
  if (!root) return;

  var glowBanner = root.querySelector("[data-bc-glow]");
  var status = root.querySelector("[data-bc-status]");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (glowBanner && !reduced) {
    glowBanner.addEventListener("pointermove", function (event) {
      var rect = glowBanner.getBoundingClientRect();
      var mx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      var my = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      glowBanner.style.setProperty("--mx", mx.toFixed(1) + "%");
      glowBanner.style.setProperty("--my", my.toFixed(1) + "%");
    });
  }

  Array.prototype.slice.call(root.querySelectorAll(".bc-stage a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA do banner acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();
