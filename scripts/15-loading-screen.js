/* ============================================================
   15 · Loading screen
   Escopo: [data-pattern="loading-screen"]
   BAR_MS = 1200. A barra é scaleX. No transitionend de
   transform entra .is-done e a tela sai.
   Um timeout de 1500 ms segura se a transição não disparar.
   A primeira vez espera o palco entrar na tela. "Ver de novo"
   rearma: tira .is-done, zera a barra, corre outra vez.
   Reduced motion mostra o miolo na hora.
   ============================================================ */
(function () {
  "use strict";

  var BAR_MS = 1200;

  var root = document.querySelector('[data-pattern="loading-screen"]');
  if (!root) return;

  var wrap = root.querySelector("[data-ld]");
  var bar = root.querySelector("[data-ld-bar]");
  var status = root.querySelector("[data-ld-status]");
  var replay = root.querySelector("[data-ld-replay]");
  var stage = root.querySelector(".pattern__stage");
  if (!wrap || !bar || !replay) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var timer = 0;
  var seen = false;
  var running = false;

  function say(text) {
    if (status) status.textContent = text;
  }

  function finish() {
    if (!running) return;
    running = false;
    window.clearTimeout(timer);
    wrap.classList.remove("is-running");
    wrap.classList.add("is-done");
    say("Pronto.");
  }

  function play() {
    seen = true;
    window.clearTimeout(timer);
    running = false;
    wrap.classList.remove("is-done");
    wrap.classList.remove("is-running");
    if (reduce.matches) {
      wrap.classList.add("is-done");
      say("Pronto.");
      return;
    }
    void bar.offsetWidth;
    running = true;
    say("Separando os gestos");
    wrap.classList.add("is-running");
    timer = window.setTimeout(finish, BAR_MS + 300);
  }

  bar.addEventListener("transitionend", function (event) {
    if (event.propertyName !== "transform") return;
    finish();
  });

  replay.addEventListener("click", play);

  if (!("IntersectionObserver" in window) || !stage) {
    play();
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    var visible = entries.some(function (entry) { return entry.isIntersecting; });
    if (visible && !seen) play();
  }, { threshold: 0.25 });

  observer.observe(stage);
})();
