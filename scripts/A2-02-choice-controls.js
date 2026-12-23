/* ============================================================
   A2-02 · Checkboxes, Radio Buttons & Range Slider
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="choice-controls"]
   Arquivos: styles/A2-02-choice-controls.css + scripts/A2-02-choice-controls.js
   HTML: <section id="choice-controls"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-02-choice-controls.css.

   O QUE É E QUANDO USAR
   - Descrição: Checkbox pai com estado indeterminado real (selecionar todos), grupo de radio buttons com descrição e range slider duplo mínimo/máximo acessível.
   - Objetivo: Resolver seleção hierárquica, escolha exclusiva descritiva e filtro por faixa numérica sem cruzamento de limites.
   - Casos de utilização:
     - Matriz de permissões com «Selecionar todas» refletindo seleção parcial.
     - Filtros de preço, orçamento ou faixa de medida em painéis de busca.
     - Quando não usar: Usar checkboxes para escolhas mutuamente exclusivas ou permitir que o polegar mínimo ultrapasse o máximo.

   TOKENS E ESTILO
   - Tokens locais com fallback: --cc-surface, --cc-surface-2, --cc-ink, --cc-soft, --cc-muted, --cc-line, --cc-accent, --cc-accent-soft, --cc-min-pct, --cc-max-pct
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="choice-controls"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="choice-controls"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Checkbox pai: desmarcado (checked=false, indeterminate=false, aria-checked="false"), parcial (indeterminate=true, aria-checked="mixed") e total (checked=true, aria-checked="true").
   - Radio selecionado destacado via :has(input:checked).
   - Trilha preenchida atualizada via --cc-min-pct e --cc-max-pct com distância mínima de 50 unidades.

   COMPORTAMENTO E EVENTOS
   - change em [data-cc-all] propaga o booleano para todos [data-cc-child] e sincroniza.
   - change em [data-cc-child] recalcula a contagem e define indeterminate + aria-checked="mixed" quando parcial.
   - input em [data-cc-min] e [data-cc-max] aplica trava min <= max - 50, atualiza CSS vars, aria-valuetext e <output>.
   - change em [data-cc-shape] anuncia a forma. O traço é CSS: contorno (.cc-shape__ring, 560ms) e só então o V (.cc-shape__tick, 300ms, atraso de 560ms). Ao desmarcar, o V sai (220ms) e o contorno apaga depois (480ms, atraso de 240ms).

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Transição suave de 150ms apenas em border-color e background-color dos cartões de radio; trilha do range acompanha imediatamente o ponteiro sem atraso.
   - Movimento reduzido: CSS desliga transições em .cc-radio; o slider já opera sem animação.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: <fieldset>/<legend> para grupos, aria-checked="mixed" no checkbox pai, aria-label e aria-valuetext dinâmicos em ambos os <input type="range"> e role="status" para feedback.
   - Responsividade (mobile <= 720px): Em <= 720px, .cc-grid colapsa de 2 colunas para 1 coluna e os polegares do range têm 20×20px dentro de faixa de 36px de altura.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Tentar arrastar o mínimo acima do máximo (ou vice-versa) trava a 50 unidades de distância sem cruzar nem travar o polegar oposto.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="choice-controls"]');
  if (!root) return;

  var cue = root.querySelector("[data-cc-cue]");
  var parentBox = root.querySelector("[data-cc-all]");
  var childBoxes = Array.prototype.slice.call(root.querySelectorAll("[data-cc-child]"));
  var radios = Array.prototype.slice.call(root.querySelectorAll('input[type="radio"][name="cc-plan"]'));
  var minInput = root.querySelector("[data-cc-min]");
  var maxInput = root.querySelector("[data-cc-max]");
  var rangeOut = root.querySelector("[data-cc-range-out]");
  var sliderWrap = root.querySelector("[data-cc-slider]");

  function announce(msg) {
    if (cue) cue.textContent = msg;
  }

  function syncParent(silent) {
    if (!parentBox) return;
    var checkedCount = childBoxes.filter(function (b) { return b.checked; }).length;
    if (checkedCount === 0) {
      parentBox.checked = false;
      parentBox.indeterminate = false;
      parentBox.setAttribute("aria-checked", "false");
    } else if (checkedCount === childBoxes.length) {
      parentBox.checked = true;
      parentBox.indeterminate = false;
      parentBox.setAttribute("aria-checked", "true");
    } else {
      parentBox.checked = false;
      parentBox.indeterminate = true;
      parentBox.setAttribute("aria-checked", "mixed");
    }
    if (!silent) {
      announce("Permissões selecionadas: " + checkedCount + " de " + childBoxes.length + (parentBox.indeterminate ? " (estado indeterminado)." : "."));
    }
  }

  if (parentBox) {
    parentBox.addEventListener("change", function () {
      var target = parentBox.checked;
      childBoxes.forEach(function (b) { b.checked = target; });
      syncParent(false);
    });
  }

  childBoxes.forEach(function (b) {
    b.addEventListener("change", function () { syncParent(false); });
  });

  syncParent(true);

  function syncRadios() {
    radios.forEach(function (r) {
      var card = r.closest(".cc-radio");
      if (card) card.classList.toggle("is-selected", r.checked);
    });
  }

  radios.forEach(function (r) {
    r.addEventListener("change", function () {
      syncRadios();
      if (r.checked) announce("Prioridade selecionada: " + r.value + ".");
    });
  });
  syncRadios();

  function syncRange(source) {
    if (!minInput || !maxInput) return;
    var minVal = Number(minInput.value);
    var maxVal = Number(maxInput.value);
    var gap = 50;
    if (minVal > maxVal - gap) {
      if (source === "min") {
        minVal = maxVal - gap;
        minInput.value = String(minVal);
      } else {
        maxVal = minVal + gap;
        maxInput.value = String(maxVal);
      }
    }
    var lo = Number(minInput.min) || 0;
    var hi = Number(minInput.max) || 1000;
    var minPct = ((minVal - lo) / (hi - lo)) * 100;
    var maxPct = ((maxVal - lo) / (hi - lo)) * 100;
    if (sliderWrap) {
      sliderWrap.style.setProperty("--cc-min-pct", minPct + "%");
      sliderWrap.style.setProperty("--cc-max-pct", maxPct + "%");
    }
    minInput.setAttribute("aria-valuetext", "Mínimo R$ " + minVal);
    maxInput.setAttribute("aria-valuetext", "Máximo R$ " + maxVal);
    if (rangeOut) rangeOut.textContent = "R$ " + minVal + " – R$ " + maxVal;
    if (source) announce("Faixa de orçamento ajustada: R$ " + minVal + " até R$ " + maxVal + ".");
  }

  if (minInput && maxInput) {
    minInput.addEventListener("input", function () { syncRange("min"); });
    maxInput.addEventListener("input", function () { syncRange("max"); });
    syncRange("");
  }

  Array.prototype.slice.call(root.querySelectorAll("[data-cc-shape]")).forEach(function (input) {
    input.addEventListener("change", function () {
      var name = input.getAttribute("data-cc-shape") || "Forma";
      announce(input.checked
        ? name + " marcado. O contorno se traça e o V entra em seguida."
        : name + " desmarcado. O V sai e o contorno se apaga.");
    });
  });
})();
