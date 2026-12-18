/* ============================================================
   22 · Drag lift
   Escopo: [data-pattern="drag-lift"]
   O card levantado leva translate e segue o ponteiro.
   A medida de troca usa o vão do vizinho, sem o
   translate. O vizinho desliza até o vão novo.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="drag-lift"]');
  if (!root) return;

  var list = root.querySelector("[data-dl-list]");
  var cue = root.querySelector("[data-dl-cue]");
  if (!list) return;

  var drag = null;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var glideToken = 0;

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

  function shiftY(card) {
    var value = window.getComputedStyle(card).translate;
    if (!value || value === "none") return 0;
    var parts = value.trim().split(/\s+/);
    if (parts.length < 2) return 0;
    return parseFloat(parts[1]) || 0;
  }

  function layoutMidY(card) {
    var rect = card.getBoundingClientRect();
    return rect.top - shiftY(card) + rect.height / 2;
  }

  function places() {
    return Array.prototype.map.call(list.children, function (item) {
      var shift = shiftY(item);
      var top = item.getBoundingClientRect().top;
      return { item: item, layout: top - shift, visual: top };
    });
  }

  function glide(rows, except) {
    if (reduce.matches) return;
    rows.forEach(function (row) {
      var item = row.item;
      if (item === except) return;
      var layout = item.getBoundingClientRect().top - shiftY(item);
      if (Math.abs(layout - row.layout) < 1) return;
      var dy = row.visual - layout;
      if (Math.abs(dy) < 1) return;
      glideToken += 1;
      var token = String(glideToken);
      item.setAttribute("data-dl-glide", token);
      item.classList.remove("is-settling");
      item.style.translate = "0 " + dy + "px";
      item.getBoundingClientRect();
      item.classList.add("is-settling");
      item.style.translate = "0 0";
      if (item._dlDone) item.removeEventListener("transitionend", item._dlDone);
      item._dlDone = function (event) {
        if (event.propertyName !== "translate") return;
        if (item.getAttribute("data-dl-glide") !== token) return;
        item.removeEventListener("transitionend", item._dlDone);
        item._dlDone = null;
        item.removeAttribute("data-dl-glide");
        item.classList.remove("is-settling");
        item.style.translate = "";
      };
      item.addEventListener("transitionend", item._dlDone);
    });
  }

  function reorder(card, before, except) {
    var rows = places();
    list.insertBefore(card, before);
    glide(rows, except);
  }

  list.addEventListener("pointerdown", function (event) {
    var card = event.target.closest("[data-dl-card]");
    if (!card || event.button !== 0) return;
    card.classList.remove("is-settling");
    card.removeAttribute("data-dl-glide");
    card.style.translate = "";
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
    if (prev && event.clientY < layoutMidY(prev)) {
      var before = prev.getBoundingClientRect();
      reorder(card, prev, card);
      drag.y -= before.height + gap();
      card.style.translate = "0 " + (event.clientY - drag.y) + "px";
    }
    next = card.nextElementSibling;
    if (next && event.clientY > layoutMidY(next)) {
      var after = next.getBoundingClientRect();
      reorder(card, next.nextSibling, card);
      drag.y += after.height + gap();
      card.style.translate = "0 " + (event.clientY - drag.y) + "px";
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
      reorder(card, card.previousElementSibling, null);
      card.focus();
      say();
    }
    if (event.key === "ArrowDown" && card.nextElementSibling) {
      event.preventDefault();
      reorder(card.nextElementSibling, card, null);
      card.focus();
      say();
    }
  });

  say();
})();
