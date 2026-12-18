/* ============================================================
   28 · Hover reveal
   Escopo: [data-pattern="hover-reveal"]
   Hover e foco revelam no CSS. O toque e o Enter
   prendem .is-on, para não depender do ponteiro fino.
   As ações ficam inert até a linha estar aberta.
   O clique no verbo só fala. A linha continua.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="hover-reveal"]');
  if (!root) return;

  var cue = root.querySelector("[data-hr-cue]");

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function rows() {
    return Array.prototype.slice.call(root.querySelectorAll("[data-hr-row]"));
  }

  function titleOf(row) {
    var title = row.querySelector(".hr__title");
    return title ? title.textContent : "";
  }

  function kindOf(row) {
    var list = row.closest("[data-hr-kind]");
    return list ? list.getAttribute("data-hr-kind") : "";
  }

  function openNow(row) {
    return row.classList.contains("is-on") || row.matches(":hover") || row.contains(document.activeElement);
  }

  function paint(row) {
    var on = openNow(row);
    var hit = row.querySelector("[data-hr-hit]");
    if (hit) hit.setAttribute("aria-expanded", on ? "true" : "false");
    var acts = row.querySelector("[data-hr-acts]");
    if (!acts) return;
    if (on) acts.removeAttribute("inert");
    else if (!acts.contains(document.activeElement)) acts.setAttribute("inert", "");
  }

  function paintAll() {
    rows().forEach(paint);
  }

  function announce(row) {
    var name = titleOf(row);
    var kind = kindOf(row);
    if (kind === "inline") say(name + ". O detalhe entrou na mesma linha.");
    else if (kind === "below") say(name + ". A frase cresceu embaixo.");
    else say(name + ". Ver, editar e excluir.");
  }

  root.addEventListener("click", function (event) {
    var act = event.target.closest("[data-hr-act]");
    if (act && root.contains(act)) {
      var acted = act.closest("[data-hr-row]");
      say(act.textContent.trim() + " em " + titleOf(acted) + ". A linha continua.");
      return;
    }
    var hit = event.target.closest("[data-hr-hit]");
    if (!hit || !root.contains(hit)) return;
    var row = hit.closest("[data-hr-row]");
    var was = row.classList.contains("is-on");
    rows().forEach(function (item) { item.classList.remove("is-on"); });
    if (!was) row.classList.add("is-on");
    paintAll();
    if (was && !openNow(row)) say("A linha voltou ao compacto.");
    else announce(row);
  });

  root.addEventListener("mouseover", function (event) {
    var row = event.target.closest("[data-hr-row]");
    if (!row || !root.contains(row) || row.contains(event.relatedTarget)) return;
    paint(row);
    announce(row);
  });

  root.addEventListener("mouseout", function (event) {
    var row = event.target.closest("[data-hr-row]");
    if (!row || !root.contains(row) || row.contains(event.relatedTarget)) return;
    paint(row);
  });

  root.addEventListener("focusin", function (event) {
    var row = event.target.closest("[data-hr-row]");
    if (!row) return;
    paint(row);
    if (event.target.closest("[data-hr-hit]")) announce(row);
  });

  root.addEventListener("focusout", function (event) {
    var row = event.target.closest("[data-hr-row]");
    if (!row) return;
    window.setTimeout(function () { paint(row); }, 0);
  });

  root.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      var pinned = root.querySelector("[data-hr-row].is-on");
      rows().forEach(function (row) { row.classList.remove("is-on"); });
      paintAll();
      if (pinned && !openNow(pinned)) say("A linha voltou ao compacto.");
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    var hit = event.target.closest ? event.target.closest("[data-hr-hit]") : null;
    if (!hit || !root.contains(hit)) return;
    var list = hit.closest(".hr__list");
    var hits = Array.prototype.slice.call(list.querySelectorAll("[data-hr-hit]"));
    var index = hits.indexOf(hit);
    var next = index + (event.key === "ArrowDown" ? 1 : -1);
    if (next < 0 || next >= hits.length) return;
    event.preventDefault();
    hits[next].focus();
  });

  document.addEventListener("pointerdown", function (event) {
    if (root.contains(event.target)) return;
    var had = false;
    rows().forEach(function (row) {
      if (!row.classList.contains("is-on")) return;
      row.classList.remove("is-on");
      had = true;
    });
    if (had) {
      paintAll();
      if (!rows().some(openNow)) say("A linha voltou ao compacto.");
    }
  });

  paintAll();
})();
