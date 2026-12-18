/* ============================================================
   27 · Nested accordion
   Escopo: [data-pattern="nested-accordion"]
   data-na-open fica no item. Fechar o pai não mexe nisso.
   Abrir o pai não abre filho. Um só fecha os irmãos.
   Abrir tudo, o primeiro nível e fechar são comandos:
   eles escrevem o aberto, o clique seguinte é que obedece
   o modo. O painel fechado recebe inert.
   Reduced motion está no CSS. Aqui não há timer de altura.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="nested-accordion"]');
  if (!root) return;

  var tree = root.querySelector("[data-na]");
  var cue = root.querySelector("[data-na-cue]");
  if (!tree) return;

  var mode = "many";

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function items() {
    return Array.prototype.slice.call(tree.querySelectorAll("[data-na-item]"));
  }

  function childPart(item, className) {
    var i;
    for (i = 0; i < item.children.length; i++) {
      if (item.children[i].classList.contains(className)) return item.children[i];
    }
    return null;
  }

  function titleOf(item) {
    var head = childPart(item, "na__head");
    var title = head ? head.querySelector(".na__title") : null;
    return title ? title.textContent : "";
  }

  function isOpen(item) {
    return item.getAttribute("data-na-open") === "true";
  }

  function keptInside(item) {
    var panel = childPart(item, "na__panel");
    if (!panel) return false;
    var nested = panel.querySelectorAll("[data-na-item]");
    var i;
    for (i = 0; i < nested.length; i++) {
      if (isOpen(nested[i])) return true;
    }
    return false;
  }

  function paint(item) {
    var open = isOpen(item);
    var head = childPart(item, "na__head");
    var panel = childPart(item, "na__panel");
    var button = head ? head.querySelector(".na__trigger") : null;
    if (button) button.setAttribute("aria-expanded", open ? "true" : "false");
    if (!panel) return;
    if (open) panel.removeAttribute("inert");
    else panel.setAttribute("inert", "");
  }

  function setOpen(item, open) {
    item.setAttribute("data-na-open", open ? "true" : "false");
    paint(item);
  }

  function siblings(item) {
    var parent = item.parentElement;
    if (!parent) return [];
    return Array.prototype.filter.call(parent.children, function (el) {
      return el !== item && el.hasAttribute("data-na-item");
    });
  }

  function depth(item) {
    var count = 0;
    var parent = item.parentElement;
    while (parent && parent !== tree) {
      if (parent.hasAttribute("data-na-item")) count += 1;
      parent = parent.parentElement;
    }
    return count;
  }

  function toggle(item) {
    var name = titleOf(item);
    if (isOpen(item)) {
      setOpen(item, false);
      say(keptInside(item) ? name + " fechou. O que estava aberto por dentro continua." : name + " fechou.");
      return;
    }
    var shut = false;
    if (mode === "one") {
      siblings(item).forEach(function (sib) {
        if (!isOpen(sib)) return;
        setOpen(sib, false);
        shut = true;
      });
    }
    setOpen(item, true);
    if (shut) say(name + " abriu. O irmão fechou, e o de dentro dele ficou guardado.");
    else if (keptInside(item)) say(name + " abriu. O que já estava aberto por dentro voltou junto.");
    else say(name + " abriu.");
  }

  function eachGroup(fn) {
    var seen = [];
    items().forEach(function (item) {
      var parent = item.parentElement;
      if (!parent || seen.indexOf(parent) !== -1) return;
      seen.push(parent);
      fn(Array.prototype.filter.call(parent.children, function (el) {
        return el.hasAttribute("data-na-item");
      }));
    });
  }

  function setMode(next) {
    if (next !== "one" && next !== "many") return;
    mode = next;
    tree.setAttribute("data-na-current", next);
    Array.prototype.forEach.call(tree.querySelectorAll("[data-na-mode]"), function (button) {
      if (!button.hasAttribute("data-na-mode") || button === tree) return;
      button.setAttribute("aria-pressed", button.getAttribute("data-na-mode") === next ? "true" : "false");
    });
    if (next === "one") {
      eachGroup(function (group) {
        var seenOpen = false;
        group.forEach(function (item) {
          if (!isOpen(item)) return;
          if (seenOpen) setOpen(item, false);
          else seenOpen = true;
        });
      });
      say("Um só por grupo. Ficou o primeiro que já estava aberto.");
      return;
    }
    say("Vários podem ficar abertos.");
  }

  function run(act) {
    if (act === "all") {
      items().forEach(function (item) { setOpen(item, true); });
      say("Tudo aberto. No modo um só, o próximo clique fecha o irmão.");
      return;
    }
    if (act === "first") {
      items().forEach(function (item) { setOpen(item, depth(item) === 0); });
      say("Só o primeiro nível. O de dentro fechou.");
      return;
    }
    if (act === "none") {
      items().forEach(function (item) { setOpen(item, false); });
      say("Tudo fechado.");
    }
  }

  tree.addEventListener("click", function (event) {
    var modeButton = event.target.closest("[data-na-mode]");
    if (modeButton && tree.contains(modeButton) && modeButton !== tree) {
      setMode(modeButton.getAttribute("data-na-mode"));
      return;
    }
    var act = event.target.closest("[data-na-act]");
    if (act && tree.contains(act)) {
      run(act.getAttribute("data-na-act"));
      return;
    }
    var button = event.target.closest(".na__trigger");
    if (!button || !tree.contains(button)) return;
    var item = button.parentElement && button.parentElement.parentElement;
    if (!item || !item.hasAttribute("data-na-item")) return;
    toggle(item);
  });

  tree.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    var button = event.target.closest ? event.target.closest(".na__trigger") : null;
    if (!button) return;
    var list = Array.prototype.filter.call(tree.querySelectorAll(".na__trigger"), function (node) {
      return !node.closest("[inert]");
    });
    var index = list.indexOf(button);
    if (index < 0) return;
    var next = index + (event.key === "ArrowDown" ? 1 : -1);
    if (next < 0 || next >= list.length) return;
    event.preventDefault();
    list[next].focus();
  });

  items().forEach(paint);
})();
