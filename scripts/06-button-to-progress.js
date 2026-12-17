/* ============================================================
   06 · Button to progress
   Escopo: [data-pattern="button-to-progress"]
   Fases: idle → shrinking → running → done → expanding → idle
   SHRINK espera transitionend de width (fallback 700ms,
   porque a transição não dispara se a aba estiver oculta
   ou se a largura não mudar).
   PROGRESS_MS = 1300 no arco. Circunferência = 2π·15.
   Reduced motion: não encolhe. Troca o fundo e o texto.
   ============================================================ */
(function () {
  "use strict";

  var PROGRESS_MS = 1300;
  var RADIUS = 15;
  var CIRC = 2 * Math.PI * RADIUS;

  var root = document.querySelector('[data-pattern="button-to-progress"]');
  if (!root) return;

  var button = root.querySelector("[data-b2p]");
  var label = root.querySelector("[data-b2p-label]");
  var ring = root.querySelector("[data-b2p-ring]");
  var cue = root.querySelector("[data-b2p-status]");
  if (!button || !label || !ring) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var phase = "idle";
  var raf = 0;
  var shrinkTimer = 0;
  var doneTimer = 0;

  ring.style.strokeDasharray = String(CIRC);
  ring.style.strokeDashoffset = String(CIRC);

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function setProgress(progress) {
    ring.style.strokeDashoffset = String(CIRC * (1 - progress));
  }

  function finish() {
    phase = "done";
    button.classList.remove("is-loading");
    button.classList.add("is-done");
    button.removeAttribute("aria-busy");
    say("Publicado.");
    window.clearTimeout(doneTimer);
    doneTimer = window.setTimeout(expand, reduce.matches ? 700 : 1100);
  }

  function expand() {
    phase = "expanding";
    button.classList.remove("is-done");
    button.classList.remove("is-loading");
    button.removeAttribute("aria-busy");
    label.textContent = "Publicar";
    setProgress(0);
    say("Pronto para publicar de novo.");
    if (reduce.matches) {
      phase = "idle";
      button.disabled = false;
    }
  }

  /* Só sai de "shrinking". Timeout e transitionend podem chegar juntos. */
  function runProgress() {
    if (phase !== "shrinking") return;
    phase = "running";
    var started = performance.now();
    function step(now) {
      var progress = Math.min(1, (now - started) / PROGRESS_MS);
      setProgress(progress);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      finish();
    }
    raf = requestAnimationFrame(step);
  }

  button.addEventListener("click", function () {
    if (phase !== "idle") return;
    button.disabled = true;
    if (reduce.matches) {
      label.textContent = "Publicado";
      button.classList.add("is-done");
      say("Publicado sem encolher.");
      window.clearTimeout(doneTimer);
      doneTimer = window.setTimeout(expand, 900);
      return;
    }
    phase = "shrinking";
    label.textContent = "Publicar";
    button.classList.add("is-loading");
    button.setAttribute("aria-busy", "true");
    say("Encolhendo, depois o arco anda.");
    window.clearTimeout(shrinkTimer);
    shrinkTimer = window.setTimeout(runProgress, 700);
  });

  button.addEventListener("transitionend", function (event) {
    if (event.target !== button || event.propertyName !== "width") return;
    if (phase === "shrinking") {
      window.clearTimeout(shrinkTimer);
      runProgress();
    } else if (phase === "expanding") {
      phase = "idle";
      button.disabled = false;
    }
  });
})();
