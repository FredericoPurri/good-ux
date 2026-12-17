/* ============================================================
   13 · Modal open
   Escopo: [data-pattern="modal-open"]
   showModal() abre na camada de cima. A origem é o centro
   do botão (--md-x, --md-y). O diálogo pousa no centro da
   tela. O blur do véu mora na mesma animação.
   O fechamento com animação precisa preventDefault no
   cancel (Escape) e esperar a animação antes de
   dialog.close(). Clique no ::backdrop chega como clique
   no próprio dialog, com target === dialog.
   O X, o véu ou Escape devolvem o foco ao gatilho.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="modal-open"]');
  if (!root) return;

  var trigger = root.querySelector("[data-md-open]");
  var dialog = root.querySelector("[data-md]");
  var closer = root.querySelector("[data-md-close]");
  if (!trigger || !dialog || !closer) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var closing = false;

  function place() {
    var rect = trigger.getBoundingClientRect();
    var dx = rect.left + rect.width / 2 - window.innerWidth / 2;
    var dy = rect.top + rect.height / 2 - window.innerHeight / 2;
    dialog.style.setProperty("--md-x", dx.toFixed(1) + "px");
    dialog.style.setProperty("--md-y", dy.toFixed(1) + "px");
  }

  function finish() {
    if (!dialog.open) return;
    closing = false;
    dialog.classList.remove("is-closing");
    dialog.close();
    trigger.focus();
  }

  function close() {
    if (!dialog.open || closing) return;
    if (reduce.matches) {
      finish();
      return;
    }
    closing = true;
    dialog.classList.add("is-closing");
    var done = false;
    function end() {
      if (done) return;
      done = true;
      finish();
    }
    function onEnd(event) {
      if (event.target !== dialog) return;
      dialog.removeEventListener("animationend", onEnd);
      end();
    }
    dialog.addEventListener("animationend", onEnd);
    window.setTimeout(end, 380);
  }

  trigger.addEventListener("click", function () {
    if (dialog.open) return;
    place();
    dialog.showModal();
  });

  closer.addEventListener("click", close);

  dialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) close();
  });
})();
