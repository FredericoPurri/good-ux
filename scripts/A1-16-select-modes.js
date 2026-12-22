/* ============================================================
   A1-16 · Select modes
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="select-modes"]
   Arquivos: styles/A1-16-select-modes.css + scripts/A1-16-select-modes.js
   HTML: <section id="select-modes"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-16-select-modes.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="select-modes"]
   Simples: a escolha substitui o texto e a lista fecha.
   Múltiplo: cada clique soma ou tira, a lista fica, o
   campo ganha uma pastilha. O × da pastilha tira sem
   fechar. Trocar para simples guarda só o primeiro.
   Clique fora e Escape fecham nos dois modos.
   O box desce e sobe como no A1-14. O hidden espera o fim.
   No múltiplo, escolher não fecha.

   O QUE É E QUANDO USAR
   - Descrição: O mesmo campo aceita um item ou vários. No simples a lista fecha. No múltiplo ela soma pastilhas e continua aberta.
   - Objetivo: Unificar seleção simples e seleção múltipla com pastilhas removíveis no mesmo padrão de listbox acessível, mantendo navegação por teclado e typeahead.
   - Casos de utilização:
     - Filtros de tags, categorias ou responsáveis onde o produto pode operar em modo único ou múltiplo.
     - Formulários que precisam mostrar escolhas múltiplas como chips removíveis sem fechar a lista.
     - Quando não usar: Quando apenas seleção simples é necessária (use dropdown A1-14, mais enxuto).

   COMPORTAMENTO
   - Funcionamento:
     - Troca de modo (setMode(next)): alterna .is-single/.is-multi, atualiza aria-multiselectable na lista e repinta valor/pastilhas.
     - Escolha simples (choose(option) em .is-single): marca apenas a opção clicada, atualiza [data-sm-value] e fecha a lista.
     - Escolha múltipla (choose(option) em .is-multi): alterna aria-selected da opção, mantém a lista aberta, redesenha pastilhas via paintChips(names) (cada pastilha tem botão × que remove sem fechar a lista).
     - Teclado: setas, Home/End, Enter/Space, Escape e typeahead(char) com bufferTimer.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Modo Simples | .is-single + aria-multiselectable="false" | Escolher uma opção substitui [data-sm-value] e fecha a lista. |
   | Modo Múltiplo | .is-multi + aria-multiselectable="true" | Escolher alterna opções mantendo a lista aberta; pastilhas aparecem em [data-sm-chips]. |
   | Preenchido | .is-filled em [data-sm] | Indica ao menos uma escolha ativa (tira cor de placeholder). |
   | Aberto / Fechando | .is-open / .is-closing | Controla exibição e saída suave da listbox. |

   - Eventos: click, keydown, pointerdown — registrados no escopo de [data-pattern="select-modes"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: No simples, a escolha substitui o texto e a lista fecha. No múltiplo, cada clique soma ou tira, a lista fica aberta e o campo mostra a pastilha. O × tira sem fechar. Trocar para simples guarda só o primeiro. Clique fora e Escape fecham nos dois. O box desce ao abrir e sobe ao fechar, como no gesto A1-14.
   - Transições: transition: rotate 180ms ease, translate 180ms ease;; transition: clip-path 320ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: none;
   - Lógica / Pseudocódigo real:

       choose(opt):
       if mode === "single":
       clearOthers(); opt.ariaSelected = "true"
       setOpen(false)
       else:
       opt.ariaSelected = String(opt.ariaSelected !== "true")
       paintChips(picked()) // cria botões × com createElement
       root.classList.toggle("is-filled", picked().length > 0)
       say()

   - Regras:
     - Clicar no × de uma pastilha chama stopPropagation() para remover a opção sem fechar ou reabrir a lista indevidamente.
     - Pastilhas são construídas com document.createElement e textContent (sem innerHTML).
     - aria-multiselectable sempre reflete o modo ativo.
   - Exceções:
     - Desmarcar todas as opções no modo múltiplo: remove .is-filled e volta ao texto placeholder.
     - Reduced motion: abre/fecha sem atraso.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>, <ul>, <li>.
   - ARIA: Papéis: role="tablist", role="tab", role="listbox", role="option". Atributos: aria-label, aria-selected, aria-haspopup, aria-expanded, aria-controls, aria-hidden, aria-labelledby, aria-multiselectable.
   - Teclado: Teclas tratadas explicitamente no JS: ArrowDown, ArrowUp, Escape, Home, End, Enter, Space, ArrowRight, ArrowLeft (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-selected, aria-label, aria-hidden, aria-expanded, aria-multiselectable) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="select-modes"] .sm__chev, [data-pattern="select-modes"] .sm__list, [data-pattern="select-modes"] .sm__list li { transition: none; } [data-pattern="select-modes"] .sm__list li { opacity: 1; translate: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-16-select-modes.css
     - scripts/A1-16-select-modes.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --sm-ink | var(--ink, #1c1714) | [data-pattern="select-modes"] |
   | --sm-soft | var(--ink-soft, #5e564e) | [data-pattern="select-modes"] |
   | --sm-muted | var(--muted, #8a8178) | [data-pattern="select-modes"] |
   | --sm-paper | var(--white, #fffcf7) | [data-pattern="select-modes"] |

   - Instalação:
     1. Copie styles/A1-16-select-modes.css e scripts/A1-16-select-modes.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-16-select-modes.css"> e <script src="scripts/A1-16-select-modes.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="select-modes">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="select-modes"] (e em html.is-dark [data-pattern="select-modes"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="select-modes"], os atributos data-* usados pelo JS (data-pattern, data-sm, data-sm-button, data-sm-value, data-sm-list, data-sm-chips, data-sm-status, data-sm-mode) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Fechar a lista após cada clique no modo múltiplo, obrigando o usuário a reabrir N vezes.
     - Deixar o clique no × da pastilha borbulhar até o botão principal do select.
   - Implementações incorretas:
     - Renderizar pastilhas como <span> clicável em vez de <button> acessível com rótulo de remoção.
   - Comportamentos a preservar:
     - Diferença clara de comportamento: simples fecha ao escolher, múltiplo permanece aberto e gera pastilhas.
     - Typeahead e navegação completa por teclado em ambos os modos.
   - Limitações:
     - Lista fixa em HTML; para busca textual livre em listas grandes, combinar com search-expand A1-08.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="select-modes"]');
  if (!root) return;

  var box = root.querySelector("[data-sm]");
  var button = root.querySelector("[data-sm-button]");
  var value = root.querySelector("[data-sm-value]");
  var list = root.querySelector("[data-sm-list]");
  var chips = root.querySelector("[data-sm-chips]");
  var cue = root.querySelector("[data-sm-status]");
  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-sm-mode]"));
  if (!box || !button || !value || !list || !chips || !tabs.length) return;

  var options = Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
  var mode = "single";
  var open = false;
  var buffer = "";
  var bufferTimer = 0;
  var closeTimer = 0;

  function picked() {
    return options.filter(function (option) {
      return option.getAttribute("aria-selected") === "true";
    });
  }

  function paintChips(names) {
    chips.textContent = "";
    if (mode !== "multi") return;
    names.forEach(function (name) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "sm__chip";
      chip.setAttribute("aria-label", "Tirar " + name);
      var label = document.createElement("span");
      label.textContent = name;
      var mark = document.createElement("span");
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = "×";
      chip.appendChild(label);
      chip.appendChild(mark);
      chip.addEventListener("click", function () {
        options.forEach(function (option) {
          if (option.textContent.trim() === name) option.setAttribute("aria-selected", "false");
        });
        say();
      });
      chips.appendChild(chip);
    });
  }

  function say() {
    var names = picked().map(function (option) { return option.textContent.trim(); });
    var shown = names[0] || "Escolher";
    if (mode === "multi" && names.length) shown = names.join(", ");
    value.textContent = shown;
    box.classList.toggle("is-filled", mode === "multi" && names.length > 0);
    if (mode === "single") button.setAttribute("aria-label", "Na mesa, " + (names[0] || "nada escolhido"));
    else button.setAttribute("aria-label", names.length ? "Na mesa, " + names.join(", ") + ". Abrir a lista" : "Na mesa, nada escolhido. Abrir a lista");
    if (!cue) return;
    if (mode === "single") cue.textContent = names.length ? "Na mesa: " + names[0] + "." : "Um item. A lista fecha ao escolher.";
    else cue.textContent = names.length ? "Na mesa: " + names.join(", ") + "." : "Vários itens. A lista fica aberta.";
    paintChips(names);
  }

  function setOpen(next) {
    window.clearTimeout(closeTimer);
    if (next) {
      var wasClosing = box.classList.contains("is-closing");
      box.classList.remove("is-closing");
      list.hidden = false;
      if (!wasClosing) void list.offsetWidth;
      open = true;
      box.classList.add("is-open");
      button.setAttribute("aria-expanded", "true");
      return;
    }
    if (!open) return;
    open = false;
    button.setAttribute("aria-expanded", "false");
    box.classList.remove("is-open");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      list.hidden = true;
      return;
    }
    box.classList.add("is-closing");
    closeTimer = window.setTimeout(function () {
      box.classList.remove("is-closing");
      list.hidden = true;
    }, 480);
  }

  function focusAt(index) {
    options[(index + options.length) % options.length].focus();
  }

  function selectedIndex() {
    var index = options.findIndex(function (option) {
      return option.getAttribute("aria-selected") === "true";
    });
    return index < 0 ? 0 : index;
  }

  function choose(option) {
    if (mode === "single") {
      options.forEach(function (item) {
        item.setAttribute("aria-selected", item === option ? "true" : "false");
      });
      say();
      setOpen(false);
      button.focus();
      return;
    }
    var on = option.getAttribute("aria-selected") === "true";
    option.setAttribute("aria-selected", on ? "false" : "true");
    say();
  }

  function typeahead(char) {
    buffer += char.toLowerCase();
    window.clearTimeout(bufferTimer);
    bufferTimer = window.setTimeout(function () { buffer = ""; }, 500);
    var found = options.findIndex(function (option) {
      return option.textContent.trim().toLowerCase().indexOf(buffer) === 0;
    });
    if (found >= 0) focusAt(found);
  }

  function setMode(next) {
    mode = next;
    box.classList.toggle("is-single", next === "single");
    box.classList.toggle("is-multi", next === "multi");
    list.setAttribute("aria-multiselectable", next === "multi" ? "true" : "false");
    tabs.forEach(function (tab) {
      var on = tab.dataset.smMode === next;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
    if (next === "single") {
      var seen = false;
      options.forEach(function (option) {
        var on = option.getAttribute("aria-selected") === "true";
        if (on && !seen) seen = true;
        else if (on) option.setAttribute("aria-selected", "false");
      });
    }
    setOpen(false);
    say();
  }

  button.addEventListener("click", function () {
    if (open) setOpen(false);
    else {
      setOpen(true);
      focusAt(selectedIndex());
    }
  });

  button.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) setOpen(true);
      focusAt(event.key === "ArrowDown" ? selectedIndex() : selectedIndex() - 1);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  });

  options.forEach(function (option, index) {
    option.addEventListener("click", function () { choose(option); });
    option.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        focusAt(index + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        focusAt(index - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        focusAt(0);
      } else if (event.key === "End") {
        event.preventDefault();
        focusAt(options.length - 1);
      } else if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        button.focus();
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        choose(option);
      } else if (event.key.length === 1 && /\S/.test(event.key)) {
        typeahead(event.key);
      }
    });
  });

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { setMode(tab.dataset.smMode); });
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      var next = event.key === "ArrowRight" ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
      setMode(tabs[next].dataset.smMode);
      tabs[next].focus();
    });
  });

  document.addEventListener("pointerdown", function (event) {
    if (!open) return;
    if (box.contains(event.target)) return;
    setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && open) setOpen(false);
  });

  setMode("single");
})();
