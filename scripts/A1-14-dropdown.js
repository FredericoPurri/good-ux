/* ============================================================
   A1-14 · Dropdown
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="dropdown"]
   Arquivos: styles/A1-14-dropdown.css + scripts/A1-14-dropdown.js
   HTML: <section id="dropdown"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-14-dropdown.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="dropdown"]
   A lista substitui o valor do campo. Não dispara ação.
   Setas movem o foco entre as opções. Enter escolhe.
   Letras pulam para a opção que começa com o que foi
   digitado, numa janela de 500 ms.
   Clique fora fecha e não muda o valor.
   Fechar espera o box subir. O hidden só entra no fim.

   O QUE É E QUANDO USAR
   - Descrição: O campo mostra o substantivo escolhido. A lista tem a mesma largura e um visto no item atual.
   - Objetivo: Oferecer um seletor customizado de valor único com abertura suave, navegação completa por teclado e busca rápida por digitação (typeahead).
   - Casos de utilização:
     - Campos de formulário que escolhem uma opção de uma lista curta/média e exibem o valor selecionado no botão.
     - Substituição estilizada de <select> quando é preciso controle total sobre tipografia e animação.
     - Quando não usar: Ações/comandos (use origin-aware-menu A1-07) ou seleção múltipla com pastilhas (use select-modes A1-16).

   COMPORTAMENTO
   - Funcionamento:
     - Abertura (click, ArrowDown, ArrowUp, Enter, Space no botão): aplica .is-open, aria-expanded="true", aria-hidden="false" e foca a opção atualmente selecionada.
     - Navegação (keydown na lista): ArrowDown/ArrowUp movem o foco, Home/End saltam aos extremos, Enter/Space escolhem, Escape fecha devolvendo foco ao botão.
     - Typeahead (typeahead(char)): acumula letras digitadas numa janela curta (resetada por bufferTimer) e pula para a primeira opção cujo texto começa com o buffer.
     - Fechamento (setOpen(false)): aplica .is-closing com closeTimer antes de esconder completamente.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Fechado | aria-expanded="false", aria-hidden="true" | Lista oculta, botão mostra o valor escolhido em [data-dd-value]. |
   | Aberto | .is-open em [data-dd] + aria-expanded="true" | Listbox visível abaixo do campo com opção ativa focada. |
   | Fechando | .is-closing em [data-dd] | Transição curta de recolhimento antes de zerar visibilidade. |

   - Eventos: click, keydown, pointerdown — registrados no escopo de [data-pattern="dropdown"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: Fechado, o campo parece uma pilha. Ao abrir, o box desce e os itens deslizam para baixo, um depois do outro. Escolher, clicar fora ou Escape sobe o box e amontoa a pilha antes de esconder. Setas entram na lista. Enter e Space escolhem. As primeiras letras pulam para o item, numa janela de 500 ms. O menu de verbos, que nasce no clique, é o gesto A1-07.
   - Transições: transition: box-shadow 220ms ease;; transition: rotate 180ms ease, translate 180ms ease;; transition: clip-path 320ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: none;
   - Lógica / Pseudocódigo real:

       choose(option):
       options.forEach(o => o.setAttribute("aria-selected", o === option))
       valueEl.textContent = option.textContent
       setOpen(false); button.focus()

       typeahead(char):
       buffer += char.toLowerCase()
       clearTimeout(bufferTimer); bufferTimer = setTimeout(() => buffer = "", 500)
       match = options.find(o => o.textContent.toLowerCase().startsWith(buffer))
       if match: match.focus()

   - Regras:
     - Sempre existe exatamente uma opção com aria-selected="true".
     - O campo substitui valor — nunca dispara ação destrutiva.
     - Ao fechar por escolha ou Escape, o foco retorna a [data-dd-button].
   - Exceções:
     - Clique fora (pointerdown no documento): fecha sem roubar foco.
     - Reduced motion: abre/fecha sem atraso de closeTimer.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <strong>, <span>, <ul>, <li>.
   - ARIA: Papéis: role="listbox", role="option". Atributos: aria-haspopup, aria-expanded, aria-controls, aria-labelledby, aria-hidden, aria-selected.
   - Teclado: Teclas tratadas explicitamente no JS: ArrowDown, ArrowUp, Escape, Home, End, Enter, Space (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-selected, aria-expanded) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="dropdown"] .dd__chev, [data-pattern="dropdown"] .dd__button, [data-pattern="dropdown"] .dd__list, [data-pattern="dropdown"] .dd__list li { transition: none; } [data-pattern="dropdown"] .dd__list li { opacity: 1; translate: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-14-dropdown.css
     - scripts/A1-14-dropdown.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --dd-ink | var(--ink, #1c1714) | [data-pattern="dropdown"] |
   | --dd-soft | var(--ink-soft, #5e564e) | [data-pattern="dropdown"] |
   | --dd-muted | var(--muted, #8a8178) | [data-pattern="dropdown"] |
   | --dd-paper | var(--white, #fffcf7) | [data-pattern="dropdown"] |

   - Instalação:
     1. Copie styles/A1-14-dropdown.css e scripts/A1-14-dropdown.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-14-dropdown.css"> e <script src="scripts/A1-14-dropdown.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="dropdown">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="dropdown"] (e em html.is-dark [data-pattern="dropdown"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="dropdown"], os atributos data-* usados pelo JS (data-pattern, data-dd, data-dd-button, data-dd-value, data-dd-list, data-dd-status) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Usar role="menu" para um seletor de valor (seletor de valor é role="listbox" + role="option").
     - Esquecer o typeahead por letras digitadas.
   - Implementações incorretas:
     - Não fechar a lista ao clicar fora.
     - Deixar aria-hidden="false" na lista recolhida permitindo tabulação invisível.
   - Comportamentos a preservar:
     - Typeahead com buffer temporizado.
     - Foco automático na opção selecionada ao abrir.
   - Limitações:
     - Não possui busca por substring (para busca livre use search-expand A1-08).
     - Seleção única; para múltipla use select-modes A1-16.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="dropdown"]');
  if (!root) return;

  var wrap = root.querySelector("[data-dd]");
  var button = root.querySelector("[data-dd-button]");
  var value = root.querySelector("[data-dd-value]");
  var list = root.querySelector("[data-dd-list]");
  var cue = root.querySelector("[data-dd-status]");
  if (!wrap || !button || !value || !list) return;

  var options = Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
  var open = false;
  var buffer = "";
  var bufferTimer = 0;

  function selectedIndex() {
    var index = options.findIndex(function (option) {
      return option.getAttribute("aria-selected") === "true";
    });
    return index < 0 ? 0 : index;
  }

  var closeTimer = 0;

  function setOpen(next) {
    window.clearTimeout(closeTimer);
    if (next) {
      var wasClosing = wrap.classList.contains("is-closing");
      wrap.classList.remove("is-closing");
      list.hidden = false;
      if (!wasClosing) void list.offsetWidth;
      open = true;
      wrap.classList.add("is-open");
      button.setAttribute("aria-expanded", "true");
      return;
    }
    if (!open) return;
    open = false;
    button.setAttribute("aria-expanded", "false");
    wrap.classList.remove("is-open");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      list.hidden = true;
      return;
    }
    wrap.classList.add("is-closing");
    closeTimer = window.setTimeout(function () {
      wrap.classList.remove("is-closing");
      list.hidden = true;
    }, 440);
  }

  function choose(option) {
    options.forEach(function (item) {
      item.setAttribute("aria-selected", item === option ? "true" : "false");
    });
    value.textContent = option.textContent.trim();
    if (cue) cue.textContent = "Lugar: " + value.textContent + ".";
    setOpen(false);
    button.focus();
  }

  function focusAt(index) {
    var next = (index + options.length) % options.length;
    options[next].focus();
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

  document.addEventListener("pointerdown", function (event) {
    if (!open) return;
    if (wrap.contains(event.target)) return;
    setOpen(false);
  });

  setOpen(false);
})();
