/* ============================================================
   10 · Liquid heart
   Escopo: [data-pattern="liquid-heart"]
   EMPTY_Y = 50 deixa a crista abaixo do coração.
   FULL_Y = -8 põe a crista acima dos lóbulos: o miolo fecha.
   O translate é no <g data-lh-fill>. A crista é refeita
   a cada frame com um seno, só enquanto está na tela e
   (está guardado ou ainda está subindo/descendo).
   .is-pop dura ~700ms e solta as gotas. Reduced motion
   pula a viagem e não balança a onda.
   O id #liquid-heart-clip é único. Duplicou o coração?
   Duplique o id também.
   ============================================================ */
(function () {
  "use strict";

  var EMPTY_Y = 50;
  var FULL_Y = -8;

  var root = document.querySelector('[data-pattern="liquid-heart"]');
  if (!root) return;

  var button = root.querySelector("[data-lh]");
  var fill = root.querySelector("[data-lh-fill]");
  var wave = root.querySelector("[data-lh-wave]");
  var countNode = root.querySelector("[data-lh-count]");
  if (!button || !fill || !wave || !countNode) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var liked = false;
  var level = EMPTY_Y;
  var levelTo = EMPTY_Y;
  var phase = 0;
  var running = false;
  var onScreen = true;
  var count = parseInt(countNode.textContent, 10) || 0;
  var baseCount = count;
  var popToken = 0;

  function wavePath(time) {
    var crest = 14;
    var parts = ["M -8 " + crest];
    var x;
    for (x = -8; x <= 74; x += 4) {
      var y = crest + Math.sin(x * 0.22 + time) * 2.2;
      parts.push("L " + x.toFixed(1) + " " + y.toFixed(2));
    }
    parts.push("L 74 96 L -8 96 Z");
    return parts.join(" ");
  }

  function paint() {
    fill.setAttribute("transform", "translate(0 " + level.toFixed(2) + ")");
    wave.setAttribute("d", wavePath(phase));
  }

  function shouldRun() {
    if (reduce.matches) return false;
    var moving = Math.abs(levelTo - level) > 0.05;
    return onScreen && (liked || moving);
  }

  function tick() {
    level += (levelTo - level) * (reduce.matches ? 1 : 0.08);
    if (Math.abs(levelTo - level) < 0.05) level = levelTo;
    if (liked) phase += 0.09;
    paint();
    if (!shouldRun()) {
      running = false;
      return;
    }
    requestAnimationFrame(tick);
  }

  function wake() {
    if (reduce.matches) {
      level = levelTo;
      paint();
      return;
    }
    if (running) return;
    running = true;
    requestAnimationFrame(tick);
  }

  function syncLabel() {
    button.setAttribute("aria-pressed", liked ? "true" : "false");
    button.setAttribute(
      "aria-label",
      (liked ? "Remover dos guardados. " : "Guardar. ") + count + " pessoas guardaram"
    );
  }

  function tickCount() {
    countNode.textContent = String(count);
    if (reduce.matches) return;
    countNode.classList.remove("is-tick");
    void countNode.offsetWidth;
    countNode.classList.add("is-tick");
  }

  button.addEventListener("click", function () {
    liked = !liked;
    levelTo = liked ? FULL_Y : EMPTY_Y;
    count = baseCount + (liked ? 1 : 0);
    button.classList.toggle("is-liked", liked);
    if (!reduce.matches) {
      button.classList.remove("is-squashing");
      void button.offsetWidth;
      button.classList.add("is-squashing");
      popToken += 1;
      if (liked) {
        button.classList.add("is-pop");
        var token = popToken;
        window.setTimeout(function () {
          if (token === popToken) button.classList.remove("is-pop");
        }, 720);
      } else {
        button.classList.remove("is-pop");
      }
    }
    tickCount();
    syncLabel();
    wake();
  });

  button.addEventListener("animationend", function (event) {
    if (event.animationName === "lh-squash") button.classList.remove("is-squashing");
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      onScreen = entries.some(function (entry) { return entry.isIntersecting; });
      if (onScreen && liked) wake();
    });
    observer.observe(root);
  }

  paint();
  syncLabel();
})();
