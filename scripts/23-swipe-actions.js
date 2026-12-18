/* ============================================================
   23 · Swipe actions
   Escopo: [data-pattern="swipe-actions"]
   Arrastar a face para a esquerda abre. O botão Ações
   faz o mesmo pelo teclado. Arquivar ofusca. Apagar
   implode e espera o vão fechar. De novo devolve o miolo.
   ============================================================ */
(function () {
  "use strict";

  var OPEN_AT = -56;
  var OPEN_X = -168;

  var root = document.querySelector('[data-pattern="swipe-actions"]');
  if (!root) return;

  var list = root.querySelector("[data-sw-list]");
  var again = root.querySelector("[data-sw-again]");
  var cue = root.querySelector("[data-sw-cue]");
  if (!list) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var seed = list.innerHTML;
  var opening = cue ? cue.textContent : "";
  var track = null;
  var life = 0;

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function rows() {
    return Array.prototype.slice.call(list.querySelectorAll("[data-sw-row]"));
  }

  function setOpen(row, next) {
    row.classList.toggle("is-open", next);
    var face = row.querySelector("[data-sw-face]");
    if (face) face.style.translate = "";
    var key = row.querySelector("[data-sw-key]");
    if (key) key.setAttribute("aria-expanded", next ? "true" : "false");
  }

  function closeOthers(except) {
    rows().forEach(function (row) {
      if (row !== except) setOpen(row, false);
    });
  }

  function shutFace(row) {
    var face = row.querySelector("[data-sw-face]");
    row.classList.remove("is-open");
    var key = row.querySelector("[data-sw-key]");
    if (key) key.setAttribute("aria-expanded", "false");
    if (!face) return;
    face.style.transition = "none";
    face.style.translate = "";
    face.getBoundingClientRect();
    face.style.transition = "";
  }

  list.addEventListener("pointerdown", function (event) {
    var row = event.target.closest("[data-sw-row]");
    var face = row && row.querySelector("[data-sw-face]");
    if (!row || !face || event.button !== 0) return;
    if (event.target.closest("[data-sw-key], [data-sw-act]")) return;
    if (!face.contains(event.target)) return;
    track = {
      id: event.pointerId,
      row: row,
      face: face,
      x: event.clientX,
      y: event.clientY,
      base: row.classList.contains("is-open") ? OPEN_X : 0,
      drag: false
    };
  });

  list.addEventListener("pointermove", function (event) {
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
      track.face.setPointerCapture(event.pointerId);
    }
    var x = Math.min(0, Math.max(OPEN_X, track.base + dx));
    track.face.style.translate = x + "px 0";
  });

  function release(event) {
    if (!track || event.pointerId !== track.id) return;
    var row = track.row;
    var face = track.face;
    var dragged = track.drag;
    var dx = event.clientX - track.x;
    track = null;
    face.style.translate = "";
    if (!dragged || !row.isConnected) return;
    var open = row.classList.contains("is-open") ? dx < 24 : dx < OPEN_AT;
    closeOthers(open ? row : null);
    setOpen(row, open);
    say(open ? "Ações da " + row.dataset.swName + "." : "Linha fechada.");
  }

  list.addEventListener("pointerup", release);
  list.addEventListener("pointercancel", release);

  function archive(row) {
    row.classList.add("is-archived");
    setOpen(row, false);
    var name = row.querySelector("[data-sw-name]");
    if (name) name.textContent = row.dataset.swName + " arquivada";
    say(row.dataset.swName + " arquivada.");
  }

  function removeItem(row) {
    var item = row.closest("[data-sw-item]");
    if (!item || item.classList.contains("is-leaving")) return;
    var name = row.dataset.swName;
    if (reduce.matches) {
      item.remove();
      say(name + " saiu.");
      return;
    }
    shutFace(row);
    item.classList.add("is-leaving");
    var stamp = life;
    var done = false;
    function end(event) {
      if (done || stamp !== life) return;
      if (event && event.propertyName !== "grid-template-rows") return;
      done = true;
      if (item.isConnected) item.remove();
      say(name + " saiu.");
    }
    item.addEventListener("transitionend", end);
    window.setTimeout(function () { end(); }, 760);
  }

  list.addEventListener("click", function (event) {
    var key = event.target.closest("[data-sw-key]");
    if (key) {
      var keyed = key.closest("[data-sw-row]");
      if (!keyed) return;
      var open = !keyed.classList.contains("is-open");
      closeOthers(open ? keyed : null);
      setOpen(keyed, open);
      say(open ? "Ações da " + keyed.dataset.swName + "." : "Linha fechada.");
      return;
    }
    var act = event.target.closest("[data-sw-act]");
    if (!act) return;
    var row = act.closest("[data-sw-row]");
    if (!row) return;
    if (act.dataset.swAct === "archive") {
      archive(row);
      return;
    }
    removeItem(row);
  });

  if (again) {
    again.addEventListener("click", function () {
      life += 1;
      track = null;
      list.innerHTML = seed;
      say(opening);
    });
  }
})();
