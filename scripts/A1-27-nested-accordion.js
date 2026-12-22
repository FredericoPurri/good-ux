/* ============================================================
   A1-27 · Nested accordion
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Armadilha do [open] (React 19): mantenha data-na-open="true"|"false" e nunca troque pelo atributo HTML open numa <div> — no React 19, open={false} numa <div> ainda casa com o seletor CSS [open].
   Escopo: [data-pattern="nested-accordion"]
   Arquivos: styles/A1-27-nested-accordion.css + scripts/A1-27-nested-accordion.js
   HTML: <section id="nested-accordion"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-27-nested-accordion.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="nested-accordion"]
   data-na-open fica no item. Fechar o pai não mexe nisso.
   Abrir o pai não abre filho. Um só fecha os irmãos.
   Abrir tudo, o primeiro nível e fechar são comandos:
   eles escrevem o aberto, o clique seguinte é que obedece
   o modo. O painel fechado recebe inert.
   Reduced motion está no CSS. Aqui não há timer de altura.

   O QUE É E QUANDO USAR
   - Descrição: O pai abre e fecha. O que estava aberto por dentro espera, e volta junto.
   - Objetivo: Organizar seções hierárquicas aninhadas em múltiplos níveis com animação suave de altura, preservando o estado interno dos filhos quando o pai fecha e suportando modo único ou múltiplo.
   - Casos de utilização:
     - FAQs estruturadas, menus de documentação, árvores de configurações ou catálogos com subgrupos.
     - Interfaces onde o usuário precisa abrir tudo, abrir apenas o 1º nível ou fechar tudo de uma vez.
     - Quando não usar: Navegação de caminho atual (use breadcrumb-morph A1-29) ou rolagem contínua de documento (use scrollspy A1-31).

   COMPORTAMENTO
   - Funcionamento:
     - Toggle (toggle(item)): alterna data-na-open no item clicado; no modo 'Um só', fecha os irmãos do mesmo nível (siblings(item)) sem apagar o data-na-open interno de filhos aninhados.
     - Preservação de filhos: fechar um pai NÃO altera data-na-open dos filhos, e abrir o pai NÃO força filhos fechados a abrir.
     - Ações em lote (run(act)): abrir tudo, apenas profundidade 1 (depth(item)) ou fechar tudo.
     - Teclado (keydown): ArrowDown/ArrowUp movem o foco entre triggers visíveis.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Item aberto | data-na-open="true" + aria-expanded="true" | Painel expandido (grid-template-rows: 1fr), chevron rotacionado. |
   | Item fechado | data-na-open="false" + aria-expanded="false" | Painel recolhido (grid-template-rows: 0fr), filhos preservam seus próprios data-na-open. |
   | Modo Único vs Múltiplo | aria-pressed="true" em [data-na-mode] | No modo único, abrir um item fecha os irmãos diretos. |

   - Eventos: click, keydown — registrados no escopo de [data-pattern="nested-accordion"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: A altura vai de 0fr a 1fr. Não há altura marcada. O chevron gira e o miolo aparece. Fechar o pai não apaga o aberto dos filhos. Abrir o pai não abre os filhos. Um só fecha o irmão do mesmo grupo e deixa os netos guardados. Abrir tudo, só o primeiro nível e fechar escrevem o estado na hora. O painel fechado fica inert. O número conta os acordeões por dentro. Pendente e pronto são palavra, não só cor.
   - Transições: transition: rotate 280ms ease;; transition: grid-template-rows 320ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: opacity 160ms ease;; transition: opacity 220ms ease 80ms;; transition: none;
   - Lógica / Pseudocódigo real:

       toggle(item):
       next = !isOpen(item)
       if next && mode === "single":
       siblings(item).forEach(s => setOpen(s, false))
       setOpen(item, next) // nunca altera data-na-open dos filhos!
       paint(item); say()

   - Regras:
     - Fechar o pai nunca zera data-na-open dos filhos; ao reabrir o pai, os filhos voltam como estavam.
     - Abrir o pai nunca abre filhos que estavam fechados.
     - Painéis usam role="region" ligado ao trigger via aria-labelledby e aria-controls.
   - Exceções:
     - Reduced motion: tratado no CSS (@media (prefers-reduced-motion: reduce) remove transições de grid/chevron).

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>, <ul>, <li>, <table>, <tbody>, <tr>, <th>, <td>.
   - ARIA: Papéis: role="group", role="region". Atributos: aria-label, aria-pressed, aria-expanded, aria-controls, aria-hidden, aria-labelledby.
   - Teclado: Teclas tratadas explicitamente no JS: ArrowDown, ArrowUp (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-expanded, aria-pressed) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="nested-accordion"] .na__panel, [data-pattern="nested-accordion"] .na__chev, [data-pattern="nested-accordion"] .na__body { transition: none; } }
     - JS: Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por @media (prefers-reduced-motion: reduce).

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-27-nested-accordion.css
     - scripts/A1-27-nested-accordion.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --na-ink | var(--ink, #1c1714) | [data-pattern="nested-accordion"] |
   | --na-soft | var(--ink-soft, #5e564e) | [data-pattern="nested-accordion"] |
   | --na-muted | var(--muted, #8a8178) | [data-pattern="nested-accordion"] |
   | --na-paper | var(--white, #fffcf7) | [data-pattern="nested-accordion"] |
   | --na-line | var(--line, rgba(28, 23, 20, 0.12)) | [data-pattern="nested-accordion"] |
   | --na-mark | var(--terracotta, #c24b32) | [data-pattern="nested-accordion"] |
   | --na-ok | var(--pine, #1e4a42) | [data-pattern="nested-accordion"] |

   - Instalação:
     1. Copie styles/A1-27-nested-accordion.css e scripts/A1-27-nested-accordion.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-27-nested-accordion.css"> e <script src="scripts/A1-27-nested-accordion.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="nested-accordion">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="nested-accordion"] (e em html.is-dark [data-pattern="nested-accordion"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="nested-accordion"], os atributos data-* usados pelo JS (data-pattern, data-na-open, data-na, data-na-cue, data-na-item, data-na-current, data-na-mode, data-na-act) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Usar querySelector('.na__trigger') dentro de um item pai sem limitar ao filho direto (childPart), atingindo triggers dos netos.
     - Zerar todos os filhos recursivamente ao fechar o pai.
   - Implementações incorretas:
     - Usar max-height: 9999px (cria atraso perceptível ao fechar painéis curtos).
   - Comportamentos a preservar:
     - Isolamento de estado por nível (childPart, siblings, depth).
     - Ações em lote + alternância de modo único/múltiplo.
   - Limitações:
     - A árvore é estática no HTML inicial.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="nested-accordion"]');
  if (!root) return;

  var tree = root.querySelector("[data-na]");
  var cue = root.querySelector("[data-na-cue]");
  if (!tree) return;

  var mode = "many";

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function items() {
    return Array.prototype.slice.call(tree.querySelectorAll("[data-na-item]"));
  }

  function childPart(item, className) {
    var i;
    for (i = 0; i < item.children.length; i++) {
      if (item.children[i].classList.contains(className)) return item.children[i];
    }
    return null;
  }

  function titleOf(item) {
    var head = childPart(item, "na__head");
    var title = head ? head.querySelector(".na__title") : null;
    return title ? title.textContent : "";
  }

  function isOpen(item) {
    return item.getAttribute("data-na-open") === "true";
  }

  function keptInside(item) {
    var panel = childPart(item, "na__panel");
    if (!panel) return false;
    var nested = panel.querySelectorAll("[data-na-item]");
    var i;
    for (i = 0; i < nested.length; i++) {
      if (isOpen(nested[i])) return true;
    }
    return false;
  }

  function paint(item) {
    var open = isOpen(item);
    var head = childPart(item, "na__head");
    var panel = childPart(item, "na__panel");
    var button = head ? head.querySelector(".na__trigger") : null;
    if (button) button.setAttribute("aria-expanded", open ? "true" : "false");
    if (!panel) return;
    if (open) panel.removeAttribute("inert");
    else panel.setAttribute("inert", "");
  }

  function setOpen(item, open) {
    item.setAttribute("data-na-open", open ? "true" : "false");
    paint(item);
  }

  function siblings(item) {
    var parent = item.parentElement;
    if (!parent) return [];
    return Array.prototype.filter.call(parent.children, function (el) {
      return el !== item && el.hasAttribute("data-na-item");
    });
  }

  function depth(item) {
    var count = 0;
    var parent = item.parentElement;
    while (parent && parent !== tree) {
      if (parent.hasAttribute("data-na-item")) count += 1;
      parent = parent.parentElement;
    }
    return count;
  }

  function toggle(item) {
    var name = titleOf(item);
    if (isOpen(item)) {
      setOpen(item, false);
      say(keptInside(item) ? name + " fechou. O que estava aberto por dentro continua." : name + " fechou.");
      return;
    }
    var shut = false;
    if (mode === "one") {
      siblings(item).forEach(function (sib) {
        if (!isOpen(sib)) return;
        setOpen(sib, false);
        shut = true;
      });
    }
    setOpen(item, true);
    if (shut) say(name + " abriu. O irmão fechou, e o de dentro dele ficou guardado.");
    else if (keptInside(item)) say(name + " abriu. O que já estava aberto por dentro voltou junto.");
    else say(name + " abriu.");
  }

  function eachGroup(fn) {
    var seen = [];
    items().forEach(function (item) {
      var parent = item.parentElement;
      if (!parent || seen.indexOf(parent) !== -1) return;
      seen.push(parent);
      fn(Array.prototype.filter.call(parent.children, function (el) {
        return el.hasAttribute("data-na-item");
      }));
    });
  }

  function setMode(next) {
    if (next !== "one" && next !== "many") return;
    mode = next;
    tree.setAttribute("data-na-current", next);
    Array.prototype.forEach.call(tree.querySelectorAll("[data-na-mode]"), function (button) {
      if (!button.hasAttribute("data-na-mode") || button === tree) return;
      button.setAttribute("aria-pressed", button.getAttribute("data-na-mode") === next ? "true" : "false");
    });
    if (next === "one") {
      eachGroup(function (group) {
        var seenOpen = false;
        group.forEach(function (item) {
          if (!isOpen(item)) return;
          if (seenOpen) setOpen(item, false);
          else seenOpen = true;
        });
      });
      say("Um só por grupo. Ficou o primeiro que já estava aberto.");
      return;
    }
    say("Vários podem ficar abertos.");
  }

  function run(act) {
    if (act === "all") {
      items().forEach(function (item) { setOpen(item, true); });
      say("Tudo aberto. No modo um só, o próximo clique fecha o irmão.");
      return;
    }
    if (act === "first") {
      items().forEach(function (item) { setOpen(item, depth(item) === 0); });
      say("Só o primeiro nível. O de dentro fechou.");
      return;
    }
    if (act === "none") {
      items().forEach(function (item) { setOpen(item, false); });
      say("Tudo fechado.");
    }
  }

  tree.addEventListener("click", function (event) {
    var modeButton = event.target.closest("[data-na-mode]");
    if (modeButton && tree.contains(modeButton) && modeButton !== tree) {
      setMode(modeButton.getAttribute("data-na-mode"));
      return;
    }
    var act = event.target.closest("[data-na-act]");
    if (act && tree.contains(act)) {
      run(act.getAttribute("data-na-act"));
      return;
    }
    var button = event.target.closest(".na__trigger");
    if (!button || !tree.contains(button)) return;
    var item = button.parentElement && button.parentElement.parentElement;
    if (!item || !item.hasAttribute("data-na-item")) return;
    toggle(item);
  });

  tree.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    var button = event.target.closest ? event.target.closest(".na__trigger") : null;
    if (!button) return;
    var list = Array.prototype.filter.call(tree.querySelectorAll(".na__trigger"), function (node) {
      return !node.closest("[inert]");
    });
    var index = list.indexOf(button);
    if (index < 0) return;
    var next = index + (event.key === "ArrowDown" ? 1 : -1);
    if (next < 0 || next >= list.length) return;
    event.preventDefault();
    list[next].focus();
  });

  items().forEach(paint);
})();
