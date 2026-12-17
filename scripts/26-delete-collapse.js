/* ============================================================
   26 · Delete collapse
   Escopo: [data-pattern="delete-collapse"]
   A linha colapsa e só então sai do DOM. Vazio mostra
   a frase e Repor devolve o miolo guardado.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="delete-collapse"]');
  if (!root) return;

  var list = root.querySelector("[data-dc-list]");
  var empty = root.querySelector("[data-dc-empty]");
  var reset = root.querySelector("[data-dc-reset]");
  var cue = root.querySelector("[data-dc-cue]");
  if (!list) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var seed = list.innerHTML;

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function check() {
    var left = list.children.length;
    if (empty) empty.hidden = left > 0;
    if (left === 0) say("A lista descansou.");
    else say(left + (left === 1 ? " item na mesa." : " itens na mesa."));
  }

  function remove(item) {
    if (reduce.matches) {
      item.remove();
      check();
      return;
    }
    item.classList.add("is-leaving");
    var done = false;
    function end(event) {
      if (done) return;
      if (event && event.propertyName !== "grid-template-rows") return;
      done = true;
      item.remove();
      check();
    }
    item.addEventListener("transitionend", end);
    window.setTimeout(function () { end(); }, 340);
  }

  list.addEventListener("click", function (event) {
    var button = event.target.closest("[data-dc-del]");
    if (!button) return;
    var item = button.closest("[data-dc-item]");
    if (!item || item.classList.contains("is-leaving")) return;
    remove(item);
  });

  if (reset) {
    reset.addEventListener("click", function () {
      list.innerHTML = seed;
      if (empty) empty.hidden = true;
      check();
    });
  }

  check();
})();
