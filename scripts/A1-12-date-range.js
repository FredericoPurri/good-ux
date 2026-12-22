/* ============================================================
   A1-12 · Date range
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="date-range"]
   Arquivos: styles/A1-12-date-range.css + scripts/A1-12-date-range.js
   HTML: <section id="date-range"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-12-date-range.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="date-range"]
   WEEK_START 0 = domingo. Para segunda, use 1 e gere a grade
   com (getDay() - WEEK_START + 7) % 7.
   Primeiro clique marca o início e limpa o fim.
   Segundo clique marca o fim e fecha o calendário.
   Se vier antes, os dois trocam.
   Com início e sem fim, o hover pinta a prévia (.is-preview).
   Datas são meia-noite local. Não compare com toISOString.

   O QUE É E QUANDO USAR
   - Descrição: Um campo partido em De e Até. Um calendário, da mesma largura, abre embaixo.
   - Objetivo: Permitir a seleção intuitiva de um intervalo de datas (início e fim) em um calendário flutuante com prévia visual da faixa ao passar o ponteiro.
   - Casos de utilização:
     - Filtros de período em relatórios, extratos, reservas ou agendas.
     - Campos de formulário que exigem duas datas coerentes (início <= fim).
     - Quando não usar: Seleção de uma data única simples (um <input type="date"> nativo pode bastar) ou períodos fixos pré-definidos (use tap-pill-glide A1-04).

   COMPORTAMENTO
   - Funcionamento:
     - Abertura (click em [data-dr-open]): abre [data-dr-pop] com .is-open, marca campo ativo e renderiza o mês corrente via paint().
     - Seleção (pick(key)): 1º clique define start e limpa end; 2º clique define end (invertendo automaticamente se for anterior a start).
     - Prévia (pointerenter nos dias / pointerleave na grade): enquanto só start existe, destaca com .is-preview todos os dias entre start e o dia sob o ponteiro.
     - Navegação por mês e teclado: [data-dr-prev]/[data-dr-next] mudam o mês; setas ArrowLeft/ArrowRight/ArrowUp/ArrowDown andam ±1/±7 dias; Escape ou clique fora fecham com .is-closing (aguardando animationend + fallback timeout).
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Aberto / Fechando | .is-open / .is-closing em [data-dr] | Popover entra com dr-emerge e sai com dr-fold. |
   | Início / Fim | .is-start / .is-end no botão do dia | Destaque em --dr-accent nas pontas do intervalo. |
   | Intervalo / Prévia | .is-between / .is-preview nos dias intermediários | Faixa contínua em --dr-fill conectando início e fim (ou ponteiro). |
   | Hoje / Fora do mês | .is-today / .is-out | Diferencia o dia atual e dias de meses adjacentes. |

   - Eventos: click, pointerenter, animationend, pointerleave, keydown, pointerdown — registrados no escopo de [data-pattern="date-range"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: O calendário se desdobra do centro do campo ao abrir e dobra de volta ao fechar. O primeiro clique marca o início e limpa o fim. O segundo marca o fim, troca se vier antes, e o calendário fecha. Com o fim vazio, o ponteiro pinta a prévia. A semana começa no domingo. WEEK_START no JS vira isso para segunda. Clique fora, Escape ou Limpar resolvem.
   - Transições: animation: dr-emerge 280ms cubic-bezier(0.2, 0.8, 0.2, 1);; animation: dr-fold 220ms ease forwards;; animation: none;; Keyframes: @keyframes dr-emerge, @keyframes dr-fold
   - Lógica / Pseudocódigo real:

       WEEK_START = 0 // 0=domingo
       pick(day):
       if !start || (start && end):
       start = day; end = null
       else:
       if day < start: [start, end] = [day, start]
       else: end = day
       restyle(); say()

       onKeyDown(grid):
       ArrowLeft(-1d), ArrowRight(+1d), ArrowUp(-7d), ArrowDown(+7d), Escape(close)

   - Regras:
     - Datas são normalizadas com strip(date) (meia-noite local) evitando bugs de fuso/horário de verão.
     - Se o segundo clique for anterior ao primeiro, o algoritmo inverte automaticamente para manter start <= end.
     - closeToken protege o fechamento animado caso o usuário reabra durante dr-fold.
   - Exceções:
     - Botão [data-dr-clear]: limpa start e end e atualiza status.
     - Reduced motion: abre e fecha imediatamente sem dr-emerge/dr-fold.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>, <strong>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-expanded, aria-label.
   - Teclado: Teclas tratadas explicitamente no JS: Space, Escape, ArrowRight, ArrowLeft, ArrowDown, ArrowUp (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-label, aria-expanded) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="date-range"] .dr.is-open .dr__pop, [data-pattern="date-range"] .dr.is-closing .dr__pop { animation: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-12-date-range.css
     - scripts/A1-12-date-range.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --dr-ink | var(--ink, #1c1714) | [data-pattern="date-range"] |
   | --dr-soft | var(--ink-soft, #5e564e) | [data-pattern="date-range"] |
   | --dr-muted | var(--muted, #8a8178) | [data-pattern="date-range"] |
   | --dr-paper | var(--white, #fffcf7) | [data-pattern="date-range"] |
   | --dr-fill | #f0d2c8 | [data-pattern="date-range"] |
   | --dr-accent | var(--terracotta, #c24b32) | [data-pattern="date-range"] |

   - Instalação:
     1. Copie styles/A1-12-date-range.css e scripts/A1-12-date-range.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-12-date-range.css"> e <script src="scripts/A1-12-date-range.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="date-range">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="date-range"] (e em html.is-dark [data-pattern="date-range"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="date-range"], os atributos data-* usados pelo JS (data-pattern, data-dr, data-dr-pop, data-dr-grid, data-dr-label, data-dr-start, data-dr-end, data-dr-status, data-dr-open, data-dr-prev, data-dr-next, data-dr-clear, data-dr-week) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Comparar objetos Date com horas diferentes sem zerar horas/minutos/segundos.
     - Não inverter automaticamente quando o usuário clica primeiro na data final e depois na inicial.
   - Implementações incorretas:
     - Montar a grade concatenando HTML em innerHTML a cada troca de mês.
     - Fechar o popover abruptamente sem devolver foco ao gatilho no Escape.
   - Comportamentos a preservar:
     - Prévia contínua .is-preview entre o 1º clique e o ponteiro.
     - Navegação de 4 direções na grade (±1 e ±7 dias).
   - Limitações:
     - Exibe um mês por vez; WEEK_START = 0 (domingo) está no topo do JS caso precise mudar para segunda (1).
     - Formato de data em português brasileiro.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var WEEK_START = 0;
  var WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];
  var MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var SHORT = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  var root = document.querySelector('[data-pattern="date-range"]');
  if (!root) return;

  var wrap = root.querySelector("[data-dr]");
  var pop = root.querySelector("[data-dr-pop]");
  var grid = root.querySelector("[data-dr-grid]");
  var label = root.querySelector("[data-dr-label]");
  var startNode = root.querySelector("[data-dr-start]");
  var endNode = root.querySelector("[data-dr-end]");
  var cue = root.querySelector("[data-dr-status]");
  var fields = Array.prototype.slice.call(root.querySelectorAll("[data-dr-open]"));
  if (!wrap || !pop || !grid || !label || !startNode || !endNode) return;

  var today = strip(new Date());
  var view = new Date(today.getFullYear(), today.getMonth(), 1);
  var start = null;
  var end = null;
  var hover = null;
  var open = false;
  var activeField = "start";

  function strip(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function same(a, b) {
    return !!a && !!b && a.getTime() === b.getTime();
  }

  function keyOf(date) {
    return date.getFullYear() + "-" + date.getMonth() + "-" + date.getDate();
  }

  function short(date) {
    if (!date) return "Escolher";
    return date.getDate() + " " + SHORT[date.getMonth()];
  }

  function full(date) {
    return date.getDate() + " de " + MONTHS[date.getMonth()] + " de " + date.getFullYear();
  }

  function say() {
    startNode.textContent = short(start);
    endNode.textContent = short(end);
    if (!cue) return;
    if (start && end) cue.textContent = short(start) + " até " + short(end) + ".";
    else if (start) cue.textContent = "Início em " + short(start) + ". Escolha o até.";
    else cue.textContent = "Escolha o de, depois o até.";
  }

  function inBetween(day, from, to) {
    if (!from || !to || same(from, to)) return false;
    var time = day.getTime();
    var a = from.getTime();
    var b = to.getTime();
    return time > Math.min(a, b) && time < Math.max(a, b);
  }

  function mark(button, day) {
    var previewEnd = !end && hover ? hover : null;
    var previewCap = previewEnd && start && !end && !same(day, start) && same(day, previewEnd);
    button.classList.toggle("is-out", day.getMonth() !== view.getMonth());
    button.classList.toggle("is-today", same(day, today));
    button.classList.toggle("is-start", same(day, start) || (previewCap && day.getTime() < start.getTime()));
    button.classList.toggle("is-end", same(day, end) || (previewCap && day.getTime() > start.getTime()));
    button.classList.toggle("is-between", inBetween(day, start, end));
    button.classList.toggle("is-preview", !inBetween(day, start, end) && !!(previewEnd && inBetween(day, start, previewEnd)));
    var name = full(day);
    if (same(day, start)) name += ", início";
    if (same(day, end)) name += ", fim";
    button.setAttribute("aria-label", name);
  }

  function restyle() {
    Array.prototype.forEach.call(grid.querySelectorAll(".dr__day"), function (button) {
      mark(button, fromKey(button.dataset.key));
    });
  }

  function paint() {
    label.textContent = MONTHS[view.getMonth()] + " " + view.getFullYear();
    grid.textContent = "";
    var first = new Date(view.getFullYear(), view.getMonth(), 1);
    var lead = (first.getDay() - WEEK_START + 7) % 7;
    var index;
    for (index = 0; index < 42; index += 1) {
      var day = new Date(view.getFullYear(), view.getMonth(), 1 - lead + index);
      var button = document.createElement("button");
      button.type = "button";
      button.className = "dr__day";
      button.dataset.key = keyOf(day);
      var span = document.createElement("span");
      span.textContent = String(day.getDate());
      button.appendChild(span);
      mark(button, day);
      button.addEventListener("click", function (event) {
        pick(event.currentTarget.dataset.key);
      });
      button.addEventListener("pointerenter", function (event) {
        if (!start || end) return;
        var next = fromKey(event.currentTarget.dataset.key);
        if (hover && same(hover, next)) return;
        hover = next;
        restyle();
      });
      grid.appendChild(button);
    }
  }

  function fromKey(key) {
    var parts = key.split("-");
    return new Date(Number(parts[0]), Number(parts[1]), Number(parts[2]));
  }

  function pick(key) {
    var day = fromKey(key);
    var complete = false;
    if (!start || end) {
      start = day;
      end = null;
    } else if (day.getTime() < start.getTime()) {
      end = start;
      start = day;
      complete = true;
    } else {
      end = day;
      complete = true;
    }
    hover = null;
    if (day.getMonth() !== view.getMonth() || day.getFullYear() !== view.getFullYear()) {
      view = new Date(day.getFullYear(), day.getMonth(), 1);
    }
    say();
    paint();
    if (complete) setOpen(false);
  }

  function shift(delta) {
    view = new Date(view.getFullYear(), view.getMonth() + delta, 1);
    paint();
  }

  var closeToken = 0;

  function finishClose(token) {
    if (token !== closeToken) return;
    wrap.classList.remove("is-closing");
    pop.hidden = true;
  }

  function setOpen(next, field) {
    if (next) {
      closeToken += 1;
      open = true;
      wrap.classList.remove("is-closing");
      pop.hidden = false;
      void pop.offsetWidth;
      wrap.classList.add("is-open");
      fields.forEach(function (item) {
        var on = item.dataset.drOpen === (field || activeField);
        item.classList.toggle("is-active", on);
        item.setAttribute("aria-expanded", on ? "true" : "false");
      });
      activeField = field || activeField;
      paint();
      return;
    }
    if (!open) return;
    open = false;
    fields.forEach(function (item) {
      item.classList.remove("is-active");
      item.setAttribute("aria-expanded", "false");
    });
    wrap.classList.remove("is-open");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pop.hidden = true;
      return;
    }
    wrap.classList.add("is-closing");
    var token = closeToken + 1;
    closeToken = token;
    pop.addEventListener("animationend", function onEnd(event) {
      if (event.target !== pop) return;
      pop.removeEventListener("animationend", onEnd);
      finishClose(token);
    });
    window.setTimeout(function () { finishClose(token); }, 280);
  }

  fields.forEach(function (field) {
    field.setAttribute("aria-expanded", "false");
    field.addEventListener("click", function () {
      if (open && activeField === field.dataset.drOpen) setOpen(false);
      else setOpen(true, field.dataset.drOpen);
    });
  });

  root.querySelector("[data-dr-prev]").addEventListener("click", function () { shift(-1); });
  root.querySelector("[data-dr-next]").addEventListener("click", function () { shift(1); });
  root.querySelector("[data-dr-clear]").addEventListener("click", function () {
    start = null;
    end = null;
    hover = null;
    say();
    paint();
  });

  grid.addEventListener("pointerleave", function () {
    if (!hover || end) return;
    hover = null;
    restyle();
  });

  grid.addEventListener("keydown", function (event) {
    var buttons = Array.prototype.slice.call(grid.querySelectorAll(".dr__day"));
    var index = buttons.indexOf(document.activeElement);
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (index < 0) return;
    var next = index;
    if (event.key === "ArrowRight") next = index + 1;
    else if (event.key === "ArrowLeft") next = index - 1;
    else if (event.key === "ArrowDown") next = index + 7;
    else if (event.key === "ArrowUp") next = index - 7;
    else return;
    event.preventDefault();
    if (next < 0 || next >= buttons.length) return;
    buttons[next].focus();
  });

  document.addEventListener("pointerdown", function (event) {
    if (!open) return;
    if (wrap.contains(event.target)) return;
    setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && open) setOpen(false);
  });

  WEEKDAYS.slice(WEEK_START).concat(WEEKDAYS.slice(0, WEEK_START)).forEach(function (letter) {
    var span = document.createElement("span");
    span.textContent = letter;
    root.querySelector("[data-dr-week]").appendChild(span);
  });

  say();
  paint();
})();
