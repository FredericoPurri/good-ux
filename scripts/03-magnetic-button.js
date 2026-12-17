/* ============================================================
   03 · Magnetic button
   Escopo: [data-pattern="magnetic-button"]
   O centro de repouso é o centro de .mag-field, que não
   se transforma. Medir o botão já translate()'d cria um
   laço: o botão foge do ponteiro. Não faça isso.
   Ponteiro grosso (toque) não puxa. Teclado só clica.
   O rAF para quando o botão assentou no alvo.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="magnetic-button"]');
  if (!root) return;

  var field = root.querySelector("[data-mag-field]");
  var button = root.querySelector("[data-mag]");
  var label = root.querySelector(".mag__label");
  var cue = root.querySelector("[data-mag-cue]");
  if (!field || !button || !label) return;

  var fine = window.matchMedia("(pointer: fine)");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var currentX = 0;
  var currentY = 0;
  var targetX = 0;
  var targetY = 0;
  var running = false;

  if (!fine.matches || reduce.matches) {
    if (cue) cue.textContent = "Este gesto pede mouse. No toque, o botão fica quieto.";
    button.addEventListener("click", function () {
      if (cue) cue.textContent = "Clicou. Sem mouse fino, não há ímã.";
    });
    return;
  }

  function tick() {
    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    button.style.translate = currentX.toFixed(2) + "px " + currentY.toFixed(2) + "px";
    label.style.translate = (currentX * 0.12).toFixed(2) + "px " + (currentY * 0.12).toFixed(2) + "px";

    var settled = Math.abs(targetX - currentX) < 0.08 && Math.abs(targetY - currentY) < 0.08;
    if (settled && targetX === 0 && targetY === 0) {
      button.style.translate = "0px 0px";
      label.style.translate = "0px 0px";
      currentX = 0;
      currentY = 0;
      running = false;
      return;
    }
    requestAnimationFrame(tick);
  }

  function wake() {
    if (running) return;
    running = true;
    requestAnimationFrame(tick);
  }

  field.addEventListener("pointermove", function (event) {
    var rect = field.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var radius = Math.min(rect.width, rect.height) / 2;
    var dx = event.clientX - cx;
    var dy = event.clientY - cy;
    var dist = Math.hypot(dx, dy) || 1;

    if (dist > radius) {
      targetX = 0;
      targetY = 0;
    } else {
      var closeness = 1 - dist / radius;
      var cap = dist * 0.65;
      var pull = Math.min(cap, 48 * Math.pow(closeness, 0.55));
      targetX = (dx / dist) * pull;
      targetY = (dy / dist) * pull;
    }
    wake();
  });

  field.addEventListener("pointerleave", function () {
    targetX = 0;
    targetY = 0;
    wake();
  });

  button.addEventListener("click", function () {
    button.animate(
      [{ scale: "1 1" }, { scale: "0.96 0.96" }, { scale: "1 1" }],
      { duration: 280, easing: "ease-out" }
    );
    if (cue) cue.textContent = "Clicou, ainda dentro do tracejado.";
  });
})();
