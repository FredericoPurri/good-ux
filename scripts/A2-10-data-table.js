/* ============================================================
   A2-10 · Data Table, Badges, Status & Empty States
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="data-table"]
   Arquivos: styles/A2-10-data-table.css + scripts/A2-10-data-table.js
   HTML: <section id="data-table"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-10-data-table.css.

   O QUE É E QUANDO USAR
   - Descrição: Tabela funcional com ordenação por coluna (aria-sort), filtro textual e por status, seleção de linhas com checkbox mestre indeterminado, barra de ação em lote, badges semânticos e estado vazio recuperável.
   - Objetivo: Fornecer a espinha dorsal de listagens operacionais com busca, ordenação acessível, seleção em lote e recuperação imediata de filtro vazio.
   - Casos de utilização:
     - Filas de ordens de serviço, pedidos, usuários e faturamento.
     - Quando não usar: Deixar a tabela em branco sem explicação quando o filtro zera os resultados ou vazar rolagem horizontal para a página inteira.

   TOKENS E ESTILO
   - Tokens locais com fallback: --dt-surface, --dt-surface-2, --dt-ink, --dt-muted, --dt-line, --dt-accent, --dt-ok-bg, --dt-ok-fg, --dt-warn-bg, --dt-warn-fg, --dt-err-bg, --dt-err-fg
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="data-table"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="data-table"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Ordenação: aria-sort="ascending" ou "descending" na coluna ativa e "none" nas demais.
   - Seleção: checkbox mestre checked/indeterminate e barra [data-dt-bulk] visível quando contagem > 0.
   - Empty state: [data-dt-empty] visível quando 0 linhas passam no filtro.

   COMPORTAMENTO E EVENTOS
   - click em [data-dt-sort] alterna direção ou troca coluna ordenada.
   - input em [data-dt-search] e change em [data-dt-status] filtram e re-renderizam.
   - change em [data-dt-all] ou checkboxes de linha sincronizam seleção e barra em lote.
   - click em [data-dt-reset] limpa busca e status restaurando todas as linhas.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Re-renderização instantânea sem animações que atrasem digitação na busca.
   - Movimento reduzido: Sem animações dependentes de movimento.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: aria-sort dinâmico nos <th>, aria-label em todos os checkboxes e filtros, badges com texto + cor + ponto indicador e anúncio de contagem em [data-dt-cue].
   - Responsividade (mobile <= 720px): .dt-scroller encapsula overflow-x: auto da tabela (min-width: 520px) dentro da largura da tela, garantindo 0px de overflow na página.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Filtrar para um termo inexistente mostra [data-dt-empty] com botão «Limpar filtros»; desmarcar uma linha estando todas marcadas coloca o checkbox mestre em indeterminate.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="data-table"]');
  if (!root) return;

  var ROWS = [
    { id: "PED-401", cliente: "Ótica Horizonte", valor: 1420, status: "ativo", statusLabel: "Ativo" },
    { id: "PED-402", cliente: "Clínica Ver Mais", valor: 890, status: "pendente", statusLabel: "Pendente" },
    { id: "PED-403", cliente: "Centro Óptico Sul", valor: 2340, status: "ativo", statusLabel: "Ativo" },
    { id: "PED-404", cliente: "Atelier Visão", valor: 615, status: "bloqueado", statusLabel: "Bloqueado" },
    { id: "PED-405", cliente: "Rede Luz Clara", valor: 1780, status: "pendente", statusLabel: "Pendente" }
  ];

  var tbody = root.querySelector("[data-dt-body]");
  var emptyEl = root.querySelector("[data-dt-empty]");
  var searchIn = root.querySelector("[data-dt-search]");
  var statusSel = root.querySelector("[data-dt-status]");
  var masterCb = root.querySelector("[data-dt-all]");
  var bulkBar = root.querySelector("[data-dt-bulk]");
  var bulkText = root.querySelector("[data-dt-bulk-text]");
  var bulkClear = root.querySelector("[data-dt-bulk-clear]");
  var bulkExport = root.querySelector("[data-dt-bulk-export]");
  var resetBtn = root.querySelector("[data-dt-reset]");
  var sortBtns = Array.prototype.slice.call(root.querySelectorAll("[data-dt-sort]"));
  var cue = root.querySelector("[data-dt-cue]");

  var sortKey = "id";
  var sortDir = "ascending";
  var selected = Object.create(null);

  function formatMoney(n) {
    return "R$ " + Number(n).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function getFiltered() {
    var q = searchIn ? searchIn.value.trim().toLowerCase() : "";
    var st = statusSel ? statusSel.value : "all";
    var list = ROWS.filter(function (r) {
      var matchQ = !q || r.id.toLowerCase().indexOf(q) !== -1 || r.cliente.toLowerCase().indexOf(q) !== -1;
      var matchSt = st === "all" || r.status === st;
      return matchQ && matchSt;
    });
    list.sort(function (a, b) {
      var av = a[sortKey];
      var bv = b[sortKey];
      var cmp = typeof av === "number" ? av - bv : String(av).localeCompare(String(bv), "pt-BR");
      return sortDir === "ascending" ? cmp : -cmp;
    });
    return list;
  }

  function render() {
    var rows = getFiltered();
    if (!tbody) return;
    tbody.innerHTML = "";

    if (emptyEl) emptyEl.hidden = rows.length > 0;

    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      var isSel = !!selected[r.id];
      if (isSel) tr.className = "is-selected";

      var tdCb = document.createElement("td");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = isSel;
      cb.setAttribute("aria-label", "Selecionar " + r.id);
      cb.addEventListener("change", function () {
        if (cb.checked) selected[r.id] = true;
        else delete selected[r.id];
        render();
      });
      tdCb.appendChild(cb);

      var tdId = document.createElement("td");
      tdId.textContent = r.id;

      var tdCli = document.createElement("td");
      tdCli.textContent = r.cliente;

      var tdVal = document.createElement("td");
      tdVal.textContent = formatMoney(r.valor);

      var tdSt = document.createElement("td");
      var badge = document.createElement("span");
      badge.className = "dt-badge dt-badge--" + r.status;
      badge.textContent = r.statusLabel;
      tdSt.appendChild(badge);

      tr.appendChild(tdCb);
      tr.appendChild(tdId);
      tr.appendChild(tdCli);
      tr.appendChild(tdVal);
      tr.appendChild(tdSt);
      tbody.appendChild(tr);
    });

    sortBtns.forEach(function (btn) {
      var th = btn.closest("th");
      if (!th) return;
      var k = btn.getAttribute("data-dt-sort");
      th.setAttribute("aria-sort", k === sortKey ? sortDir : "none");
    });

    var visSelected = rows.filter(function (r) { return !!selected[r.id]; }).length;
    if (masterCb) {
      masterCb.checked = rows.length > 0 && visSelected === rows.length;
      masterCb.indeterminate = visSelected > 0 && visSelected < rows.length;
    }

    var totalSel = Object.keys(selected).length;
    if (bulkBar) bulkBar.hidden = totalSel === 0;
    if (bulkText) bulkText.textContent = totalSel + (totalSel === 1 ? " linha selecionada" : " linhas selecionadas");
    if (cue) cue.textContent = rows.length + " registros exibidos" + (totalSel ? " · " + totalSel + " selecionados." : ".");
  }

  sortBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-dt-sort");
      if (sortKey === key) {
        sortDir = sortDir === "ascending" ? "descending" : "ascending";
      } else {
        sortKey = key;
        sortDir = "ascending";
      }
      render();
    });
  });

  if (searchIn) searchIn.addEventListener("input", render);
  if (statusSel) statusSel.addEventListener("change", render);

  if (masterCb) {
    masterCb.addEventListener("change", function () {
      var rows = getFiltered();
      rows.forEach(function (r) {
        if (masterCb.checked) selected[r.id] = true;
        else delete selected[r.id];
      });
      render();
    });
  }

  if (bulkClear) {
    bulkClear.addEventListener("click", function () {
      selected = Object.create(null);
      render();
    });
  }

  if (bulkExport) {
    bulkExport.addEventListener("click", function () {
      var ids = Object.keys(selected);
      if (cue) cue.textContent = "Lote preparado para exportação: " + ids.join(", ") + ".";
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (searchIn) searchIn.value = "";
      if (statusSel) statusSel.value = "all";
      render();
    });
  }

  render();
})();
