/* ============================================================
   08 · Search expand
   Escopo: [data-pattern="search-expand"]
   .is-open na form. O ícone tem aria-expanded.
   O X limpa o texto e devolve a lista. A busca continua aberta.
   Escape faz o mesmo; Escape de novo recolhe, se estiver vazio.
   Clique fora recolhe só quando o campo está vazio.
   O filtro é local, nos data-label. O recorte do <mark>
   usa nós de texto, nunca innerHTML da consulta.
   Setas movem aria-selected. Enter escolhe.
   Num produto, ligue também aria-activedescendant.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="search-expand"]');
  if (!root) return;

  var form = root.querySelector("[data-sx]");
  var icon = root.querySelector("[data-sx-open]");
  var input = root.querySelector("[data-sx-input]");
  var clear = root.querySelector("[data-sx-clear]");
  var list = root.querySelector("[data-sx-list]");
  var empty = root.querySelector("[data-sx-empty]");
  var cue = root.querySelector("[data-sx-status]");
  if (!form || !icon || !input || !list) return;

  var options = Array.prototype.slice.call(list.querySelectorAll("[data-label]"));
  var cursor = -1;

  function fold(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function paint(button, query) {
    var label = button.dataset.label || "";
    button.textContent = "";
    if (!query) {
      button.textContent = label;
      return;
    }
    var folded = fold(label);
    var at = folded.indexOf(query);
    if (at < 0 || folded.length !== label.length) {
      button.textContent = label;
      return;
    }
    button.appendChild(document.createTextNode(label.slice(0, at)));
    var mark = document.createElement("mark");
    mark.textContent = label.slice(at, at + query.length);
    button.appendChild(mark);
    button.appendChild(document.createTextNode(label.slice(at + query.length)));
  }

  function visible() {
    return options.filter(function (button) {
      return !button.parentElement.hidden;
    });
  }

  function setCursor(index) {
    var shown = visible();
    shown.forEach(function (button) {
      button.setAttribute("aria-selected", "false");
    });
    if (!shown.length) {
      cursor = -1;
      return;
    }
    cursor = (index + shown.length) % shown.length;
    shown[cursor].setAttribute("aria-selected", "true");
  }

  function filter() {
    var query = fold(input.value.trim());
    var count = 0;
    options.forEach(function (button) {
      var match = !query || fold(button.dataset.label || "").indexOf(query) !== -1;
      button.parentElement.hidden = !match;
      if (match) count += 1;
      paint(button, query);
    });
    if (empty) empty.hidden = count !== 0;
    if (clear) clear.hidden = !form.classList.contains("is-open") || !query;
    cursor = -1;
    if (!form.classList.contains("is-open")) return;
    if (!query) {
      var total = options.length;
      say(total + (total === 1 ? " gesto. Digite para filtrar." : " gestos. Digite para filtrar."));
    }
    else if (!count) say("Nenhum gesto com esse nome.");
    else say(count + (count > 1 ? " gestos encontrados." : " gesto encontrado."));
  }

  function open() {
    form.classList.add("is-open");
    icon.setAttribute("aria-expanded", "true");
    icon.setAttribute("aria-label", "Recolher busca");
    input.tabIndex = 0;
    list.hidden = false;
    filter();
    input.focus();
  }

  function close() {
    form.classList.remove("is-open");
    icon.setAttribute("aria-expanded", "false");
    icon.setAttribute("aria-label", "Abrir busca");
    input.tabIndex = -1;
    list.hidden = true;
    if (clear) clear.hidden = true;
    say("A busca está recolhida.");
  }

  function wipe() {
    input.value = "";
    filter();
    input.focus();
  }

  function choose(button) {
    input.value = button.dataset.label || "";
    filter();
    say("Escolheu " + input.value + ".");
  }

  icon.addEventListener("click", function () {
    if (form.classList.contains("is-open")) close();
    else open();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var shown = visible();
    var chosen = shown[cursor] || shown[0];
    if (chosen) choose(chosen);
  });

  input.addEventListener("input", filter);

  if (clear) {
    clear.addEventListener("click", wipe);
  }

  form.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    event.preventDefault();
    if (input.value) {
      wipe();
      return;
    }
    close();
    icon.focus();
  });

  input.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setCursor(cursor + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setCursor(cursor < 0 ? visible().length - 1 : cursor - 1);
    }
  });

  options.forEach(function (button) {
    button.addEventListener("click", function () {
      choose(button);
    });
  });

  document.addEventListener("pointerdown", function (event) {
    if (!form.classList.contains("is-open")) return;
    if (root.contains(event.target)) return;
    if (input.value.trim()) return;
    close();
  });

  input.tabIndex = -1;
  list.hidden = true;
})();
