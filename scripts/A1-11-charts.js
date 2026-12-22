/* ============================================================
   A1-11 · Charts
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="charts"]
   Arquivos: styles/A1-11-charts.css + scripts/A1-11-charts.js
   HTML: <section id="charts"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-11-charts.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="charts"]
   SERIES é a fonte. O SVG nasce daqui. CEILING é o topo
   do eixo, escolhido acima do maior valor para a série
   não colar no teto.
   Linha e barras ocupam o mesmo x. pathLength="1" faz o
   traço da linha valer 1, então o dashoffset anima de 1 a 0
   sem medir getTotalLength.
   Setas no gráfico andam o ponto. Setas no interruptor
   trocam linha/barras.

   O QUE É E QUANDO USAR
   - Descrição: Uma série, dois jeitos de ler. Linha para a tendência, barras para o tamanho de cada dia. O eixo não se mexe.
   - Objetivo: Apresentar a mesma série numérica como linha ou barras em SVG puro, desenhada com traço progressivo e inspeção interativa por ponteiro ou teclado.
   - Casos de utilização:
     - Gráficos leves de tendência semanal/mensal sem depender de bibliotecas externas.
     - Comparação entre visão de tendência (linha) e magnitude discreta (barras) sobre os mesmos dados.
     - Quando não usar: Grandes volumes de pontos, zoom/pan ou múltiplas séries complexas (use biblioteca de charts dedicada).

   COMPORTAMENTO
   - Funcionamento:
     - Geração (draw()): constrói grade, rótulos, polyline/path com pathLength="1" e barras arredondadas (roundedBar) no mesmo eixo X (xOf(index)).
     - Revelação (IntersectionObserver): quando o gráfico entra na tela, aplica .is-drawn acionando o desenho progressivo de linha/barras.
     - Troca de modo (click em [data-ch-kind]): alterna .is-line/.is-bar e aria-selected, redesenhando com drawToken.
     - Inspeção (pointermove, pointerleave, keydown ArrowLeft/ArrowRight/Home/End): destaca o índice ativo com .is-hot, posiciona [data-ch-tip] e atualiza [data-ch-cue].
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Modo Linha | .is-line em [data-ch] + aria-selected="true" | Mostra curva SVG com --ch-line desenhada via stroke-dashoffset. |
   | Modo Barras | .is-bar em [data-ch] + aria-selected="true" | Mostra barras arredondadas em --ch-bar crescendo do eixo base. |
   | Desenhado | .is-drawn em [data-ch] | Completa o traço/altura dos elementos SVG. |
   | Ponto inspecionado | .is-hot no ponto/barra + [data-ch-tip] visível | Destaca o valor no gráfico, exibe tooltip e anuncia em [data-ch-cue]. |

   - Eventos: pointermove, pointerleave, keydown, click — registrados no escopo de [data-pattern="charts"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: O SVG nasce do script. A linha e as barras só desenham quando o cartão entra na tela, não quando a página carrega. Trocar o tipo, depois disso, desenha de novo. A linha usa pathLength="1" e stroke-dashoffset de 1 a 0. As barras crescem de baixo com scale. O interruptor é um fundo selecionado. A pílula que desliza mora no gesto A1-04.
   - Transições: transition: scale 520ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: stroke-dashoffset 800ms ease;; transition: opacity 200ms ease;; transition: none;
   - Lógica / Pseudocódigo real:

       CEILING = 36; VB_W = 320; VB_H = 168
       draw():
       cria grid + path(pathLength=1) + barras(roundedBar) via createElementNS
       reveal():
       root.classList.add("is-drawn")
       setKind(kind):
       toggle .is-line / .is-bar, atualiza aria-selected, dispara reveal()
       highlight(index):
       marca .is-hot, posiciona tip(placeTip(index)), anuncia say(index)

   - Regras:
     - Linha e barras compartilham exatamente a mesma função de coordenada xOf(index).
     - Todos os nós SVG são criados com document.createElementNS('http://www.w3.org/2000/svg', ...) (sem innerHTML).
     - A inspeção funciona igualmente por mouse (pointermove) e por teclado (ArrowLeft/ArrowRight/Home/End).
   - Exceções:
     - Reduced motion: aplica .is-drawn imediatamente sem animação de traço.
     - Saída do ponteiro (pointerleave): limpa .is-hot e esconde [data-ch-tip].

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <header>, <h3>, <span>, <button>, <svg>.
   - ARIA: Papéis: role="tablist", role="tab". Atributos: aria-label, aria-selected.
   - Teclado: Teclas tratadas explicitamente no JS: Space, ArrowRight, ArrowLeft, Home, End (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-selected, aria-label) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="charts"] .ch__bars path, [data-pattern="charts"] .ch__stroke, [data-pattern="charts"] .ch__line, [data-pattern="charts"] .ch__bars { transition: none; scale: 1 1; stroke-dashoffset: 0; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-11-charts.css
     - scripts/A1-11-charts.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --ch-ink | var(--ink, #1c1714) | / [data-pattern="charts"] |
   | --ch-soft | var(--ink-soft, #5e564e) | / [data-pattern="charts"] |
   | --ch-muted | var(--muted, #8a8178) | / [data-pattern="charts"] |
   | --ch-line | var(--pine, #1e4a42) | / [data-pattern="charts"] |
   | --ch-bar | var(--terracotta, #c24b32) | / [data-pattern="charts"] |
   | --ch-paper | var(--white, #fffcf7) | / [data-pattern="charts"] |
   | --ch-grid | rgba(28, 23, 20, 0.1) | / [data-pattern="charts"] |

   - Instalação:
     1. Copie styles/A1-11-charts.css e scripts/A1-11-charts.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-11-charts.css"> e <script src="scripts/A1-11-charts.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="charts">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="charts"] (e em html.is-dark [data-pattern="charts"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="charts"], os atributos data-* usados pelo JS (data-pattern, data-ch, data-ch-svg, data-ch-tip, data-ch-cue, data-ch-kind, data-index) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Definir CEILING igual ao valor máximo da série, colando o pico no topo do viewBox.
     - Criar elementos SVG com document.createElement em vez de createElementNS (não renderizam).
   - Implementações incorretas:
     - Exibir dados apenas no hover do mouse sem navegação por teclado e sem texto em [data-ch-cue].
   - Comportamentos a preservar:
     - pathLength="1" normalizando o traço da linha independente do comprimento real em pixels.
     - Alinhamento exato do eixo X entre linha e barras.
   - Limitações:
     - A série SERIES e o teto CEILING = 36 são definidos no JS — para dados dinâmicos, recalcular CEILING com folga acima do máximo.
     - Suporta uma série por instância.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var SERIES = [
    { short: "Seg", long: "Segunda", value: 14 },
    { short: "Ter", long: "Terça", value: 18 },
    { short: "Qua", long: "Quarta", value: 16 },
    { short: "Qui", long: "Quinta", value: 24 },
    { short: "Sex", long: "Sexta", value: 22 },
    { short: "Sáb", long: "Sábado", value: 31 },
    { short: "Dom", long: "Domingo", value: 27 }
  ];
  var CEILING = 36;
  var VB_W = 320;
  var VB_H = 168;
  var PAD = { l: 32, r: 8, t: 12, b: 26 };
  var NS = "http://www.w3.org/2000/svg";

  var root = document.querySelector('[data-pattern="charts"]');
  if (!root) return;

  var chart = root.querySelector("[data-ch]");
  var svg = root.querySelector("[data-ch-svg]");
  var tip = root.querySelector("[data-ch-tip]");
  var plot = root.querySelector(".ch__plot");
  var cue = root.querySelector("[data-ch-cue]");
  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-ch-kind]"));
  if (!chart || !svg || !tip || !plot || !tabs.length) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var innerW = VB_W - PAD.l - PAD.r;
  var innerH = VB_H - PAD.t - PAD.b;
  var active = -1;

  function el(name, attrs) {
    var node = document.createElementNS(NS, name);
    Object.keys(attrs).forEach(function (key) {
      node.setAttribute(key, attrs[key]);
    });
    return node;
  }

  function yOf(value) {
    return PAD.t + innerH - (value / CEILING) * innerH;
  }

  function xOf(index) {
    return PAD.l + ((index + 0.5) * innerW) / SERIES.length;
  }

  function barBox(index) {
    var slot = innerW / SERIES.length;
    var w = Math.min(22, slot * 0.52);
    var x = PAD.l + index * slot + (slot - w) / 2;
    var y = yOf(SERIES[index].value);
    return { x: x, y: y, w: w, h: PAD.t + innerH - y };
  }

  function roundedBar(box) {
    var r = Math.min(5, box.w / 2);
    var x = box.x;
    var y = box.y;
    var w = box.w;
    var b = box.y + box.h;
    return [
      "M", x, b,
      "L", x, y + r,
      "Q", x, y, x + r, y,
      "L", x + w - r, y,
      "Q", x + w, y, x + w, y + r,
      "L", x + w, b, "Z"
    ].join(" ");
  }

  function draw() {
    var grid = el("g", { class: "ch__grid" });
    [0, 18, 36].forEach(function (tick) {
      var y = yOf(tick);
      grid.appendChild(el("line", { x1: PAD.l, x2: VB_W - PAD.r, y1: y, y2: y }));
      var label = el("text", { x: PAD.l - 8, y: y + 4, "text-anchor": "end" });
      label.textContent = String(tick);
      grid.appendChild(label);
    });

    var bars = el("g", { class: "ch__bars" });
    var line = el("g", { class: "ch__line" });
    var hits = el("g", { class: "ch__hits" });
    var commands = [];
    SERIES.forEach(function (item, index) {
      var box = barBox(index);
      var bar = el("path", { class: "ch__bar", d: roundedBar(box) });
      bar.dataset.index = String(index);
      bars.appendChild(bar);
      commands.push((index === 0 ? "M" : "L") + xOf(index) + " " + yOf(item.value));
      var day = el("text", {
        x: xOf(index),
        y: VB_H - 8,
        "text-anchor": "middle"
      });
      day.textContent = item.short;
      grid.appendChild(day);
    });

    var baseline = PAD.t + innerH;
    var area = el("path", {
      class: "ch__area",
      d: commands.join(" ") + " L" + xOf(SERIES.length - 1) + " " + baseline + " L" + xOf(0) + " " + baseline + " Z"
    });
    var stroke = el("path", {
      class: "ch__stroke",
      d: commands.join(" "),
      pathLength: "1"
    });
    line.appendChild(area);
    line.appendChild(stroke);
    SERIES.forEach(function (item, index) {
      var dot = el("circle", {
        class: "ch__dot",
        cx: xOf(index),
        cy: yOf(item.value),
        r: "3.5"
      });
      dot.dataset.index = String(index);
      line.appendChild(dot);
    });

    SERIES.forEach(function (item, index) {
      var slot = innerW / SERIES.length;
      var hit = el("rect", {
        x: PAD.l + index * slot,
        y: PAD.t,
        width: slot,
        height: innerH,
        fill: "transparent"
      });
      hit.dataset.index = String(index);
      hits.appendChild(hit);
    });

    svg.appendChild(grid);
    svg.appendChild(bars);
    svg.appendChild(line);
    svg.appendChild(hits);
  }

  function say(index) {
    if (!cue) return;
    if (index < 0) {
      cue.textContent = "Passe o ponteiro ou use as setas no gráfico.";
      return;
    }
    var item = SERIES[index];
    cue.textContent = item.long + ", " + item.value + " visitas.";
  }

  function placeTip(index) {
    var item = SERIES[index];
    var svgBox = svg.getBoundingClientRect();
    var plotBox = plot.getBoundingClientRect();
    var px = (xOf(index) / VB_W) * svgBox.width + (svgBox.left - plotBox.left);
    tip.hidden = false;
    tip.textContent = item.short + " · " + item.value;
    tip.style.left = px + "px";
    tip.style.top = ((yOf(item.value) / VB_H) * svgBox.height) + "px";
  }

  function highlight(index) {
    active = index;
    Array.prototype.forEach.call(svg.querySelectorAll("[data-index]"), function (node) {
      node.classList.toggle("is-hot", Number(node.dataset.index) === index);
    });
    if (index < 0) {
      tip.hidden = true;
      say(-1);
      return;
    }
    placeTip(index);
    say(index);
  }

  function setKind(kind) {
    chart.classList.toggle("is-line", kind === "line");
    chart.classList.toggle("is-bar", kind === "bar");
    tabs.forEach(function (tab) {
      var on = tab.dataset.chKind === kind;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
  }

  var seen = false;
  var drawToken = 0;

  function reveal() {
    var token = drawToken + 1;
    drawToken = token;
    if (reduce.matches) {
      chart.classList.add("is-drawn");
      return;
    }
    chart.classList.remove("is-drawn");
    void chart.offsetWidth;
    requestAnimationFrame(function () {
      if (token !== drawToken) return;
      chart.classList.add("is-drawn");
    });
  }

  draw();
  setKind("line");
  svg.setAttribute("tabindex", "0");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Visitas de segunda a domingo");

  if (reduce.matches || !("IntersectionObserver" in window)) reveal();
  else {
    var observer = new IntersectionObserver(function (entries) {
      if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
      seen = true;
      observer.disconnect();
      reveal();
    }, { threshold: 0.4 });
    observer.observe(chart);
  }

  svg.addEventListener("pointermove", function (event) {
    var box = svg.getBoundingClientRect();
    var x = ((event.clientX - box.left) / box.width) * VB_W;
    var slot = innerW / SERIES.length;
    var index = Math.floor((x - PAD.l) / slot);
    if (index < 0 || index >= SERIES.length) {
      highlight(-1);
      return;
    }
    highlight(index);
  });

  svg.addEventListener("pointerleave", function () { highlight(-1); });

  svg.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    var next = active < 0 ? 0 : active;
    if (event.key === "ArrowRight") next = Math.min(SERIES.length - 1, next + 1);
    if (event.key === "ArrowLeft") next = Math.max(0, (active < 0 ? 0 : active) - 1);
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = SERIES.length - 1;
    highlight(next);
  });

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      setKind(tab.dataset.chKind);
      if (seen || reduce.matches) reveal();
    });
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      var next = event.key === "ArrowRight" ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
      setKind(tabs[next].dataset.chKind);
      if (seen || reduce.matches) reveal();
      tabs[next].focus();
    });
  });
})();
