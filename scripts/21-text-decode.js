/* ============================================================
   21 · Text decode
   Escopo: [data-pattern="text-decode"]
   A frase é constante daqui. Não use innerHTML.
   Cada passo trava mais uma letra e embaralha o resto.
   O passo é 70 ms, para a letra ser lida antes da próxima.
   ============================================================ */
(function () {
  "use strict";

  var PHRASE = "Atelier aberto";
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  var STEP_MS = 70;

  var root = document.querySelector('[data-pattern="text-decode"]');
  if (!root) return;

  var title = root.querySelector("[data-tx]");
  var again = root.querySelector("[data-tx-again]");
  var stage = root.querySelector(".pattern__stage");
  if (!title) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var timer = 0;
  var seen = false;

  function glyph() {
    return GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
  }

  function frame(locked) {
    var out = "";
    for (var i = 0; i < PHRASE.length; i += 1) {
      var ch = PHRASE.charAt(i);
      if (ch === " " || i < locked) out += ch;
      else out += glyph();
    }
    title.textContent = out;
  }

  function stop() {
    window.clearInterval(timer);
    timer = 0;
  }

  function play() {
    stop();
    seen = true;
    if (reduce.matches) {
      title.textContent = PHRASE;
      return;
    }
    var locked = 0;
    frame(0);
    timer = window.setInterval(function () {
      locked += 1;
      if (locked >= PHRASE.length) {
        title.textContent = PHRASE;
        stop();
        return;
      }
      frame(locked);
    }, STEP_MS);
  }

  if (again) again.addEventListener("click", play);

  if (reduce.matches || !("IntersectionObserver" in window) || !stage) {
    play();
    return;
  }

  title.textContent = PHRASE.replace(/[^ ]/g, "·");

  var observer = new IntersectionObserver(function (entries) {
    if (seen) return;
    if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
    observer.disconnect();
    play();
  }, { threshold: 0.45 });

  observer.observe(stage);
})();
