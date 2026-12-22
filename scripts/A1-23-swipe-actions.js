/* ============================================================
   A1-23 · Swipe actions
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="swipe-actions"]
   Arquivos: styles/A1-23-swipe-actions.css + scripts/A1-23-swipe-actions.js
   HTML: <section id="swipe-actions"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-23-swipe-actions.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="swipe-actions"]
   Arrastar a face para a esquerda abre. O botão Ações
   faz o mesmo pelo teclado. Arquivar ofusca. Apagar
   implode e espera o vão fechar. De novo devolve o miolo.

   O QUE É E QUANDO USAR
   - Descrição: A linha desliza e as ações aparecem do lado. Arquivar ofusca. Apagar implode. De novo devolve as mesas.
   - Objetivo: Revelar ações contextuais (Arquivar, Apagar) atrás de uma linha ao arrastar a face para a esquerda — com botão de teclado equivalente para não depender de gesto touch.
   - Casos de utilização:
     - Caixas de entrada, listas de notificações ou filas móveis com 1–2 ações rápidas por linha.
     - Listas compactas onde ações inline ocupariam espaço excessivo em repouso.
     - Quando não usar: Ações que precisam de múltiplas opções ou desktop-first sem gesto horizontal (use hover-reveal A1-28 ou origin-aware-menu A1-07).

   COMPORTAMENTO
   - Funcionamento:
     - Arraste (pointerdown → pointermove → pointerup/pointercancel com setPointerCapture): acompanha o arraste horizontal para a esquerda; ao soltar além do limiar, trava .is-open (fechando outras linhas com closeOthers).
     - Teclado (click em [data-sw-key]): alterna .is-open e aria-expanded sem precisar arrastar.
     - Arquivar (archive(row)): marca .is-archived (ofusca a linha) e fecha a face.
     - Apagar (removeItem(row)): marca .is-leaving, espera o colapso do vão (transitionend + fallback timeout) e remove do DOM.
     - Restaurar (click em [data-sw-again]): devolve o snapshot inicial dos itens.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Fechada | aria-expanded="false" (sem .is-open) | Face cobre as ações traseiras. |
   | Ações reveladas | .is-open em [data-sw-row] + aria-expanded="true" | Face deslocada para a esquerda expondo Arquivar e Apagar. |
   | Arquivada | .is-archived | Linha atenuada visualmente e face fechada. |
   | Saindo | .is-leaving | Linha colapsa altura/opacidade antes de sair do DOM. |

   - Eventos: pointerdown, pointermove, pointerup, pointercancel, transitionend, click — registrados no escopo de [data-pattern="swipe-actions"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: Arrastar a face para a esquerda revela o que já estava atrás. Passou de um terço, abre. Arquivar ofusca a linha e fecha. Apagar implode o cartão e o vão fecha em seguida. De novo devolve as duas mesas. O botão Ações faz o mesmo pelo teclado. touch-action: pan-y deixa a página rolar.
   - Transições: transition: grid-template-rows 240ms ease;; transition: opacity 320ms ease;; transition: scale 500ms cubic-bezier(0.33, 0.12, 0.45, 0.9), opacity 240ms ease 180ms;; transition: translate 220ms ease, color 280ms ease;; transition: none;
   - Lógica / Pseudocódigo real:

       onPointerMove(e):
       dx = min(0, max(-ACTION_W, e.clientX - startX))
       face.style.transform = translateX(dx)

       onRelease():
       setOpen(row, dx < -THRESHOLD)
       if open: closeOthers(except=row)

       onDelete(row):
       row.classList.add("is-leaving")
       waitTransitionEnd(fallback) -> item.remove()

   - Regras:
     - Apenas uma linha fica .is-open por vez (closeOthers).
     - Sempre existe um botão [data-sw-key] acionável por teclado com aria-expanded para abrir/fechar as ações.
     - Apagar espera o colapso terminar (com fallback) antes de remover o nó do DOM.
   - Exceções:
     - Contador life cancela remoções pendentes se [data-sw-again] restaurar a lista durante uma animação.
     - Reduced motion: abre/fecha e remove sem deslizamento longo.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <ul>, <li>, <button>, <span>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-expanded.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-expanded) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="swipe-actions"] .sw__face, [data-pattern="swipe-actions"] .sw__item, [data-pattern="swipe-actions"] .sw__row { transition: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-23-swipe-actions.css
     - scripts/A1-23-swipe-actions.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --sw-ink | var(--ink, #1c1714) | / [data-pattern="swipe-actions"] |
   | --sw-paper | var(--white, #fffcf7) | / [data-pattern="swipe-actions"] |
   | --sw-soft | var(--ink-soft, #5e564e) | / [data-pattern="swipe-actions"] |

   - Instalação:
     1. Copie styles/A1-23-swipe-actions.css e scripts/A1-23-swipe-actions.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-23-swipe-actions.css"> e <script src="scripts/A1-23-swipe-actions.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="swipe-actions">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="swipe-actions"] (e em html.is-dark [data-pattern="swipe-actions"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="swipe-actions"], os atributos data-* usados pelo JS (data-pattern, data-sw-list, data-sw-again, data-sw-cue, data-sw-row, data-sw-face, data-sw-key, data-sw-act, data-sw-name, data-sw-item) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Esconder as ações atrás de swipe sem oferecer botão alternativo de teclado ([data-sw-key]).
     - Deixar várias linhas abertas simultaneamente.
   - Implementações incorretas:
     - Remover o item imediatamente no clique em Apagar sem colapsar o vão (gera pulo brusco na lista).
   - Comportamentos a preservar:
     - Paridade total entre gesto de arraste e botão [data-sw-key].
     - Fechamento automático das demais linhas ao abrir uma nova.
   - Limitações:
     - Snapshot de restauração ([data-sw-again]) é recurso de demonstração; em produção, conectar ao estado/API.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var OPEN_AT = -56;
  var OPEN_X = -168;

  var root = document.querySelector('[data-pattern="swipe-actions"]');
  if (!root) return;

  var list = root.querySelector("[data-sw-list]");
  var again = root.querySelector("[data-sw-again]");
  var cue = root.querySelector("[data-sw-cue]");
  if (!list) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var seed = list.innerHTML;
  var opening = cue ? cue.textContent : "";
  var track = null;
  var life = 0;

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function rows() {
    return Array.prototype.slice.call(list.querySelectorAll("[data-sw-row]"));
  }

  function setOpen(row, next) {
    row.classList.toggle("is-open", next);
    var face = row.querySelector("[data-sw-face]");
    if (face) face.style.translate = "";
    var key = row.querySelector("[data-sw-key]");
    if (key) key.setAttribute("aria-expanded", next ? "true" : "false");
  }

  function closeOthers(except) {
    rows().forEach(function (row) {
      if (row !== except) setOpen(row, false);
    });
  }

  function shutFace(row) {
    var face = row.querySelector("[data-sw-face]");
    row.classList.remove("is-open");
    var key = row.querySelector("[data-sw-key]");
    if (key) key.setAttribute("aria-expanded", "false");
    if (!face) return;
    face.style.transition = "none";
    face.style.translate = "";
    face.getBoundingClientRect();
    face.style.transition = "";
  }

  list.addEventListener("pointerdown", function (event) {
    var row = event.target.closest("[data-sw-row]");
    var face = row && row.querySelector("[data-sw-face]");
    if (!row || !face || event.button !== 0) return;
    if (event.target.closest("[data-sw-key], [data-sw-act]")) return;
    if (!face.contains(event.target)) return;
    track = {
      id: event.pointerId,
      row: row,
      face: face,
      x: event.clientX,
      y: event.clientY,
      base: row.classList.contains("is-open") ? OPEN_X : 0,
      drag: false
    };
  });

  list.addEventListener("pointermove", function (event) {
    if (!track || event.pointerId !== track.id || reduce.matches) return;
    var dx = event.clientX - track.x;
    var dy = event.clientY - track.y;
    if (!track.drag) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        track = null;
        return;
      }
      track.drag = true;
      track.face.setPointerCapture(event.pointerId);
    }
    var x = Math.min(0, Math.max(OPEN_X, track.base + dx));
    track.face.style.translate = x + "px 0";
  });

  function release(event) {
    if (!track || event.pointerId !== track.id) return;
    var row = track.row;
    var face = track.face;
    var dragged = track.drag;
    var dx = event.clientX - track.x;
    track = null;
    face.style.translate = "";
    if (!dragged || !row.isConnected) return;
    var open = row.classList.contains("is-open") ? dx < 24 : dx < OPEN_AT;
    closeOthers(open ? row : null);
    setOpen(row, open);
    say(open ? "Ações da " + row.dataset.swName + "." : "Linha fechada.");
  }

  list.addEventListener("pointerup", release);
  list.addEventListener("pointercancel", release);

  function archive(row) {
    row.classList.add("is-archived");
    setOpen(row, false);
    var name = row.querySelector("[data-sw-name]");
    if (name) name.textContent = row.dataset.swName + " arquivada";
    say(row.dataset.swName + " arquivada.");
  }

  function removeItem(row) {
    var item = row.closest("[data-sw-item]");
    if (!item || item.classList.contains("is-leaving")) return;
    var name = row.dataset.swName;
    if (reduce.matches) {
      item.remove();
      say(name + " saiu.");
      return;
    }
    shutFace(row);
    item.classList.add("is-leaving");
    var stamp = life;
    var done = false;
    function end(event) {
      if (done || stamp !== life) return;
      if (event && event.propertyName !== "grid-template-rows") return;
      done = true;
      if (item.isConnected) item.remove();
      say(name + " saiu.");
    }
    item.addEventListener("transitionend", end);
    window.setTimeout(function () { end(); }, 760);
  }

  list.addEventListener("click", function (event) {
    var key = event.target.closest("[data-sw-key]");
    if (key) {
      var keyed = key.closest("[data-sw-row]");
      if (!keyed) return;
      var open = !keyed.classList.contains("is-open");
      closeOthers(open ? keyed : null);
      setOpen(keyed, open);
      say(open ? "Ações da " + keyed.dataset.swName + "." : "Linha fechada.");
      return;
    }
    var act = event.target.closest("[data-sw-act]");
    if (!act) return;
    var row = act.closest("[data-sw-row]");
    if (!row) return;
    if (act.dataset.swAct === "archive") {
      archive(row);
      return;
    }
    removeItem(row);
  });

  if (again) {
    again.addEventListener("click", function () {
      life += 1;
      track = null;
      list.innerHTML = seed;
      say(opening);
    });
  }
})();
