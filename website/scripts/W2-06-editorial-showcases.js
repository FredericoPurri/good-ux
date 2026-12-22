/* ============================================================
   W2-06 · Editorial, Product & Service Showcases
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   ID: W2-06 (editorial-showcases) | Segmento: Website (Apresentação de Conteúdo)
   Arquivos: website/scripts/W2-06-editorial-showcases.js · website/styles/W2-06-editorial-showcases.css
   HTML: website/conteudo.html#editorial-showcases ([data-pattern="editorial-showcases"])
   ------------------------------------------------------------
   O que faz:      Layout editorial longo com capitular e pull-quote somado a vitrine
     interativa de produto/serviço com seletor de destaque.
   Comportamento:  - Funcionamento: Clicar em `[data-es-pick]` marca o botão com
     `.is-active` e `aria-pressed="true"`, exibe apenas o painel `[data-es-detail]`
     correspondente (demais recebem `hidden`) e atualiza `[data-es-status]`. - Estados: Item
     selecionado (`.is-active`, `aria-pressed="true"`, painel `hidden = false`) vs inativo
     (`aria-pressed="false"`,…
   Acessibilidade: - Contrato ARIA e teclado: `role="group" aria-label` no seletor,
     `aria-pressed` nos botões, `<dl>` para especificações, `<blockquote>` + `<cite>` na
     pull-quote e região viva `[data-es-status]`.
   ============================================================ */
/* --- 06. Editorial & Product Showcases --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="editorial-showcases"]');
  if (!root) return;

  var picks = Array.prototype.slice.call(root.querySelectorAll("[data-es-pick]"));
  var details = Array.prototype.slice.call(root.querySelectorAll("[data-es-detail]"));
  var statusEl = root.querySelector("[data-es-status]");
  if (picks.length === 0) return;

  picks.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-es-pick");
      picks.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      details.forEach(function (panel) {
        var match = panel.getAttribute("data-es-detail") === id;
        panel.hidden = !match;
        if (match) {
          panel.classList.remove("is-entering");
          void panel.offsetWidth;
          panel.classList.add("is-entering");
        }
      });
      var title = btn.querySelector("strong");
      if (statusEl) {
        statusEl.textContent = "Destaque ativo: " + (title ? title.textContent : id) + ".";
      }
    });
  });
})();
