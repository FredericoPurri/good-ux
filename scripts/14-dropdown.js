/* ============================================================
   14 · Dropdown
   Escopo: [data-pattern="dropdown"]
   A lista substitui o valor do campo. Não dispara ação.
   Setas movem o foco entre as opções. Enter escolhe.
   Letras pulam para a opção que começa com o que foi
   digitado, numa janela de 500 ms.
   Clique fora fecha e não muda o valor.
   Fechar espera o box subir. O hidden só entra no fim.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="dropdown"]');
  if (!root) return;

  var wrap = root.querySelector("[data-dd]");
  var button = root.querySelector("[data-dd-button]");
  var value = root.querySelector("[data-dd-value]");
  var list = root.querySelector("[data-dd-list]");
  var cue = root.querySelector("[data-dd-status]");
  if (!wrap || !button || !value || !list) return;

  var options = Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
  var open = false;
  var buffer = "";
  var bufferTimer = 0;

  function selectedIndex() {
    var index = options.findIndex(function (option) {
      return option.getAttribute("aria-selected") === "true";
    });
    return index < 0 ? 0 : index;
  }

  var closeTimer = 0;

  function setOpen(next) {
    window.clearTimeout(closeTimer);
    if (next) {
      var wasClosing = wrap.classList.contains("is-closing");
      wrap.classList.remove("is-closing");
      list.hidden = false;
      if (!wasClosing) void list.offsetWidth;
      open = true;
      wrap.classList.add("is-open");
      button.setAttribute("aria-expanded", "true");
      return;
    }
    if (!open) return;
    open = false;
    button.setAttribute("aria-expanded", "false");
    wrap.classList.remove("is-open");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      list.hidden = true;
      return;
    }
    wrap.classList.add("is-closing");
    closeTimer = window.setTimeout(function () {
      wrap.classList.remove("is-closing");
      list.hidden = true;
    }, 440);
  }

  function choose(option) {
    options.forEach(function (item) {
      item.setAttribute("aria-selected", item === option ? "true" : "false");
    });
    value.textContent = option.textContent.trim();
    if (cue) cue.textContent = "Lugar: " + value.textContent + ".";
    setOpen(false);
    button.focus();
  }

  function focusAt(index) {
    var next = (index + options.length) % options.length;
    options[next].focus();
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

  document.addEventListener("pointerdown", function (event) {
    if (!open) return;
    if (wrap.contains(event.target)) return;
    setOpen(false);
  });

  setOpen(false);
})();
