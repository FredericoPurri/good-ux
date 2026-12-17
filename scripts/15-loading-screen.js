/* ============================================================
   15 · Loading screen
   Escopo: [data-pattern="loading-screen"]
   A tela nasce de um véu radial no centro do palco, a barra
   corre, e o mesmo véu recolhe até o centro.
   COVER_MS abre. BAR_MS enche. CLOSE_MS fecha.
   Timeouts seguram se a transição não disparar.
   A primeira vez espera o palco entrar na tela. "Ver de novo"
   rearma. Reduced motion mostra o miolo na hora.
   ============================================================ */
(function () {
  "use strict";

  var COVER_MS = 480;
  var BAR_MS = 1200;
  var CLOSE_MS = 540;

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
  var phase = 0;

  function say(text) {
    if (status) status.textContent = text;
  }

  function settle(token) {
    if (token !== phase) return;
    running = false;
    wrap.classList.remove("is-cover", "is-closing", "is-running");
    wrap.classList.add("is-done");
    say("Pronto.");
  }

  function beginClose(token) {
    if (token !== phase || wrap.classList.contains("is-closing")) return;
    running = false;
    window.clearTimeout(timer);
    wrap.classList.add("is-closing");
    timer = window.setTimeout(function () { settle(token); }, CLOSE_MS);
  }

  function play() {
    seen = true;
    window.clearTimeout(timer);
    var token = phase + 1;
    phase = token;
    running = false;
    wrap.classList.remove("is-done", "is-running", "is-cover", "is-closing");
    say("Separando os gestos");
    if (reduce.matches) {
      wrap.classList.add("is-done");
      say("Pronto.");
      return;
    }
    void wrap.offsetWidth;
    wrap.classList.add("is-cover");
    timer = window.setTimeout(function () {
      if (token !== phase) return;
      void bar.offsetWidth;
      running = true;
      wrap.classList.add("is-running");
      timer = window.setTimeout(function () { beginClose(token); }, BAR_MS + 120);
    }, COVER_MS);
  }

  bar.addEventListener("transitionend", function (event) {
    if (event.propertyName !== "transform" || !running) return;
    beginClose(phase);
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
