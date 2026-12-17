/* ============================================================
   09 · Velocity tilt
   Escopo: [data-pattern="velocity-tilt"]
   px/py vão de -1 a 1 dentro de .vt (o pai SEM rotate).
   Medir o cartão já rotacionado faz a leitura oscilar.
   vx/vy estão em px/ms. Um arrasto rápido fica perto de 1–3.
   O tranco é velocidade × 22 graus, limitado a ±16.
   Ao sair, a posição zera e a velocidade que sobrou ainda
   dá o peteleco, depois a mola assenta e o rAF para.
   Ponteiro grosso não inclina.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="velocity-tilt"]');
  if (!root) return;

  var field = root.querySelector("[data-vt]");
  var card = root.querySelector("[data-vt-card]");
  var glare = root.querySelector("[data-vt-glare]");
  var cue = root.querySelector("[data-vt-cue]");
  if (!field || !card || !glare) return;

  var fine = window.matchMedia("(pointer: fine)");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!fine.matches || reduce.matches) {
    if (cue) cue.textContent = "Este gesto pede mouse. No toque, o cartão fica de frente.";
    return;
  }

  var hovering = false;
  var px = 0;
  var py = 0;
  var vx = 0;
  var vy = 0;
  var rx = 0;
  var ry = 0;
  var last = null;
  var running = false;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function tick() {
    vx *= 0.9;
    vy *= 0.9;
    var kickX = clamp(vx * 22, -16, 16);
    var kickY = clamp(vy * 22, -16, 16);
    var targetX = (hovering ? py * -9 : 0) + (-kickY);
    var targetY = (hovering ? px * 11 : 0) + kickX;
    rx += (targetX - rx) * 0.16;
    ry += (targetY - ry) * 0.16;
    card.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
    glare.style.setProperty("--gx", (50 + ry * 1.5).toFixed(1) + "%");
    glare.style.setProperty("--gy", (32 - rx * 1.5).toFixed(1) + "%");

    var quiet = !hovering && Math.abs(rx) < 0.05 && Math.abs(ry) < 0.05 && Math.abs(vx) < 0.002 && Math.abs(vy) < 0.002;
    if (quiet) {
      card.style.transform = "";
      rx = 0;
      ry = 0;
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

  field.addEventListener("pointerenter", function (event) {
    hovering = true;
    last = { x: event.clientX, y: event.clientY, t: performance.now() };
    wake();
  });

  field.addEventListener("pointermove", function (event) {
    var rect = field.getBoundingClientRect();
    px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    var now = performance.now();
    if (last) {
      var dt = Math.max(8, now - last.t);
      var ix = (event.clientX - last.x) / dt;
      var iy = (event.clientY - last.y) / dt;
      vx = vx * 0.55 + ix * 0.45;
      vy = vy * 0.55 + iy * 0.45;
    }
    last = { x: event.clientX, y: event.clientY, t: now };
    hovering = true;
    wake();
  });

  field.addEventListener("pointerleave", function () {
    hovering = false;
    last = null;
    wake();
  });
})();
