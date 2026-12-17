/* ============================================================
   22 · Drag lift
   Escopo: [data-pattern="drag-lift"]
   O card levantado leva translate. A medida de troca usa
   o vizinho, que não está transformado.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="drag-lift"]');
  if (!root) return;

  var list = root.querySelector("[data-dl-list]");
  var cue = root.querySelector("[data-dl-cue]");
  if (!list) return;

  var drag = null;

  function names() {
    return Array.prototype.map.call(list.children, function (card) {
      return card.textContent.trim();
    }).join(", ");
  }

  function say() {
    if (cue) cue.textContent = names() + ".";
  }

  function gap() {
    var style = window.getComputedStyle(list);
    return parseFloat(style.rowGap || style.gap) || 8;
  }

  list.addEventListener("pointerdown", function (event) {
    var card = event.target.closest("[data-dl-card]");
    if (!card || event.button !== 0) return;
    drag = { card: card, id: event.pointerId, y: event.clientY };
    card.classList.add("is-lifted");
    card.setPointerCapture(event.pointerId);
  });

  list.addEventListener("pointermove", function (event) {
    if (!drag || event.pointerId !== drag.id) return;
    var card = drag.card;
    card.style.translate = "0 " + (event.clientY - drag.y) + "px";
    var prev = card.previousElementSibling;
    var next = card.nextElementSibling;
    if (prev) {
      var before = prev.getBoundingClientRect();
      if (event.clientY < before.top + before.height / 2) {
        list.insertBefore(card, prev);
        drag.y -= before.height + gap();
        card.style.translate = "0 " + (event.clientY - drag.y) + "px";
      }
    }
    next = card.nextElementSibling;
    if (next) {
      var after = next.getBoundingClientRect();
      if (event.clientY > after.top + after.height / 2) {
        list.insertBefore(card, next.nextSibling);
        drag.y += after.height + gap();
        card.style.translate = "0 " + (event.clientY - drag.y) + "px";
      }
    }
  });

  function end(event) {
    if (!drag || (event && event.pointerId !== drag.id)) return;
    drag.card.style.translate = "";
    drag.card.classList.remove("is-lifted");
    drag = null;
    say();
  }

  list.addEventListener("pointerup", end);
  list.addEventListener("pointercancel", end);

  list.addEventListener("keydown", function (event) {
    var card = event.target.closest("[data-dl-card]");
    if (!card) return;
    if (event.key === "ArrowUp" && card.previousElementSibling) {
      event.preventDefault();
      list.insertBefore(card, card.previousElementSibling);
      card.focus();
      say();
    }
    if (event.key === "ArrowDown" && card.nextElementSibling) {
      event.preventDefault();
      list.insertBefore(card.nextElementSibling, card);
      card.focus();
      say();
    }
  });

  say();
})();
