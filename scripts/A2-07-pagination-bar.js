/* ============================================================
   A2-07 · Pagination
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="pagination-bar"]
   Arquivos: styles/A2-07-pagination-bar.css + scripts/A2-07-pagination-bar.js
   HTML: <section id="pagination-bar"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-07-pagination-bar.css.

   O QUE É E QUANDO USAR
   - Descrição: Paginação numerada com reticências inteligentes, botões anterior/próxima, seletor de itens por página (10/25/50) e resumo vivo «Mostrando X–Y de Z».
   - Objetivo: Navegar grandes volumes de registros com salto direto por página e controle explícito de densidade.
   - Casos de utilização:
     - Rodapé de tabelas de dados, resultados de busca e logs auditáveis.
     - Quando não usar: Renderizar dezenas de botões de página simultâneos sem reticências ou esquecer de recalcular a página atual ao aumentar o tamanho da página.

   TOKENS E ESTILO
   - Tokens locais com fallback: --pg-surface, --pg-surface-2, --pg-ink, --pg-muted, --pg-line, --pg-accent
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="pagination-bar"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="pagination-bar"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Página atual marcada com aria-current="page" e destaque --pg-accent.
   - Botão Anterior desabilitado na página 1; Próxima desabilitado na última página.
   - Reticências … inseridas automaticamente quando totalPages > 7.

   COMPORTAMENTO E EVENTOS
   - click nos botões de número, Anterior ou Próxima altera current e re-renderiza.
   - change em [data-pg-size] atualiza pageSize, reseta current = 1 e recalcula faixa e total de páginas.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Sem animações bloqueantes; re-renderização determinística imediata com tabular-nums para evitar jitter de largura.
   - Movimento reduzido: Componente já opera sem movimento contínuo.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: <nav aria-label>, aria-current="page", aria-label="Página N" em cada número, aria-hidden="true" nas reticências e anúncio vivo em [data-pg-cue].
   - Responsividade (mobile <= 720px): .pg-top e .pg-nav usam flex-wrap: wrap; botões mantêm área mínima de 36×36px.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Trocar de 10 para 50 itens por página estando na página 10 reajusta current para não apontar para página inexistente.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="pagination-bar"]');
  if (!root) return;

  var TOTAL_ITEMS = 128;
  var pageSize = 10;
  var current = 1;
  var nav = root.querySelector("[data-pg-nav]");
  var summary = root.querySelector("[data-pg-summary]");
  var sizeSelect = root.querySelector("[data-pg-size]");
  var jumpForm = root.querySelector("[data-pg-jump-form]");
  var jumpInput = root.querySelector("[data-pg-jump-input]");
  var cue = root.querySelector("[data-pg-cue]");

  function buildRange(cur, total) {
    if (total <= 7) {
      var all = [];
      for (var i = 1; i <= total; i++) all.push(i);
      return all;
    }
    var out = [1];
    if (cur > 3) out.push("...");
    var start = Math.max(2, cur - 1);
    var end = Math.min(total - 1, cur + 1);
    for (var j = start; j <= end; j++) out.push(j);
    if (cur < total - 2) out.push("...");
    out.push(total);
    return out;
  }

  function render() {
    var totalPages = Math.max(1, Math.ceil(TOTAL_ITEMS / pageSize));
    if (current > totalPages) current = totalPages;
    if (current < 1) current = 1;
    var first = (current - 1) * pageSize + 1;
    var last = Math.min(TOTAL_ITEMS, current * pageSize);

    if (summary) {
      summary.textContent = "Mostrando " + first + "–" + last + " de " + TOTAL_ITEMS + " registros";
    }
    if (jumpInput) {
      jumpInput.max = String(totalPages);
      jumpInput.value = String(current);
    }
    if (!nav) return;
    nav.innerHTML = "";

    function mkBtn(label, page, disabled, isCurrent, ariaLabel) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pg-btn";
      b.textContent = label;
      if (ariaLabel) b.setAttribute("aria-label", ariaLabel);
      if (disabled) b.disabled = true;
      if (isCurrent) b.setAttribute("aria-current", "page");
      b.addEventListener("click", function () {
        if (page !== current) {
          current = page;
          render();
          if (cue) cue.textContent = "Página " + current + " de " + totalPages + " (" + pageSize + " itens por página).";
        }
      });
      return b;
    }

    nav.appendChild(mkBtn("←", current - 1, current === 1, false, "Página anterior"));
    buildRange(current, totalPages).forEach(function (item) {
      if (item === "...") {
        var gap = document.createElement("span");
        gap.className = "pg-gap";
        gap.textContent = "…";
        gap.setAttribute("aria-hidden", "true");
        nav.appendChild(gap);
      } else {
        nav.appendChild(mkBtn(String(item), item, false, item === current, "Página " + item));
      }
    });
    nav.appendChild(mkBtn("→", current + 1, current === totalPages, false, "Próxima página"));
  }

  if (sizeSelect) {
    sizeSelect.addEventListener("change", function () {
      pageSize = Number(sizeSelect.value) || 10;
      current = 1;
      render();
      var totalPages = Math.ceil(TOTAL_ITEMS / pageSize);
      if (cue) cue.textContent = "Tamanho alterado para " + pageSize + " itens por página (" + totalPages + " páginas).";
    });
  }

  if (jumpForm && jumpInput) {
    jumpForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var totalPages = Math.max(1, Math.ceil(TOTAL_ITEMS / pageSize));
      var target = parseInt(jumpInput.value, 10);
      if (isNaN(target)) target = 1;
      target = Math.max(1, Math.min(totalPages, target));
      current = target;
      render();
      if (cue) cue.textContent = "Salto rápido para a página " + current + " de " + totalPages + ".";
    });
  }

  render();
})();
