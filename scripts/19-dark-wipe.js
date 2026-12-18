/* ============================================================
   19 · Dark mode wipe
   Escopo do controle: [data-pattern="dark-wipe"]
   O tema é da página: html.is-dark. Este arquivo não
   escreve no localStorage. A capa lembra a classe, então
   recarregar fica como a casa estava. O círculo nasce
   no centro da tela, não no botão. Reduced motion troca
   na hora. O botão acompanha a classe se a capa mudar.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="dark-wipe"]');
  if (!root) return;

  var button = root.querySelector("[data-dk-toggle]");
  var cue = root.querySelector("[data-dk-cue]");
  if (!button) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function sync() {
    var dark = document.documentElement.classList.contains("is-dark");
    button.setAttribute("aria-pressed", dark ? "true" : "false");
    if (cue) cue.textContent = dark ? "A casa está escura." : "A casa está clara.";
  }

  function apply() {
    document.documentElement.classList.toggle("is-dark");
    sync();
  }

  button.addEventListener("click", function () {
    if (reduce.matches || typeof document.startViewTransition !== "function") {
      apply();
      return;
    }
    document.documentElement.style.setProperty("--dk-x", window.innerWidth / 2 + "px");
    document.documentElement.style.setProperty("--dk-y", window.innerHeight / 2 + "px");
    try {
      document.startViewTransition(apply);
    } catch (err) {
      apply();
    }
  });

  sync();
  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"]
  });
})();
