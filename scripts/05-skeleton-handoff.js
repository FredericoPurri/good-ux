/* ============================================================
   05 · Skeleton handoff
   Escopo: [data-pattern="skeleton-handoff"]
   WAIT_MS = 1100 entre o osso e .is-ready.
   A primeira troca espera o bloco entrar na tela (40%),
   senão o handoff acontece lá embaixo, sem plateia.
   "Carregar de novo" tira .is-ready e arma outro ciclo.
   aria-busy fica true enquanto o osso está no lugar.
   ============================================================ */
(function () {
  "use strict";

  var WAIT_MS = 1100;

  var root = document.querySelector('[data-pattern="skeleton-handoff"]');
  if (!root) return;

  var card = root.querySelector("[data-sk-card]");
  var replay = root.querySelector("[data-sk-replay]");
  if (!card || !replay) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var timer = 0;
  var seen = false;

  function load() {
    seen = true;
    card.classList.remove("is-ready");
    card.setAttribute("aria-busy", "true");
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      card.classList.add("is-ready");
      card.setAttribute("aria-busy", "false");
    }, reduce.matches ? 0 : WAIT_MS);
  }

  replay.addEventListener("click", load);

  /*
    Observa o card, não a section. A section é mais alta que
    muita viewport: um threshold de 40% nela nunca dispara.
  */
  if (!("IntersectionObserver" in window)) {
    load();
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    var visible = entries.some(function (entry) { return entry.isIntersecting; });
    if (visible && !seen) load();
  }, { threshold: 0.2 });

  observer.observe(card);
})();
