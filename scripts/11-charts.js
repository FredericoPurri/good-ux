/* ============================================================
   11 · Charts
   Escopo: [data-pattern="charts"]
   SERIES é a fonte. O SVG nasce daqui. CEILING é o topo
   do eixo, escolhido acima do maior valor para a série
   não colar no teto.
   Linha e barras ocupam o mesmo x. pathLength="1" faz o
   traço da linha valer 1, então o dashoffset anima de 1 a 0
   sem medir getTotalLength.
   Setas no gráfico andam o ponto. Setas no interruptor
   trocam linha/barras.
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
