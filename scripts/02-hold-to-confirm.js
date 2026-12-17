/* ============================================================
   02 · Hold to confirm
   Escopo: [data-pattern="hold-to-confirm"]
   HOLD_MS = 900. Soltar ou sair do botão antes disso esvazia.
   Teclado: segurar Space. O keyup cancela se não completou.
   O fill recebe transform direto. Na soltura, a transição
   volta para scaleX(0). No sucesso, o demo rearma sozinho.
   ============================================================ */
(function () {
  "use strict";

  var HOLD_MS = 900;
  var RESET_MS = 1400;

  var root = document.querySelector('[data-pattern="hold-to-confirm"]');
  if (!root) return;

  var button = root.querySelector("[data-hc]");
  var fill = root.querySelector("[data-hc-fill]");
  var label = root.querySelector("[data-hc-label]");
  var cue = root.querySelector("[data-hc-status]");
  if (!button || !fill || !label) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var holding = false;
  var done = false;
  var raf = 0;
  var startAt = 0;
  var resetTimer = 0;

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function setFill(progress, animate) {
    fill.style.transition = animate ? "transform 240ms cubic-bezier(.2,.7,.2,1)" : "none";
    fill.style.transform = "scaleX(" + progress + ")";
  }

  function stopLoop() {
    holding = false;
    button.classList.remove("is-holding");
    cancelAnimationFrame(raf);
  }

  function succeed() {
    stopLoop();
    done = true;
    button.classList.add("is-done");
    setFill(1, false);
    label.textContent = "Apagado";
    say("Confirmado. O demo rearma sozinho.");
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(reset, reduce.matches ? 700 : RESET_MS);
  }

  function reset() {
    done = false;
    button.classList.remove("is-done");
    label.textContent = "Segure para apagar";
    setFill(0, !reduce.matches);
    say("Segure até encher. Soltar antes cancela.");
  }

  function frame(now) {
    var progress = Math.min(1, (now - startAt) / HOLD_MS);
    setFill(progress, false);
    if (progress >= 1) {
      succeed();
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (holding || done) return;
    holding = true;
    button.classList.add("is-holding");
    startAt = performance.now();
    say("Segurando. Solte para cancelar.");
    if (reduce.matches) {
      succeed();
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  function cancel() {
    if (!holding || done) return;
    stopLoop();
    setFill(0, !reduce.matches);
    say("Soltou antes. Nada foi apagado.");
  }

  button.addEventListener("pointerdown", function (event) {
    if (event.button !== 0) return;
    start();
  });
  button.addEventListener("pointerup", cancel);
  button.addEventListener("pointerleave", cancel);
  button.addEventListener("pointercancel", cancel);
  button.addEventListener("click", function (event) {
    event.preventDefault();
  });

  button.addEventListener("keydown", function (event) {
    if (event.code !== "Space" && event.key !== " ") return;
    event.preventDefault();
    if (event.repeat) return;
    start();
  });

  button.addEventListener("keyup", function (event) {
    if (event.code !== "Space" && event.key !== " ") return;
    event.preventDefault();
    cancel();
  });

  button.addEventListener("blur", cancel);
})();
