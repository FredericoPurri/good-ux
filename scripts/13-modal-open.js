/* ============================================================
   13 · Modal open
   Escopo: [data-pattern="modal-open"]
   showModal() abre na camada de cima. O fechamento com
   animação precisa preventDefault no cancel (Escape) e
   esperar a animação antes de dialog.close().
   Clique no ::backdrop chega como clique no próprio dialog,
   com target === dialog. Clique no miolo não fecha.
   O foco volta ao gatilho.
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
    dialog.addEventListener("animationend", end, { once: true });
    window.setTimeout(end, 240);
  }

  trigger.addEventListener("click", function () {
    if (dialog.open) return;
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
