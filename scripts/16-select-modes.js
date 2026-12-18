/* ============================================================
   16 · Select modes
   Escopo: [data-pattern="select-modes"]
   Simples: a escolha substitui o texto e a lista fecha.
   Múltiplo: cada clique soma ou tira, a lista fica, o
   campo ganha uma pastilha. O × da pastilha tira sem
   fechar. Trocar para simples guarda só o primeiro.
   Clique fora e Escape fecham nos dois modos.
   O box desce e sobe como no 14. O hidden espera o fim.
   No múltiplo, escolher não fecha.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="select-modes"]');
  if (!root) return;

  var box = root.querySelector("[data-sm]");
  var button = root.querySelector("[data-sm-button]");
  var value = root.querySelector("[data-sm-value]");
  var list = root.querySelector("[data-sm-list]");
  var chips = root.querySelector("[data-sm-chips]");
  var cue = root.querySelector("[data-sm-status]");
  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-sm-mode]"));
  if (!box || !button || !value || !list || !chips || !tabs.length) return;

  var options = Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
  var mode = "single";
  var open = false;
  var buffer = "";
  var bufferTimer = 0;
  var closeTimer = 0;

  function picked() {
    return options.filter(function (option) {
      return option.getAttribute("aria-selected") === "true";
    });
  }

  function paintChips(names) {
    chips.textContent = "";
    if (mode !== "multi") return;
    names.forEach(function (name) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "sm__chip";
      chip.setAttribute("aria-label", "Tirar " + name);
      var label = document.createElement("span");
      label.textContent = name;
      var mark = document.createElement("span");
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = "×";
      chip.appendChild(label);
      chip.appendChild(mark);
      chip.addEventListener("click", function () {
        options.forEach(function (option) {
          if (option.textContent.trim() === name) option.setAttribute("aria-selected", "false");
        });
        say();
      });
      chips.appendChild(chip);
    });
  }

  function say() {
    var names = picked().map(function (option) { return option.textContent.trim(); });
    var shown = names[0] || "Escolher";
    if (mode === "multi" && names.length) shown = names.join(", ");
    value.textContent = shown;
    box.classList.toggle("is-filled", mode === "multi" && names.length > 0);
    if (mode === "single") button.setAttribute("aria-label", "Na mesa, " + (names[0] || "nada escolhido"));
    else button.setAttribute("aria-label", names.length ? "Na mesa, " + names.join(", ") + ". Abrir a lista" : "Na mesa, nada escolhido. Abrir a lista");
    if (!cue) return;
    if (mode === "single") cue.textContent = names.length ? "Na mesa: " + names[0] + "." : "Um item. A lista fecha ao escolher.";
    else cue.textContent = names.length ? "Na mesa: " + names.join(", ") + "." : "Vários itens. A lista fica aberta.";
    paintChips(names);
  }

  function setOpen(next) {
    window.clearTimeout(closeTimer);
    if (next) {
      var wasClosing = box.classList.contains("is-closing");
      box.classList.remove("is-closing");
      list.hidden = false;
      if (!wasClosing) void list.offsetWidth;
      open = true;
      box.classList.add("is-open");
      button.setAttribute("aria-expanded", "true");
      return;
    }
    if (!open) return;
    open = false;
    button.setAttribute("aria-expanded", "false");
    box.classList.remove("is-open");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      list.hidden = true;
      return;
    }
    box.classList.add("is-closing");
    closeTimer = window.setTimeout(function () {
      box.classList.remove("is-closing");
      list.hidden = true;
    }, 480);
  }

  function focusAt(index) {
    options[(index + options.length) % options.length].focus();
  }

  function selectedIndex() {
    var index = options.findIndex(function (option) {
      return option.getAttribute("aria-selected") === "true";
    });
    return index < 0 ? 0 : index;
  }

  function choose(option) {
    if (mode === "single") {
      options.forEach(function (item) {
        item.setAttribute("aria-selected", item === option ? "true" : "false");
      });
      say();
      setOpen(false);
      button.focus();
      return;
    }
    var on = option.getAttribute("aria-selected") === "true";
    option.setAttribute("aria-selected", on ? "false" : "true");
    say();
  }

  function typeahead(char) {
    buffer += char.toLowerCase();
    window.clearTimeout(bufferTimer);
    bufferTimer = window.setTimeout(function () { buffer = ""; }, 500);
    var found = options.findIndex(function (option) {
      return option.textContent.trim().toLowerCase().indexOf(buffer) === 0;
    });
    if (found >= 0) focusAt(found);
  }

  function setMode(next) {
    mode = next;
    box.classList.toggle("is-single", next === "single");
    box.classList.toggle("is-multi", next === "multi");
    list.setAttribute("aria-multiselectable", next === "multi" ? "true" : "false");
    tabs.forEach(function (tab) {
      var on = tab.dataset.smMode === next;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
    if (next === "single") {
      var seen = false;
      options.forEach(function (option) {
        var on = option.getAttribute("aria-selected") === "true";
        if (on && !seen) seen = true;
        else if (on) option.setAttribute("aria-selected", "false");
      });
    }
    setOpen(false);
    say();
  }

  button.addEventListener("click", function () {
    if (open) setOpen(false);
    else {
      setOpen(true);
      focusAt(selectedIndex());
    }
  });

  button.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) setOpen(true);
      focusAt(event.key === "ArrowDown" ? selectedIndex() : selectedIndex() - 1);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  });

  options.forEach(function (option, index) {
    option.addEventListener("click", function () { choose(option); });
    option.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        focusAt(index + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        focusAt(index - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        focusAt(0);
      } else if (event.key === "End") {
        event.preventDefault();
        focusAt(options.length - 1);
      } else if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        button.focus();
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        choose(option);
      } else if (event.key.length === 1 && /\S/.test(event.key)) {
        typeahead(event.key);
      }
    });
  });

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { setMode(tab.dataset.smMode); });
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      var next = event.key === "ArrowRight" ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
      setMode(tabs[next].dataset.smMode);
      tabs[next].focus();
    });
  });

  document.addEventListener("pointerdown", function (event) {
    if (!open) return;
    if (box.contains(event.target)) return;
    setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && open) setOpen(false);
  });

  setMode("single");
})();
