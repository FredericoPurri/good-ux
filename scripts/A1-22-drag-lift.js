/* ============================================================
   A1-22 · Drag lift
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="drag-lift"]
   Arquivos: styles/A1-22-drag-lift.css + scripts/A1-22-drag-lift.js
   HTML: <section id="drag-lift"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-22-drag-lift.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="drag-lift"]
   O card levantado leva translate e segue o ponteiro.
   A medida de troca usa o vão do vizinho, sem o
   translate. O vizinho desliza até o vão novo.

   O QUE É E QUANDO USAR
   - Descrição: O card sobe na mão e a lista se reorganiza. As setas fazem a mesma troca.
   - Objetivo: Reordenar cards de uma lista vertical levantando o item sob o ponteiro (com setPointerCapture) enquanto os vizinhos deslizam suavemente para os novos vãos, com alternativa equivalente por teclado.
   - Casos de utilização:
     - Priorização de tarefas, ordem de etapas ou colunas/listas ordenáveis pelo usuário.
     - Listas curtas a médias onde feedback físico imediato evita ambiguidade de onde o item vai cair.
     - Quando não usar: Listas de centenas de itens com rolagem longa ou tabelas de dados ordenadas por coluna.

   COMPORTAMENTO
   - Funcionamento:
     - Início (pointerdown no card): captura o ponteiro (setPointerCapture), marca .is-lifted elevando sombra/escala e registra offset inicial.
     - Arraste (pointermove): move o card levantado via translateY; compara o centro do card levantado com layoutMidY(vizinho) (posição de layout SEM o translate visual) e chama reorder() + glide() (técnica FLIP) para deslizar os vizinhos ao novo vão.
     - Soltura (pointerup / pointercancel): aplica .is-settling, anima o card de volta a translateY(0) e limpa classes no transitionend.
     - Teclado (keydown com ArrowUp / ArrowDown no card focado): reordena o card uma posição acima/abaixo mantendo o foco no mesmo card e anunciando em [data-dl-cue].
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Repouso | Sem .is-lifted nem .is-settling | Card assentado na lista. |
   | Levantado | .is-lifted em [data-dl-card] | Elevado com sombra destacada seguindo o ponteiro via translate. |
   | Assentando | .is-settling em [data-dl-card] | Desliza suavemente até o novo vão e limpa no transitionend. |

   - Eventos: transitionend, pointerdown, pointermove, pointerup, pointercancel, keydown — registrados no escopo de [data-pattern="drag-lift"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: O ponteiro levanta o card (scale e sombra). A troca olha o meio do vão do vizinho, descontando o translate se ele ainda desliza, e move o nó no DOM. O vizinho percorre o vão. O card na mão segue o ponteiro, sem esse deslize. Soltar assenta. Seta para cima e para baixo fazem a mesma troca. touch-action: none na lista.
   - Transições: transition: scale 180ms ease, box-shadow 180ms ease;; transition: scale 180ms ease, box-shadow 180ms ease, translate 560ms cubic-bezier(0.25, 0.1, 0.7, 1);; transition: none;
   - Lógica / Pseudocódigo real:

       onPointerMove(e):
       card.translateY = e.clientY - startY
       for neighbor of siblings:
       if crossed(cardMidY, layoutMidY(neighbor)): // sem translate!
       before = places()
       reorder(card, neighbor)
       glide(siblings, before, except=card) // FLIP nos vizinhos

       onKeyDown(card):
       ArrowUp -> move before previousElementSibling; card.focus(); say()
       ArrowDown -> move after nextElementSibling; card.focus(); say()

   - Regras:
     - A linha de troca usa layoutMidY (medida de layout descontando translate), impedindo oscilação infinita.
     - Reordenação por teclado (ArrowUp/ArrowDown) preserva o foco no card movido e atualiza [data-dl-cue].
     - setPointerCapture garante que movimentos rápidos não percam o arraste.
   - Exceções:
     - pointercancel (ex.: notificação ou gesto do sistema no celular): finaliza com segurança sem deixar .is-lifted presa.
     - Reduced motion: reordena sem animação FLIP de deslizamento.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <ul>, <li>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: Sem ARIA adicional além da semântica HTML nativa.
   - Teclado: Teclas tratadas explicitamente no JS: ArrowUp, ArrowDown (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="drag-lift"] .dl__card, [data-pattern="drag-lift"] .dl__card.is-lifted, [data-pattern="drag-lift"] .dl__card.is-settling { transition: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-22-drag-lift.css
     - scripts/A1-22-drag-lift.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --dl-ink | var(--ink, #1c1714) | / [data-pattern="drag-lift"] |
   | --dl-paper | var(--white, #fffcf7) | / [data-pattern="drag-lift"] |

   - Instalação:
     1. Copie styles/A1-22-drag-lift.css e scripts/A1-22-drag-lift.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-22-drag-lift.css"> e <script src="scripts/A1-22-drag-lift.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="drag-lift">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="drag-lift"] (e em html.is-dark [data-pattern="drag-lift"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="drag-lift"], os atributos data-* usados pelo JS (data-pattern, data-dl-list, data-dl-cue, data-dl-glide, data-dl-card) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Medir o vizinho já transladado durante a transição FLIP, fazendo dois cards trocarem de lugar sem parar.
     - Implementar drag-and-drop só para mouse sem suporte a ArrowUp/ArrowDown no teclado.
   - Implementações incorretas:
     - Usar HTML5 Drag and Drop API nativa para listas táteis (inconsistente em touch e com ghost image rígida).
   - Comportamentos a preservar:
     - Cálculo de layoutMidY livre de translate + FLIP glide() nos vizinhos.
     - Alternativa 100% funcional via ArrowUp e ArrowDown.
   - Limitações:
     - Lista vertical única; não transfere itens entre duas listas distintas.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="drag-lift"]');
  if (!root) return;

  var list = root.querySelector("[data-dl-list]");
  var cue = root.querySelector("[data-dl-cue]");
  if (!list) return;

  var drag = null;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var glideToken = 0;

  function names() {
    return Array.prototype.map.call(list.children, function (card) {
      return card.textContent.trim();
    }).join(", ");
  }

  function say() {
    if (cue) cue.textContent = names() + ".";
  }

  function gap() {
    var style = window.getComputedStyle(list);
    return parseFloat(style.rowGap || style.gap) || 8;
  }

  function shiftY(card) {
    var value = window.getComputedStyle(card).translate;
    if (!value || value === "none") return 0;
    var parts = value.trim().split(/\s+/);
    if (parts.length < 2) return 0;
    return parseFloat(parts[1]) || 0;
  }

  function layoutMidY(card) {
    var rect = card.getBoundingClientRect();
    return rect.top - shiftY(card) + rect.height / 2;
  }

  function places() {
    return Array.prototype.map.call(list.children, function (item) {
      var shift = shiftY(item);
      var top = item.getBoundingClientRect().top;
      return { item: item, layout: top - shift, visual: top };
    });
  }

  function glide(rows, except) {
    if (reduce.matches) return;
    rows.forEach(function (row) {
      var item = row.item;
      if (item === except) return;
      var layout = item.getBoundingClientRect().top - shiftY(item);
      if (Math.abs(layout - row.layout) < 1) return;
      var dy = row.visual - layout;
      if (Math.abs(dy) < 1) return;
      glideToken += 1;
      var token = String(glideToken);
      item.setAttribute("data-dl-glide", token);
      item.classList.remove("is-settling");
      item.style.translate = "0 " + dy + "px";
      item.getBoundingClientRect();
      item.classList.add("is-settling");
      item.style.translate = "0 0";
      if (item._dlDone) item.removeEventListener("transitionend", item._dlDone);
      item._dlDone = function (event) {
        if (event.propertyName !== "translate") return;
        if (item.getAttribute("data-dl-glide") !== token) return;
        item.removeEventListener("transitionend", item._dlDone);
        item._dlDone = null;
        item.removeAttribute("data-dl-glide");
        item.classList.remove("is-settling");
        item.style.translate = "";
      };
      item.addEventListener("transitionend", item._dlDone);
    });
  }

  function reorder(card, before, except) {
    var rows = places();
    list.insertBefore(card, before);
    glide(rows, except);
  }

  list.addEventListener("pointerdown", function (event) {
    var card = event.target.closest("[data-dl-card]");
    if (!card || event.button !== 0) return;
    card.classList.remove("is-settling");
    card.removeAttribute("data-dl-glide");
    card.style.translate = "";
    drag = { card: card, id: event.pointerId, y: event.clientY };
    card.classList.add("is-lifted");
    card.setPointerCapture(event.pointerId);
  });

  list.addEventListener("pointermove", function (event) {
    if (!drag || event.pointerId !== drag.id) return;
    var card = drag.card;
    card.style.translate = "0 " + (event.clientY - drag.y) + "px";
    var prev = card.previousElementSibling;
    var next = card.nextElementSibling;
    if (prev && event.clientY < layoutMidY(prev)) {
      var before = prev.getBoundingClientRect();
      reorder(card, prev, card);
      drag.y -= before.height + gap();
      card.style.translate = "0 " + (event.clientY - drag.y) + "px";
    }
    next = card.nextElementSibling;
    if (next && event.clientY > layoutMidY(next)) {
      var after = next.getBoundingClientRect();
      reorder(card, next.nextSibling, card);
      drag.y += after.height + gap();
      card.style.translate = "0 " + (event.clientY - drag.y) + "px";
    }
  });

  function end(event) {
    if (!drag || (event && event.pointerId !== drag.id)) return;
    drag.card.style.translate = "";
    drag.card.classList.remove("is-lifted");
    drag = null;
    say();
  }

  list.addEventListener("pointerup", end);
  list.addEventListener("pointercancel", end);

  list.addEventListener("keydown", function (event) {
    var card = event.target.closest("[data-dl-card]");
    if (!card) return;
    if (event.key === "ArrowUp" && card.previousElementSibling) {
      event.preventDefault();
      reorder(card, card.previousElementSibling, null);
      card.focus();
      say();
    }
    if (event.key === "ArrowDown" && card.nextElementSibling) {
      event.preventDefault();
      reorder(card.nextElementSibling, card, null);
      card.focus();
      say();
    }
  });

  say();
})();
