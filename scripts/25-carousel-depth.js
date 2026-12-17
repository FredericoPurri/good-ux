/* ============================================================
   25 · Carousel depth
   Escopo: [data-pattern="carousel-depth"]
   Botões e um arrasto curto andam o destaque.
   |delta| > 2 some. Reduced motion não desloca.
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
