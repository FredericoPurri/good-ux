/* ============================================================
   01 · Toggle squash
   Escopo: [data-pattern="toggle-squash"]
   Estado ligado: class .is-on + aria-checked="true"
   .is-squashing dura um ciclo de sq-squash (560ms) e sai.
   Com prefers-reduced-motion, só troca o estado.
   Space e Enter já ativam o <button>. Não há keydown extra.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="toggle-squash"]');
  if (!root) return;

  var button = root.querySelector("[data-sq-toggle]");
  var cue = root.querySelector("[data-sq-state]");
  var track = root.querySelector(".sq__track");
  if (!button) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function setOn(on) {
    button.classList.toggle("is-on", on);
    button.setAttribute("aria-checked", on ? "true" : "false");
    if (cue) {
      cue.textContent = on
        ? "Ligadas. O knob viajou espremido dentro do trilho."
        : "Desligadas. Clique de novo para ver o esmagamento.";
    }
  }

  button.addEventListener("click", function () {
    var next = button.getAttribute("aria-checked") !== "true";
    setOn(next);
    if (reduce.matches || !track) return;
    button.classList.remove("is-squashing");
    void track.offsetWidth;
    button.classList.add("is-squashing");
  });

  if (track) {
    track.addEventListener("animationend", function () {
      button.classList.remove("is-squashing");
    });
  }
})();
