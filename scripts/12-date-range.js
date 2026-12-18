/* ============================================================
   12 · Date range
   Escopo: [data-pattern="date-range"]
   WEEK_START 0 = domingo. Para segunda, use 1 e gere a grade
   com (getDay() - WEEK_START + 7) % 7.
   Primeiro clique marca o início e limpa o fim.
   Segundo clique marca o fim e fecha o calendário.
   Se vier antes, os dois trocam.
   Com início e sem fim, o hover pinta a prévia (.is-preview).
   Datas são meia-noite local. Não compare com toISOString.
   ============================================================ */
(function () {
  "use strict";

  var WEEK_START = 0;
  var WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];
  var MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var SHORT = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  var root = document.querySelector('[data-pattern="date-range"]');
  if (!root) return;

  var wrap = root.querySelector("[data-dr]");
  var pop = root.querySelector("[data-dr-pop]");
  var grid = root.querySelector("[data-dr-grid]");
  var label = root.querySelector("[data-dr-label]");
  var startNode = root.querySelector("[data-dr-start]");
  var endNode = root.querySelector("[data-dr-end]");
  var cue = root.querySelector("[data-dr-status]");
  var fields = Array.prototype.slice.call(root.querySelectorAll("[data-dr-open]"));
  if (!wrap || !pop || !grid || !label || !startNode || !endNode) return;

  var today = strip(new Date());
  var view = new Date(today.getFullYear(), today.getMonth(), 1);
  var start = null;
  var end = null;
  var hover = null;
  var open = false;
  var activeField = "start";

  function strip(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function same(a, b) {
    return !!a && !!b && a.getTime() === b.getTime();
  }

  function keyOf(date) {
    return date.getFullYear() + "-" + date.getMonth() + "-" + date.getDate();
  }

  function short(date) {
    if (!date) return "Escolher";
    return date.getDate() + " " + SHORT[date.getMonth()];
  }

  function full(date) {
    return date.getDate() + " de " + MONTHS[date.getMonth()] + " de " + date.getFullYear();
  }

  function say() {
    startNode.textContent = short(start);
    endNode.textContent = short(end);
    if (!cue) return;
    if (start && end) cue.textContent = short(start) + " até " + short(end) + ".";
    else if (start) cue.textContent = "Início em " + short(start) + ". Escolha o até.";
    else cue.textContent = "Escolha o de, depois o até.";
  }

  function inBetween(day, from, to) {
    if (!from || !to || same(from, to)) return false;
    var time = day.getTime();
    var a = from.getTime();
    var b = to.getTime();
    return time > Math.min(a, b) && time < Math.max(a, b);
  }

  function mark(button, day) {
    var previewEnd = !end && hover ? hover : null;
    var previewCap = previewEnd && start && !end && !same(day, start) && same(day, previewEnd);
    button.classList.toggle("is-out", day.getMonth() !== view.getMonth());
    button.classList.toggle("is-today", same(day, today));
    button.classList.toggle("is-start", same(day, start) || (previewCap && day.getTime() < start.getTime()));
    button.classList.toggle("is-end", same(day, end) || (previewCap && day.getTime() > start.getTime()));
    button.classList.toggle("is-between", inBetween(day, start, end));
    button.classList.toggle("is-preview", !inBetween(day, start, end) && !!(previewEnd && inBetween(day, start, previewEnd)));
    var name = full(day);
    if (same(day, start)) name += ", início";
    if (same(day, end)) name += ", fim";
    button.setAttribute("aria-label", name);
  }

  function restyle() {
    Array.prototype.forEach.call(grid.querySelectorAll(".dr__day"), function (button) {
      mark(button, fromKey(button.dataset.key));
    });
  }

  function paint() {
    label.textContent = MONTHS[view.getMonth()] + " " + view.getFullYear();
    grid.textContent = "";
    var first = new Date(view.getFullYear(), view.getMonth(), 1);
    var lead = (first.getDay() - WEEK_START + 7) % 7;
    var index;
    for (index = 0; index < 42; index += 1) {
      var day = new Date(view.getFullYear(), view.getMonth(), 1 - lead + index);
      var button = document.createElement("button");
      button.type = "button";
      button.className = "dr__day";
      button.dataset.key = keyOf(day);
      var span = document.createElement("span");
      span.textContent = String(day.getDate());
      button.appendChild(span);
      mark(button, day);
      button.addEventListener("click", function (event) {
        pick(event.currentTarget.dataset.key);
      });
      button.addEventListener("pointerenter", function (event) {
        if (!start || end) return;
        var next = fromKey(event.currentTarget.dataset.key);
        if (hover && same(hover, next)) return;
        hover = next;
        restyle();
      });
      grid.appendChild(button);
    }
  }

  function fromKey(key) {
    var parts = key.split("-");
    return new Date(Number(parts[0]), Number(parts[1]), Number(parts[2]));
  }

  function pick(key) {
    var day = fromKey(key);
    var complete = false;
    if (!start || end) {
      start = day;
      end = null;
    } else if (day.getTime() < start.getTime()) {
      end = start;
      start = day;
      complete = true;
    } else {
      end = day;
      complete = true;
    }
    hover = null;
    if (day.getMonth() !== view.getMonth() || day.getFullYear() !== view.getFullYear()) {
      view = new Date(day.getFullYear(), day.getMonth(), 1);
    }
    say();
    paint();
    if (complete) setOpen(false);
  }

  function shift(delta) {
    view = new Date(view.getFullYear(), view.getMonth() + delta, 1);
    paint();
  }

  var closeToken = 0;

  function finishClose(token) {
    if (token !== closeToken) return;
    wrap.classList.remove("is-closing");
    pop.hidden = true;
  }

  function setOpen(next, field) {
    if (next) {
      closeToken += 1;
      open = true;
      wrap.classList.remove("is-closing");
      pop.hidden = false;
      void pop.offsetWidth;
      wrap.classList.add("is-open");
      fields.forEach(function (item) {
        var on = item.dataset.drOpen === (field || activeField);
        item.classList.toggle("is-active", on);
        item.setAttribute("aria-expanded", on ? "true" : "false");
      });
      activeField = field || activeField;
      paint();
      return;
    }
    if (!open) return;
    open = false;
    fields.forEach(function (item) {
      item.classList.remove("is-active");
      item.setAttribute("aria-expanded", "false");
    });
    wrap.classList.remove("is-open");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pop.hidden = true;
      return;
    }
    wrap.classList.add("is-closing");
    var token = closeToken + 1;
    closeToken = token;
    pop.addEventListener("animationend", function onEnd(event) {
      if (event.target !== pop) return;
      pop.removeEventListener("animationend", onEnd);
      finishClose(token);
    });
    window.setTimeout(function () { finishClose(token); }, 280);
  }

  fields.forEach(function (field) {
    field.setAttribute("aria-expanded", "false");
    field.addEventListener("click", function () {
      if (open && activeField === field.dataset.drOpen) setOpen(false);
      else setOpen(true, field.dataset.drOpen);
    });
  });

  root.querySelector("[data-dr-prev]").addEventListener("click", function () { shift(-1); });
  root.querySelector("[data-dr-next]").addEventListener("click", function () { shift(1); });
  root.querySelector("[data-dr-clear]").addEventListener("click", function () {
    start = null;
    end = null;
    hover = null;
    say();
    paint();
  });

  grid.addEventListener("pointerleave", function () {
    if (!hover || end) return;
    hover = null;
    restyle();
  });

  grid.addEventListener("keydown", function (event) {
    var buttons = Array.prototype.slice.call(grid.querySelectorAll(".dr__day"));
    var index = buttons.indexOf(document.activeElement);
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (index < 0) return;
    var next = index;
    if (event.key === "ArrowRight") next = index + 1;
    else if (event.key === "ArrowLeft") next = index - 1;
    else if (event.key === "ArrowDown") next = index + 7;
    else if (event.key === "ArrowUp") next = index - 7;
    else return;
    event.preventDefault();
    if (next < 0 || next >= buttons.length) return;
    buttons[next].focus();
  });

  document.addEventListener("pointerdown", function (event) {
    if (!open) return;
    if (wrap.contains(event.target)) return;
    setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && open) setOpen(false);
  });

  WEEKDAYS.slice(WEEK_START).concat(WEEKDAYS.slice(0, WEEK_START)).forEach(function (letter) {
    var span = document.createElement("span");
    span.textContent = letter;
    root.querySelector("[data-dr-week]").appendChild(span);
  });

  say();
  paint();
})();
