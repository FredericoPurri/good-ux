/* ============================================================
   A1-07 · Origin aware menu
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="origin-aware-menu"]
   Arquivos: styles/A1-07-origin-aware-menu.css + scripts/A1-07-origin-aware-menu.js
   HTML: <section id="origin-aware-menu"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-07-origin-aware-menu.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="origin-aware-menu"]
   Clique: transform-origin = ponto do ponteiro menos a
   caixa do menu (getBoundingClientRect já inclui o translate
   visual; a origem em px é a caixa de borda, e bate).
   Teclado (detail === 0, ou keydown): origem no centro do
   gatilho, y = 0, para crescer a partir do botão.
   A classe .is-open entra no frame seguinte, senão não há
   transição a partir da escala fechada.
   Escape, clique fora e escolha fecham. inert tira o menu
   fechado da tabulação.

   O QUE É E QUANDO USAR
   - Descrição: O menu cresce a partir do clique. Pelo teclado, cresce a partir do centro do gatilho.
   - Objetivo: Fazer o menu contextual nascer exatamente do ponto onde o usuário clicou, reforçando causalidade espacial entre gesto e superfície.
   - Casos de utilização:
     - Menus de ações secundárias (Editar, Duplicar, Arquivar, Apagar) disparados por botão de contexto.
     - Popovers curtos de comando que não substituem um campo de valor.
     - Quando não usar: Seleção de valor para formulário (use dropdown A1-14 ou select-modes A1-16) ou conteúdo extenso/bloqueante (use modal-open A1-13).

   COMPORTAMENTO
   - Funcionamento:
     - Abertura por ponteiro (click no gatilho): lê pop.getBoundingClientRect(), calcula originFrom(event, rect) (clientX - rect.left, clientY - rect.top), escreve pop.style.transformOrigin e aplica .is-open no próximo frame (requestAnimationFrame).
     - Abertura por teclado (Enter, Space, ArrowDown no gatilho): usa origem padrão no centro/topo do gatilho e foca o primeiro [role="menuitem"].
     - Navegação interna: ArrowDown/ArrowUp percorrem os itens (com wrap), Home/End saltam para extremos, Escape fecha e devolve foco ao gatilho.
     - Fechamento: clique em item (anuncia em [data-oa-status]), Escape ou pointerdown fora de [data-oa].
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Fechado | aria-expanded="false", aria-hidden="true" (sem .is-open) | Menu em escala reduzida e opacity: 0, pointer-events: none. |
   | Aberto | .is-open em [data-oa] + aria-expanded="true" + aria-hidden="false" | Menu escala para 1 a partir de transform-origin dinâmico sob o clique. |

   - Eventos: click, keydown, pointerdown — registrados no escopo de [data-pattern="origin-aware-menu"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: transform-origin em pixels, medido com scale: 1. Com a escala fechada, o retângulo visual mente. Clique fora, Escape ou uma escolha fecham. inert tira o menu fechado do Tab.
   - Transições: transition: rotate 200ms ease, translate 200ms ease;; transition: scale 460ms cubic-bezier(0.16, 1.2, 0.32, 1), opacity 160ms ease, visibility 0s linear 160ms;; transition: scale 460ms cubic-bezier(0.16, 1.2, 0.32, 1), opacity 120ms ease, visibility 0s;; transition: opacity 280ms ease, translate 320ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: none;; animation: none;
   - Lógica / Pseudocódigo real:

       originFrom(event, rect):
       if event.detail === 0: return center/top of trigger // teclado
       return (event.clientX - rect.left) + "px " + (event.clientY - rect.top) + "px"

       openMenu(event, focusIndex):
       pop.style.transformOrigin = originFrom(event, pop.getBoundingClientRect())
       requestAnimationFrame(() => setOpen(true))
       if focusIndex != null: focusItem(focusIndex)

       onKeyDown(menu):
       ArrowDown/Up/Home/End -> move focus
       Escape -> closeMenu(focusTrigger=true)

   - Regras:
     - transform-origin é definido antes de ligar .is-open (via rAF) para a escala nascer do ponto real do clique.
     - Ao fechar por Escape ou escolha de item, o foco sempre retorna ao gatilho [data-oa-trigger].
     - Clique fora (document pointerdown) fecha o menu sem roubar o foco de onde o usuário clicou.
   - Exceções:
     - Acionamento por teclado (event.detail === 0): não há coordenadas de mouse; usa a posição do botão gatilho.
     - Reduced motion: abre/fecha sem escala animada.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>.
   - ARIA: Papéis: role="menu", role="menuitem". Atributos: aria-haspopup, aria-expanded, aria-controls, aria-hidden, aria-label, aria-live.
   - Teclado: Teclas tratadas explicitamente no JS: ArrowDown, Escape, ArrowUp, Home, End (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-expanded, aria-hidden) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="origin-aware-menu"] .oa__pop, [data-pattern="origin-aware-menu"] .oa__item, [data-pattern="origin-aware-menu"] .oa__chev { transition: none; animation: none; } [data-pattern="origin-aware-menu"] .oa__pop { scale: 1; } [data-pattern="origin-aware-menu"] .oa__item
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-07-origin-aware-menu.css
     - scripts/A1-07-origin-aware-menu.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --oa-ink | var(--ink, #1c1714) | [data-pattern="origin-aware-menu"] |
   | --oa-paper | var(--white, #fffcf7) | [data-pattern="origin-aware-menu"] |
   | --oa-danger | var(--terracotta-deep, #9a3824) | [data-pattern="origin-aware-menu"] |

   - Instalação:
     1. Copie styles/A1-07-origin-aware-menu.css e scripts/A1-07-origin-aware-menu.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-07-origin-aware-menu.css"> e <script src="scripts/A1-07-origin-aware-menu.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="origin-aware-menu">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="origin-aware-menu"] (e em html.is-dark [data-pattern="origin-aware-menu"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="origin-aware-menu"], os atributos data-* usados pelo JS (data-pattern, data-oa, data-oa-trigger, data-oa-pop, data-oa-status) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Aplicar .is-open e transform-origin sem respeitar o cálculo relativo à caixa do menu (clientX - rect.left).
     - Usar role="listbox" para ações (ações usam role="menu" / role="menuitem").
   - Implementações incorretas:
     - Esconder o menu com display: none antes de medir getBoundingClientRect() (retorna zeros).
     - Esquecer de devolver o foco ao gatilho no Escape.
   - Comportamentos a preservar:
     - Cálculo dinâmico de transform-origin em pixels a partir do evento de clique.
     - Navegação completa por setas, Home, End e Escape.
   - Limitações:
     - Não reposiciona automaticamente se encostar na borda da viewport (collision flipping) — assume espaço ao redor do gatilho.
     - Escopo único no primeiro [data-pattern="origin-aware-menu"].

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="origin-aware-menu"]');
  if (!root) return;

  var wrap = root.querySelector("[data-oa]");
  var trigger = root.querySelector("[data-oa-trigger]");
  var pop = root.querySelector("[data-oa-pop]");
  var cue = root.querySelector("[data-oa-status]");
  if (!wrap || !trigger || !pop) return;

  var items = Array.prototype.slice.call(pop.querySelectorAll('[role="menuitem"]'));
  var open = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function setOpen(next) {
    open = next;
    pop.classList.toggle("is-open", next);
    trigger.setAttribute("aria-expanded", next ? "true" : "false");
    pop.setAttribute("aria-hidden", next ? "false" : "true");
    if ("inert" in pop) pop.inert = !next;
  }

  function originFrom(event, rect) {
    var fromPointer = event && event.type !== "keydown" && event.detail !== 0 && typeof event.clientX === "number";
    if (fromPointer) {
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      };
    }
    var triggerRect = trigger.getBoundingClientRect();
    return {
      x: triggerRect.left + triggerRect.width / 2 - rect.left,
      y: 0
    };
  }

  /*
    Mede com scale 1. Com scale 0.9, getBoundingClientRect é a caixa
    já encolhida, e transform-origin em px é a caixa de borda.
    Os dois espaços não batem. Por isso o scale inline some antes do frame.
  */
  function openMenu(event, focusIndex) {
    setOpen(false);
    pop.style.scale = "1";
    var rect = pop.getBoundingClientRect();
    var point = originFrom(event, rect);
    pop.style.transformOrigin = Math.round(point.x) + "px " + Math.round(point.y) + "px";
    pop.style.scale = "";

    function reveal() {
      setOpen(true);
      if (typeof focusIndex === "number") focusItem(focusIndex);
    }

    if (reduce.matches) {
      reveal();
      return;
    }
    requestAnimationFrame(reveal);
  }

  function closeMenu(focusTrigger) {
    if (!open && !pop.classList.contains("is-open")) return;
    setOpen(false);
    if (focusTrigger) trigger.focus();
  }

  function focusItem(index) {
    if (!items.length) return;
    var next = (index + items.length) % items.length;
    items[next].focus();
  }

  trigger.addEventListener("click", function (event) {
    if (open) closeMenu(false);
    else openMenu(event);
  });

  trigger.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) openMenu(event, 0);
      else focusItem(0);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      closeMenu(true);
    }
  });

  items.forEach(function (item, index) {
    item.addEventListener("click", function () {
      say("Você escolheu " + item.textContent.trim() + ".");
      closeMenu(true);
    });
    item.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        focusItem(index + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        focusItem(index - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        focusItem(0);
      } else if (event.key === "End") {
        event.preventDefault();
        focusItem(items.length - 1);
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
      }
    });
  });

  document.addEventListener("pointerdown", function (event) {
    if (!open) return;
    if (wrap.contains(event.target)) return;
    closeMenu(false);
  });

  setOpen(false);
})();
