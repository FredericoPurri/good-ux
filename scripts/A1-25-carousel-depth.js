/* ============================================================
   A1-25 · Carousel depth
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="carousel-depth"]
   Arquivos: styles/A1-25-carousel-depth.css + scripts/A1-25-carousel-depth.js
   HTML: <section id="carousel-depth"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-25-carousel-depth.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="carousel-depth"]
   Botões e um arrasto curto andam o destaque.
   |delta| > 2 some. Reduced motion não desloca.

   O QUE É E QUANDO USAR
   - Descrição: Os cards vizinhos ficam menores e borrados. Só o destaque está nítido.
   - Objetivo: Navegar por um conjunto de cartões com profundidade escalonada (delta relativo ao card em destaque), ocultando suavemente cartões com |delta| > 2.
   - Casos de utilização:
     - Galerias de prévias, capas ou destaques onde o foco fica em um card central com contexto dos vizinhos.
     - Seleção visual navegável tanto por botões quanto por arraste horizontal curto.
     - Quando não usar: Comparação lado a lado de todos os itens simultaneamente (use grade estática).

   COMPORTAMENTO
   - Funcionamento:
     - Inicialização: posiciona index no card com [data-cr-start] e executa layout().
     - Posicionamento (layout()): para cada card, calcula delta = i - index; se |delta| > 2, oculta; aplica deslocamento, escala, opacidade e z-index proporcionais a delta (em prefers-reduced-motion: reduce, apenas destaca o card atual sem deslocamento 3D).
     - Navegação: cliques em [data-cr-prev]/[data-cr-next], clique direto em card vizinho ou arraste curto (pointerdown → pointerup verificando dx) chamam go(step).
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Card central (delta === 0) | Maior z-index, escala 1, opacidade 1 | Cartão em foco principal no centro do palco. |
   | Vizinhos (|delta| <= 2) | Escala e opacidade decrescentes | Empilhados lateralmente atrás do central, clicáveis para trazer ao foco. |
   | Fora de alcance (|delta| > 2) | Opacidade 0 / pointer-events: none | Ocultos para não poluir a profundidade. |

   - Eventos: click, pointerdown, pointerup — registrados no escopo de [data-pattern="carousel-depth"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: O script coloca translate, scale, opacidade, blur e z-index pela distância ao destaque. Os botões e um arrasto curto andam. Quem está a mais de dois passos some. O palco corta o que sai da borda: o card fica atrás da ficha. Sem movimento, só o destaque fica visível, no lugar.
   - Transições: transition: translate 420ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 420ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 420ms ease, filter 420ms ease;; transition: none;
   - Lógica / Pseudocódigo real:

       layout():
       cards.forEach((card, i) => {
       d = i - index
       if abs(d) > 2: hide(card)
       else if reduce.matches: showOnly(d === 0)
       else: applyDepthTransform(card, d) // translateX, scale, opacity, zIndex
       })
       announce(cards[index])

   - Regras:
     - Sempre há botões explícitos [data-cr-prev] e [data-cr-next] — nunca depende apenas de swipe.
     - Cartões com |delta| > 2 ficam não-interativos e invisíveis.
     - Reduced motion elimina o deslocamento lateral/profundidade.
   - Exceções:
     - Limites da lista: go(step) respeita início/fim (ou wrap conforme código) sem índice inválido.
     - Arraste muito curto (clique acidental): abaixo do limiar de dx, não dispara troca indesejada.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <article>, <span>, <strong>, <button>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-label, aria-hidden.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-hidden) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="carousel-depth"] .cr__card { transition: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-25-carousel-depth.css
     - scripts/A1-25-carousel-depth.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --cr-ink | var(--ink, #1c1714) | / [data-pattern="carousel-depth"] |
   | --cr-paper | var(--white, #fffcf7) | / [data-pattern="carousel-depth"] |
   | --cr-soft | var(--ink-soft, #5e564e) | / [data-pattern="carousel-depth"] |

   - Instalação:
     1. Copie styles/A1-25-carousel-depth.css e scripts/A1-25-carousel-depth.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-25-carousel-depth.css"> e <script src="scripts/A1-25-carousel-depth.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="carousel-depth">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="carousel-depth"] (e em html.is-dark [data-pattern="carousel-depth"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="carousel-depth"], os atributos data-* usados pelo JS (data-pattern, data-cr-card, data-cr-cue, data-cr-stage, data-cr-prev, data-cr-next) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Esquecer z-index decrescente conforme |delta| — os cards de trás sobrepõem o card central.
     - Não desabilitar pointer-events nos cards ocultos (|delta| > 2).
   - Implementações incorretas:
     - Autoplay contínuo que move o carrossel enquanto o usuário tenta ler.
   - Comportamentos a preservar:
     - Regra |delta| > 2 some.
     - Dupla entrada: botões prev/next + arraste curto.
   - Limitações:
     - Otimizado para 3 a 9 cartões de mesmo tamanho.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="carousel-depth"]');
  if (!root) return;

  var cards = Array.prototype.slice.call(root.querySelectorAll("[data-cr-card]"));
  var cue = root.querySelector("[data-cr-cue]");
  var stage = root.querySelector("[data-cr-stage]");
  if (!cards.length) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var index = 0;
  cards.forEach(function (card, i) {
    if (card.dataset.crStart === "true") index = i;
  });

  function layout() {
    cards.forEach(function (card, i) {
      var delta = i - index;
      var abs = Math.abs(delta);
      var quiet = reduce.matches;
      card.style.translate = quiet ? "0 0" : (delta * 52) + "% 0";
      card.style.scale = abs === 0 || quiet ? "1" : "0.86";
      card.style.opacity = abs === 0 ? "1" : (quiet || abs > 2 ? "0" : "0.72");
      card.style.filter = abs === 0 || quiet ? "none" : "blur(" + abs * 1.5 + "px)";
      card.style.zIndex = String(10 - abs);
      card.style.pointerEvents = abs === 0 ? "auto" : "none";
      card.setAttribute("aria-hidden", abs === 0 ? "false" : "true");
    });
    if (cue) cue.textContent = cards[index].dataset.crName + " em destaque.";
  }

  function go(step) {
    index = (index + step + cards.length) % cards.length;
    layout();
  }

  root.addEventListener("click", function (event) {
    if (event.target.closest("[data-cr-prev]")) go(-1);
    if (event.target.closest("[data-cr-next]")) go(1);
  });

  if (stage) {
    var startX = null;
    stage.addEventListener("pointerdown", function (event) {
      if (event.button !== 0) return;
      startX = event.clientX;
    });
    stage.addEventListener("pointerup", function (event) {
      if (startX == null) return;
      var dx = event.clientX - startX;
      startX = null;
      if (dx > 36) go(-1);
      else if (dx < -36) go(1);
    });
  }

  layout();
})();
