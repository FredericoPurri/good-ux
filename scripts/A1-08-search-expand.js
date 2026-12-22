/* ============================================================
   A1-08 · Search expand
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="search-expand"]
   Arquivos: styles/A1-08-search-expand.css + scripts/A1-08-search-expand.js
   HTML: <section id="search-expand"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-08-search-expand.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="search-expand"]
   .is-open na form. O ícone tem aria-expanded.
   O X limpa o texto e devolve a lista. A busca continua aberta.
   Escape faz o mesmo; Escape de novo recolhe, se estiver vazio.
   Clique fora recolhe só quando o campo está vazio.
   O filtro é local, nos data-label. O recorte do <mark>
   usa nós de texto, nunca innerHTML da consulta.
   Setas movem aria-selected. Enter escolhe.
   Num produto, ligue também aria-activedescendant.

   O QUE É E QUANDO USAR
   - Descrição: O campo cresce a partir do ícone, para a direita. A lista filtra os gestos daqui.
   - Objetivo: Manter a busca compacta como um ícone quando inativa e expandi-la suavemente em campo com filtragem instantânea, destaque de trecho e navegação por teclado.
   - Casos de utilização:
     - Barras de ferramentas e cabeçalhos de aplicação onde espaço horizontal é precioso.
     - Busca rápida local com lista filtrável de resultados e destaque do termo.
     - Quando não usar: Quando a busca é o elemento central permanente da página (mantenha o input sempre expandido).

   COMPORTAMENTO
   - Funcionamento:
     - Abertura (click em [data-sx-open]): aplica .is-open em [data-sx], aria-expanded="true", foca [data-sx-input] e executa filter().
     - Filtragem (input): normaliza com fold(value) (sem acentos, minúsculas), filtra opções por data-label, destaca o trecho casado usando nós DOM seguros (<mark> criado via createElement, nunca innerHTML cru) e alterna [data-sx-empty] se count === 0.
     - Navegação (keydown): ArrowDown/ArrowUp movem o cursor entre opções visíveis; Enter (via submit) escolhe a opção sob o cursor ou a primeira visível.
     - Duplo Escape: 1º Escape com texto limpa o campo (como [data-sx-clear]) mantendo aberto; 2º Escape com campo vazio recolhe .is-open. Clique fora (pointerdown) também recolhe.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Recolhido | aria-expanded="false" (sem .is-open) | Apenas o botão lupa visível; input e lista recolhidos. |
   | Expandido | .is-open em [data-sx] + aria-expanded="true" | Campo expande horizontalmente; lista filtrada fica acessível. |
   | Sem resultados | [data-sx-empty] visível (hidden = false) | Exibe mensagem de nenhum resultado para o termo digitado. |

   - Eventos: click, submit, input, keydown, pointerdown — registrados no escopo de [data-pattern="search-expand"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: A form vai de 52 px até 100% do demo. O X limpa o texto e devolve a lista, com a busca aberta. Escape faz o mesmo; Escape de novo recolhe. Clique fora só recolhe se o campo estiver vazio. O <mark> é feito com nós de texto.
   - Transições: transition: width 480ms cubic-bezier(0.2, 0.85, 0.2, 1), background-color 240ms ease, color 240ms ease, box-shadow 240ms ease;; transition: opacity 180ms ease 140ms;; transition: none;
   - Lógica / Pseudocódigo real:

       fold(s) = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
       onInput():
       q = fold(input.value.trim())
       for each option:
       match = fold(option.dataset.label).includes(q)
       option.hidden = !match
       if match: paintMarkSafely(option, q) // createElement("mark"), sem innerHTML
       empty.hidden = visibleCount > 0

       onEscape():
       if input.value: wipe() // limpa e continua aberto
       else: close()          // recolhe .is-open

   - Regras:
     - Nunca usa innerHTML para destacar o termo digitado — cria nós de texto e <mark> com textContent.
     - A busca ignora acentos e caixa via normalize('NFD').
     - Escape com texto limpa sem fechar; Escape vazio fecha.
   - Exceções:
     - Lista vazia: exibe [data-sx-empty] e anuncia no [data-sx-status].
     - Reduced motion: CSS remove transições de largura/opacidade (rmJS: false, tratado integralmente em CSS).

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <form>, <button>, <svg>, <circle>, <path>, <input>, <ul>, <li>.
   - ARIA: Papéis: role="search", role="listbox", role="option". Atributos: aria-expanded, aria-label, aria-hidden, aria-selected, aria-activedescendant.
   - Teclado: Teclas tratadas explicitamente no JS: Escape, ArrowDown, ArrowUp (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-expanded, aria-selected, aria-activedescendant, aria-label) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="search-expand"] .sx, [data-pattern="search-expand"] .sx__input { transition: none; } }
     - JS: Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por @media (prefers-reduced-motion: reduce).

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-08-search-expand.css
     - scripts/A1-08-search-expand.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --sx-ink | var(--ink, #1c1714) | [data-pattern="search-expand"] |
   | --sx-paper | var(--white, #fffcf7) | [data-pattern="search-expand"] |
   | --sx-soft | var(--ink-soft, #5e564e) | [data-pattern="search-expand"] |
   | --sx-mark | #f0cfc6 | [data-pattern="search-expand"] |

   - Instalação:
     1. Copie styles/A1-08-search-expand.css e scripts/A1-08-search-expand.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-08-search-expand.css"> e <script src="scripts/A1-08-search-expand.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="search-expand">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="search-expand"] (e em html.is-dark [data-pattern="search-expand"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="search-expand"], os atributos data-* usados pelo JS (data-pattern, data-label, data-sx, data-sx-open, data-sx-input, data-sx-clear, data-sx-list, data-sx-empty, data-sx-status) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Usar innerHTML para inserir <mark> — abre brecha de XSS se o termo vier do usuário.
     - Fechar a busca no primeiro Escape quando o usuário só queria limpar o texto.
   - Implementações incorretas:
     - Fazer busca sensível a acentos (cafe não encontra Café).
     - Esquecer role="search" no <form>.
   - Comportamentos a preservar:
     - Normalização NFD para busca acento-insensível.
     - Semântica de dois estágios do Escape (limpar → recolher).
   - Limitações:
     - Filtragem estritamente local nos botões já renderizados em [data-sx-list].
     - Em telas muito estreitas, a largura expandida deve respeitar max-width: 100%.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="search-expand"]');
  if (!root) return;

  var form = root.querySelector("[data-sx]");
  var icon = root.querySelector("[data-sx-open]");
  var input = root.querySelector("[data-sx-input]");
  var clear = root.querySelector("[data-sx-clear]");
  var list = root.querySelector("[data-sx-list]");
  var empty = root.querySelector("[data-sx-empty]");
  var cue = root.querySelector("[data-sx-status]");
  if (!form || !icon || !input || !list) return;

  var options = Array.prototype.slice.call(list.querySelectorAll("[data-label]"));
  var cursor = -1;

  function fold(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function paint(button, query) {
    var label = button.dataset.label || "";
    button.textContent = "";
    if (!query) {
      button.textContent = label;
      return;
    }
    var folded = fold(label);
    var at = folded.indexOf(query);
    if (at < 0 || folded.length !== label.length) {
      button.textContent = label;
      return;
    }
    button.appendChild(document.createTextNode(label.slice(0, at)));
    var mark = document.createElement("mark");
    mark.textContent = label.slice(at, at + query.length);
    button.appendChild(mark);
    button.appendChild(document.createTextNode(label.slice(at + query.length)));
  }

  function visible() {
    return options.filter(function (button) {
      return !button.parentElement.hidden;
    });
  }

  function setCursor(index) {
    var shown = visible();
    shown.forEach(function (button) {
      button.setAttribute("aria-selected", "false");
    });
    if (!shown.length) {
      cursor = -1;
      return;
    }
    cursor = (index + shown.length) % shown.length;
    shown[cursor].setAttribute("aria-selected", "true");
  }

  function filter() {
    var query = fold(input.value.trim());
    var count = 0;
    options.forEach(function (button) {
      var match = !query || fold(button.dataset.label || "").indexOf(query) !== -1;
      button.parentElement.hidden = !match;
      if (match) count += 1;
      paint(button, query);
    });
    if (empty) empty.hidden = count !== 0;
    if (clear) clear.hidden = !form.classList.contains("is-open") || !query;
    cursor = -1;
    if (!form.classList.contains("is-open")) return;
    if (!query) {
      var total = options.length;
      say(total + (total === 1 ? " gesto. Digite para filtrar." : " gestos. Digite para filtrar."));
    }
    else if (!count) say("Nenhum gesto com esse nome.");
    else say(count + (count > 1 ? " gestos encontrados." : " gesto encontrado."));
  }

  function open() {
    form.classList.add("is-open");
    icon.setAttribute("aria-expanded", "true");
    icon.setAttribute("aria-label", "Recolher busca");
    input.tabIndex = 0;
    list.hidden = false;
    filter();
    input.focus();
  }

  function close() {
    form.classList.remove("is-open");
    icon.setAttribute("aria-expanded", "false");
    icon.setAttribute("aria-label", "Abrir busca");
    input.tabIndex = -1;
    list.hidden = true;
    if (clear) clear.hidden = true;
    say("A busca está recolhida.");
  }

  function wipe() {
    input.value = "";
    filter();
    input.focus();
  }

  function choose(button) {
    input.value = button.dataset.label || "";
    filter();
    say("Escolheu " + input.value + ".");
  }

  icon.addEventListener("click", function () {
    if (form.classList.contains("is-open")) close();
    else open();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var shown = visible();
    var chosen = shown[cursor] || shown[0];
    if (chosen) choose(chosen);
  });

  input.addEventListener("input", filter);

  if (clear) {
    clear.addEventListener("click", wipe);
  }

  form.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    event.preventDefault();
    if (input.value) {
      wipe();
      return;
    }
    close();
    icon.focus();
  });

  input.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setCursor(cursor + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setCursor(cursor < 0 ? visible().length - 1 : cursor - 1);
    }
  });

  options.forEach(function (button) {
    button.addEventListener("click", function () {
      choose(button);
    });
  });

  document.addEventListener("pointerdown", function (event) {
    if (!form.classList.contains("is-open")) return;
    if (root.contains(event.target)) return;
    if (input.value.trim()) return;
    close();
  });

  input.tabIndex = -1;
  list.hidden = true;
})();
