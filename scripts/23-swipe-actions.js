/* ============================================================
   23 · Swipe actions
   Escopo: [data-pattern="swipe-actions"]
   Arrastar a face para a esquerda abre. O botão Ações
   faz o mesmo pelo teclado. Apagar espera o colapso.
   ============================================================ */
(function () {
  "use strict";

  var OPEN_AT = -56;
  var OPEN_X = -168;

  var root = document.querySelector('[data-pattern="swipe-actions"]');
  if (!root) return;

  var rows = Array.prototype.slice.call(root.querySelectorAll("[data-sw-row]"));
  var cue = root.querySelector("[data-sw-cue]");
  if (!rows.length) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function setOpen(row, next) {
    row.classList.toggle("is-open", next);
    var face = row.querySelector("[data-sw-face]");
    if (face) face.style.translate = "";
    var key = row.querySelector("[data-sw-key]");
    if (key) key.setAttribute("aria-expanded", next ? "true" : "false");
  }

  function closeOthers(except) {
    rows.forEach(function (row) {
      if (row !== except) setOpen(row, false);
    });
  }

  rows.forEach(function (row) {
    var face = row.querySelector("[data-sw-face]");
    var key = row.querySelector("[data-sw-key]");
    if (!face) return;
    var track = null;

    face.addEventListener("pointerdown", function (event) {
      if (event.target.closest("[data-sw-key]")) return;
      if (event.button !== 0) return;
      track = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        base: row.classList.contains("is-open") ? OPEN_X : 0,
        drag: false
      };
    });

    face.addEventListener("pointermove", function (event) {
      if (!track || event.pointerId !== track.id || reduce.matches) return;
      var dx = event.clientX - track.x;
      var dy = event.clientY - track.y;
      if (!track.drag) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          track = null;
          return;
        }
        track.drag = true;
        face.setPointerCapture(event.pointerId);
      }
      var x = Math.min(0, Math.max(OPEN_X, track.base + dx));
      face.style.translate = x + "px 0";
    });

    function release(event) {
      if (!track || event.pointerId !== track.id) return;
      var dragged = track.drag;
      var dx = event.clientX - track.x;
      track = null;
      face.style.translate = "";
      if (!dragged) return;
      var open = row.classList.contains("is-open") ? dx < 24 : dx < OPEN_AT;
      closeOthers(open ? row : null);
      setOpen(row, open);
      say(open ? "Ações da " + row.dataset.swName + "." : "Linha fechada.");
    }

    face.addEventListener("pointerup", release);
    face.addEventListener("pointercancel", release);

    if (key) {
      key.addEventListener("click", function () {
        var open = !row.classList.contains("is-open");
        closeOthers(open ? row : null);
        setOpen(row, open);
        say(open ? "Ações da " + row.dataset.swName + "." : "Linha fechada.");
      });
    }

    row.addEventListener("click", function (event) {
      var act = event.target.closest("[data-sw-act]");
      if (!act) return;
      if (act.dataset.swAct === "archive") {
        row.classList.add("is-archived");
        setOpen(row, false);
        var name = row.querySelector("[data-sw-name]");
        if (name) name.textContent = row.dataset.swName + " arquivada";
        say(row.dataset.swName + " arquivada.");
        return;
      }
      var item = row.closest("[data-sw-item]");
      if (!item || item.classList.contains("is-leaving")) return;
      setOpen(row, false);
      if (reduce.matches) {
        item.remove();
        say(row.dataset.swName + " saiu.");
        return;
      }
      item.classList.add("is-leaving");
      window.setTimeout(function () {
        item.remove();
        say(row.dataset.swName + " saiu.");
      }, 300);
    });
  });
})();
