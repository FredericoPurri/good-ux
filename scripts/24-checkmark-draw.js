/* ============================================================
   24 · Checkmark draw
   Escopo: [data-pattern="checkmark-draw"]
   Conferir desenha o visto. Recusar desenha o xis.
   O círculo fecha antes da marca. aria-busy enquanto corre.
   ============================================================ */
(function () {
  "use strict";

  var RING_MS = 820;

  var root = document.querySelector('[data-pattern="checkmark-draw"]');
  if (!root) return;

  var wrap = root.querySelector("[data-ck]");
  var status = root.querySelector("[data-ck-status]");
  if (!wrap) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var timer = 0;
  var busy = false;

  function say(text) {
    if (status) status.textContent = text;
  }

  function finish(kind) {
    busy = false;
    wrap.removeAttribute("aria-busy");
    wrap.classList.add(kind === "ok" ? "is-ok" : "is-bad");
    say(kind === "ok" ? "Aprovado." : "Recusado.");
  }

  root.addEventListener("click", function (event) {
    var button = event.target.closest("[data-ck-run]");
    if (!button || busy) return;
    var kind = button.dataset.ckRun;
    window.clearTimeout(timer);
    busy = true;
    wrap.setAttribute("aria-busy", "true");
    wrap.classList.remove("is-run", "is-ok", "is-bad");
    void wrap.offsetWidth;
    wrap.classList.add("is-run");
    say("Conferindo...");
    if (reduce.matches) {
      finish(kind);
      return;
    }
    timer = window.setTimeout(function () { finish(kind); }, RING_MS);
  });
})();
