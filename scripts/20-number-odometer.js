/* ============================================================
   20 · Number odometer
   Escopo: [data-pattern="number-odometer"]
   Começa em 0 e sobe até 128 quando o palco entra.
   Somar 24 acrescenta. Passou de 999, nasce outra casa.
   ============================================================ */
(function () {
  "use strict";

  var START = 128;
  var STEP = 24;

  var root = document.querySelector('[data-pattern="number-odometer"]');
  if (!root) return;

  var figure = root.querySelector("[data-od-figure]");
  var add = root.querySelector("[data-od-add]");
  var cue = root.querySelector("[data-od-cue]");
  var stage = root.querySelector(".pattern__stage");
  if (!figure || !add) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var value = 0;
  var seen = false;

  function pad(next) {
    var text = String(Math.max(0, next));
    var width = Math.max(3, text.length);
    while (text.length < width) text = "0" + text;
    return text;
  }

  function column() {
    var col = document.createElement("span");
    col.className = "od__col";
    var strip = document.createElement("span");
    strip.className = "od__strip";
    for (var n = 0; n <= 9; n += 1) {
      var cell = document.createElement("span");
      cell.textContent = String(n);
      strip.appendChild(cell);
    }
    strip.style.translate = "0 0em";
    col.appendChild(strip);
    return col;
  }

  function render(next, animate) {
    var text = pad(next);
    while (figure.children.length < text.length) figure.appendChild(column());
    while (figure.children.length > text.length) figure.removeChild(figure.lastElementChild);
    for (var i = 0; i < text.length; i += 1) {
      var strip = figure.children[i].firstElementChild;
      strip.style.transition = animate && !reduce.matches ? "" : "none";
      strip.style.translate = "0 " + (-Number(text.charAt(i))) + "em";
    }
    value = next;
    if (cue && animate) cue.textContent = next + " visitas.";
    if (!animate || reduce.matches) {
      window.requestAnimationFrame(function () {
        for (var j = 0; j < figure.children.length; j += 1) {
          figure.children[j].firstElementChild.style.transition = "";
        }
      });
    }
  }

  function reveal() {
    if (seen) return;
    seen = true;
    render(0, false);
    window.requestAnimationFrame(function () { render(START, true); });
  }

  add.addEventListener("click", function () {
    seen = true;
    render(value + STEP, true);
  });

  render(0, false);

  if (reduce.matches || !("IntersectionObserver" in window) || !stage) {
    reveal();
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
    observer.disconnect();
    reveal();
  }, { threshold: 0.4 });

  observer.observe(stage);
})();
