/* ============================================================
   W2-10 · Pricing & Comparison Sections
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   ID: W2-10 (pricing-comparison) | Segmento: Website (Apresentação de Conteúdo)
   Arquivos: website/scripts/W2-10-pricing-comparison.js · website/styles/W2-10-pricing-comparison.css
   HTML: website/conteudo.html#pricing-comparison ([data-pattern="pricing-comparison"])
   ------------------------------------------------------------
   O que faz:      Tabela de planos com alternador Mensal/Anual ao vivo, selo Recomendado e
     tabela comparativa responsiva sem overflow mobile.
   Comportamento:  - Funcionamento: Alternar `[data-pc-billing]` atualiza o texto de todos
     os `[data-pc-price]` com base em `data-monthly`/`data-annual`, troca a nota
     `[data-pc-note]` e anuncia os novos valores em `[data-pc-status]`. - Estados: Ciclo
     `monthly` vs `annual` (`.is-active`, `aria-pressed="true"`); cartão recomendado
     (`.pc-plan--featured`). - E…
   Acessibilidade: - Contrato ARIA e teclado: `role="group"` no seletor de ciclo,
     `aria-pressed`, tabela com `<caption>`, `<th scope="col">`, `<th scope="row">`, wrapper
     rolável focável (`tabindex="0" role="region"`) e `[data-pc-status]`.
   ============================================================ */
/* --- 10. Pricing & Comparison Sections (Pílula + Flip + Hover Coluna) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="pricing-comparison"]');
  if (!root) return;

  var cycleBtns = Array.prototype.slice.call(root.querySelectorAll("[data-pc-billing]"));
  var pill = root.querySelector("[data-pc-pill]");
  var saveBadge = root.querySelector("[data-pc-save]");
  var prices = Array.prototype.slice.call(root.querySelectorAll("[data-pc-price]"));
  var noteEl = root.querySelector("[data-pc-note]");
  var statusEl = root.querySelector("[data-pc-status]");
  var chooseBtns = Array.prototype.slice.call(root.querySelectorAll("[data-pc-choose]"));
  var table = root.querySelector(".pc-table");
  if (cycleBtns.length === 0) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var currentCycle = "monthly";

  function positionPill() {
    if (!pill) return;
    var activeBtn = cycleBtns.find(function (b) { return b.getAttribute("data-pc-billing") === currentCycle; });
    if (!activeBtn) return;
    pill.style.width = activeBtn.offsetWidth + "px";
    pill.style.transform = "translate3d(" + (activeBtn.offsetLeft - 4) + "px, 0, 0)";
  }

  function applyBilling(cycle, animate) {
    currentCycle = cycle === "annual" ? "annual" : "monthly";
    cycleBtns.forEach(function (b) {
      var on = b.getAttribute("data-pc-billing") === currentCycle;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    positionPill();

    if (saveBadge && currentCycle === "annual" && animate && !reducedMotion) {
      saveBadge.classList.remove("is-bouncing");
      void saveBadge.offsetWidth;
      saveBadge.classList.add("is-bouncing");
    }

    var summary = [];
    prices.forEach(function (el) {
      var val = el.getAttribute(currentCycle === "annual" ? "data-annual" : "data-monthly") || "";
      summary.push(val);
      if (animate && !reducedMotion) {
        el.classList.add("is-flipping");
        window.setTimeout(function () {
          el.textContent = val;
          el.classList.remove("is-flipping");
        }, 120);
      } else {
        el.textContent = val;
      }
    });

    if (noteEl) {
      noteEl.textContent = currentCycle === "annual"
        ? "Cobrança anual com 20% de economia"
        : "Cobrança mensal sem fidelidade";
    }
    if (statusEl) {
      statusEl.textContent = "Ciclo " + (currentCycle === "annual" ? "Anual" : "Mensal") + " selecionado · Valores: " + summary.join(", ") + ".";
    }
  }

  cycleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyBilling(btn.getAttribute("data-pc-billing"), true);
    });
  });

  chooseBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var plan = btn.getAttribute("data-pc-choose") || "Plano";
      if (statusEl) {
        statusEl.textContent = "Plano " + plan + " (" + (currentCycle === "annual" ? "Anual" : "Mensal") + ") selecionado para demonstração.";
      }
    });
  });

  /* Destaque de coluna na tabela comparativa ao passar o mouse */
  if (table) {
    var clearCol = function () {
      table.querySelectorAll(".is-col-hover").forEach(function (c) { c.classList.remove("is-col-hover"); });
    };
    table.addEventListener("mouseover", function (e) {
      var cell = e.target.closest("th, td");
      if (!cell || cell.cellIndex <= 0) { clearCol(); return; }
      clearCol();
      var colIdx = cell.cellIndex;
      table.querySelectorAll("tr").forEach(function (row) {
        if (row.cells[colIdx]) row.cells[colIdx].classList.add("is-col-hover");
      });
    });
    table.addEventListener("mouseleave", clearCol);
  }

  window.addEventListener("resize", positionPill);
  window.requestAnimationFrame(positionPill);
})();
