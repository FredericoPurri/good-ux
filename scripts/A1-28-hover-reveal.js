/* ============================================================
   A1-28 · Hover reveal
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="hover-reveal"]
   Arquivos: styles/A1-28-hover-reveal.css + scripts/A1-28-hover-reveal.js
   HTML: <section id="hover-reveal"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-28-hover-reveal.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="hover-reveal"]
   Hover e foco revelam no CSS. O toque e o Enter
   prendem .is-on, para não depender do ponteiro fino.
   As ações ficam inert até a linha estar aberta.
   O clique no verbo só fala. A linha continua.

   O QUE É E QUANDO USAR
   - Descrição: O detalhe entra no item. A lista em volta fica no lugar.
   - Objetivo: Manter linhas de lista limpas em repouso e revelar ações secundárias no hover/foco (desktop) ou toque/Enter (touch e teclado), mantendo-as inert enquanto ocultas.
   - Casos de utilização:
     - Listas de arquivos, mensagens, contatos ou registros onde ações repetidas em todas as linhas poluiriam a leitura.
     - Tabelas ou feeds híbridos (desktop + touch) que exigem paridade de acesso.
     - Quando não usar: Ações primárias que precisam ser descobertas imediatamente sem exploração ou listas puramente touch com swipe (use swipe-actions A1-23).

   COMPORTAMENTO
   - Funcionamento:
     - Hover e foco (desktop): CSS revela [data-hr-acts] em :hover e :focus-within; JS sincroniza o atributo inert via paint(row) nos eventos mouseover, mouseout, focusin, focusout.
     - Toque e Enter: click em [data-hr-hit] prende .is-on na linha (fechando outras linhas presas), garantindo uso pleno em telas touch sem hover.
     - Teclado: ArrowDown/ArrowUp percorrem linhas; Escape fecha a linha aberta e devolve foco; clique fora (pointerdown) limpa .is-on.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Repouso | [data-hr-acts] com inert = true e aria-expanded="false" | Ações invisíveis e fora da ordem de tabulação. |
   | Revelada (hover/foco) | :hover / :focus-within + inert = false | Ações deslizam/aparecem e ficam clicáveis. |
   | Presa (toque/Enter) | .is-on em [data-hr-row] + aria-expanded="true" | Ações permanecem abertas mesmo sem ponteiro fino. |

   - Eventos: click, mouseover, mouseout, focusin, focusout, keydown, pointerdown — registrados no escopo de [data-pattern="hover-reveal"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: Três cortes no mesmo palco. Na linha, o meta já tem lugar e só aparece. Embaixo, a frase vai de 0fr a 1fr e as outras descem só isso. Nas ações, Ver, Editar e Excluir entram pela direita. Hover, foco ou toque. O toque prende .is-on. Tirar o ponteiro recolhe, se a linha não estiver presa. Escape solta. As ações nascem inert. O verbo só fala: a linha continua.
   - Transições: transition: background-color 180ms ease;; transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1), max-width 280ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: grid-template-rows 280ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: none;
   - Lógica / Pseudocódigo real:

       paint(row):
       open = row.classList.contains("is-on") || isHovered(row) || isFocusedWithin(row)
       acts.inert = !open
       hit.setAttribute("aria-expanded", String(open))

       onClick(hit):
       toggle .is-on (fecha outras linhas); paintAll()

   - Regras:
     - A barra [data-hr-acts] fica inert sempre que a linha não está aberta, impedindo cliques/tabs fantasmas.
     - Nunca depende exclusivamente de hover — toque e Enter prendem .is-on.
     - Tema escuro ajusta --hr-wash e sombra/borda da lista.
   - Exceções:
     - Reduced motion: tratado no CSS (@media (prefers-reduced-motion: reduce) desliga transições das ações).

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <ul>, <li>, <button>, <span>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-expanded, aria-controls.
   - Teclado: Teclas tratadas explicitamente no JS: Escape, ArrowDown, ArrowUp (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-expanded) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="hover-reveal"] .hr__row, [data-pattern="hover-reveal"] .hr__meta, [data-pattern="hover-reveal"] .hr__acts, [data-pattern="hover-reveal"] .hr__copy, [data-pattern="hover-reveal"] .hr__more { transition: none; } }
     - JS: Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por @media (prefers-reduced-motion: reduce).

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-28-hover-reveal.css
     - scripts/A1-28-hover-reveal.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --hr-ink | var(--ink, #1c1714) | [data-pattern="hover-reveal"] |
   | --hr-soft | var(--ink-soft, #5e564e) | [data-pattern="hover-reveal"] |
   | --hr-muted | var(--muted, #8a8178) | [data-pattern="hover-reveal"] |
   | --hr-paper | var(--white, #fffcf7) | [data-pattern="hover-reveal"] |
   | --hr-line | var(--line, rgba(28, 23, 20, 0.12)) | [data-pattern="hover-reveal"] |
   | --hr-mark | var(--terracotta, #c24b32) | [data-pattern="hover-reveal"] |
   | --hr-wash | rgba(28, 23, 20, 0.045) | [data-pattern="hover-reveal"] |
   | --hr-wash | rgba(244, 239, 232, 0.06) | html.is-dark [data-pattern="hover-reveal"] |

   - Instalação:
     1. Copie styles/A1-28-hover-reveal.css e scripts/A1-28-hover-reveal.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-28-hover-reveal.css"> e <script src="scripts/A1-28-hover-reveal.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="hover-reveal">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="hover-reveal"] (e em html.is-dark [data-pattern="hover-reveal"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="hover-reveal"], os atributos data-* usados pelo JS (data-pattern, data-hr-cue, data-hr-row, data-hr-kind, data-hr-hit, data-hr-acts, data-hr-act) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Esconder ações com opacity: 0 sem inert (ou visibility: hidden), deixando botões invisíveis na fila do Tab.
     - Ignorar dispositivos touch que não têm :hover contínuo.
   - Implementações incorretas:
     - Colocar ações críticas sem nenhum indicador de que a linha tem ações (o gatilho [data-hr-hit] com aria-expanded resolve).
   - Comportamentos a preservar:
     - Sincronia de inert com estado aberto.
     - Modo .is-on para touch e teclado + Escape para fechar.
   - Limitações:
     - Depende de suporte ao atributo inert (suportado em todos os navegadores modernos).

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="hover-reveal"]');
  if (!root) return;

  var cue = root.querySelector("[data-hr-cue]");

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function rows() {
    return Array.prototype.slice.call(root.querySelectorAll("[data-hr-row]"));
  }

  function titleOf(row) {
    var title = row.querySelector(".hr__title");
    return title ? title.textContent : "";
  }

  function kindOf(row) {
    var list = row.closest("[data-hr-kind]");
    return list ? list.getAttribute("data-hr-kind") : "";
  }

  function openNow(row) {
    return row.classList.contains("is-on") || row.matches(":hover") || row.contains(document.activeElement);
  }

  function paint(row) {
    var on = openNow(row);
    var hit = row.querySelector("[data-hr-hit]");
    if (hit) hit.setAttribute("aria-expanded", on ? "true" : "false");
    var acts = row.querySelector("[data-hr-acts]");
    if (!acts) return;
    if (on) acts.removeAttribute("inert");
    else if (!acts.contains(document.activeElement)) acts.setAttribute("inert", "");
  }

  function paintAll() {
    rows().forEach(paint);
  }

  function announce(row) {
    var name = titleOf(row);
    var kind = kindOf(row);
    if (kind === "inline") say(name + ". O detalhe entrou na mesma linha.");
    else if (kind === "below") say(name + ". A frase cresceu embaixo.");
    else say(name + ". Ver, editar e excluir.");
  }

  root.addEventListener("click", function (event) {
    var act = event.target.closest("[data-hr-act]");
    if (act && root.contains(act)) {
      var acted = act.closest("[data-hr-row]");
      say(act.textContent.trim() + " em " + titleOf(acted) + ". A linha continua.");
      return;
    }
    var hit = event.target.closest("[data-hr-hit]");
    if (!hit || !root.contains(hit)) return;
    var row = hit.closest("[data-hr-row]");
    var was = row.classList.contains("is-on");
    rows().forEach(function (item) { item.classList.remove("is-on"); });
    if (!was) row.classList.add("is-on");
    paintAll();
    if (was && !openNow(row)) say("A linha voltou ao compacto.");
    else announce(row);
  });

  root.addEventListener("mouseover", function (event) {
    var row = event.target.closest("[data-hr-row]");
    if (!row || !root.contains(row) || row.contains(event.relatedTarget)) return;
    paint(row);
    announce(row);
  });

  root.addEventListener("mouseout", function (event) {
    var row = event.target.closest("[data-hr-row]");
    if (!row || !root.contains(row) || row.contains(event.relatedTarget)) return;
    paint(row);
  });

  root.addEventListener("focusin", function (event) {
    var row = event.target.closest("[data-hr-row]");
    if (!row) return;
    paint(row);
    if (event.target.closest("[data-hr-hit]")) announce(row);
  });

  root.addEventListener("focusout", function (event) {
    var row = event.target.closest("[data-hr-row]");
    if (!row) return;
    window.setTimeout(function () { paint(row); }, 0);
  });

  root.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      var pinned = root.querySelector("[data-hr-row].is-on");
      rows().forEach(function (row) { row.classList.remove("is-on"); });
      paintAll();
      if (pinned && !openNow(pinned)) say("A linha voltou ao compacto.");
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    var hit = event.target.closest ? event.target.closest("[data-hr-hit]") : null;
    if (!hit || !root.contains(hit)) return;
    var list = hit.closest(".hr__list");
    var hits = Array.prototype.slice.call(list.querySelectorAll("[data-hr-hit]"));
    var index = hits.indexOf(hit);
    var next = index + (event.key === "ArrowDown" ? 1 : -1);
    if (next < 0 || next >= hits.length) return;
    event.preventDefault();
    hits[next].focus();
  });

  document.addEventListener("pointerdown", function (event) {
    if (root.contains(event.target)) return;
    var had = false;
    rows().forEach(function (row) {
      if (!row.classList.contains("is-on")) return;
      row.classList.remove("is-on");
      had = true;
    });
    if (had) {
      paintAll();
      if (!rows().some(openNow)) say("A linha voltou ao compacto.");
    }
  });

  paintAll();
})();
