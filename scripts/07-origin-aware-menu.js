/* ============================================================
   07 · Origin aware menu
   Escopo: [data-pattern="origin-aware-menu"]
   Clique: transform-origin = ponto do ponteiro menos a
   caixa do menu (getBoundingClientRect já inclui o translate
   visual; a origem em px é a caixa de borda, e bate).
   Teclado (detail === 0, ou keydown): origem no centro do
   gatilho, y = 0, para crescer a partir do botão.
   A classe .is-open entra no frame seguinte, senão não há
   transição a partir da escala fechada.
   Escape, clique fora e escolha fecham. inert tira o menu
   fechado da tabulação.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="origin-aware-menu"]');
  if (!root) return;

  var wrap = root.querySelector("[data-oa]");
  var trigger = root.querySelector("[data-oa-trigger]");
  var pop = root.querySelector("[data-oa-pop]");
  var cue = root.querySelector("[data-oa-status]");
  if (!wrap || !trigger || !pop) return;

  var items = Array.prototype.slice.call(pop.querySelectorAll('[role="menuitem"]'));
  var open = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function setOpen(next) {
    open = next;
    pop.classList.toggle("is-open", next);
    trigger.setAttribute("aria-expanded", next ? "true" : "false");
    pop.setAttribute("aria-hidden", next ? "false" : "true");
    if ("inert" in pop) pop.inert = !next;
  }

  function originFrom(event, rect) {
    var fromPointer = event && event.type !== "keydown" && event.detail !== 0 && typeof event.clientX === "number";
    if (fromPointer) {
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      };
    }
    var triggerRect = trigger.getBoundingClientRect();
    return {
      x: triggerRect.left + triggerRect.width / 2 - rect.left,
      y: 0
    };
  }

  /*
    Mede com scale 1. Com scale 0.9, getBoundingClientRect é a caixa
    já encolhida, e transform-origin em px é a caixa de borda.
    Os dois espaços não batem. Por isso o scale inline some antes do frame.
  */
  function openMenu(event, focusIndex) {
    setOpen(false);
    pop.style.scale = "1";
    var rect = pop.getBoundingClientRect();
    var point = originFrom(event, rect);
    pop.style.transformOrigin = Math.round(point.x) + "px " + Math.round(point.y) + "px";
    pop.style.scale = "";

    function reveal() {
      setOpen(true);
      if (typeof focusIndex === "number") focusItem(focusIndex);
    }

    if (reduce.matches) {
      reveal();
      return;
    }
    requestAnimationFrame(reveal);
  }

  function closeMenu(focusTrigger) {
    if (!open && !pop.classList.contains("is-open")) return;
    setOpen(false);
    if (focusTrigger) trigger.focus();
  }

  function focusItem(index) {
    if (!items.length) return;
    var next = (index + items.length) % items.length;
    items[next].focus();
  }

  trigger.addEventListener("click", function (event) {
    if (open) closeMenu(false);
    else openMenu(event);
  });

  trigger.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) openMenu(event, 0);
      else focusItem(0);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      closeMenu(true);
    }
  });

  items.forEach(function (item, index) {
    item.addEventListener("click", function () {
      say("Você escolheu " + item.textContent.trim() + ".");
      closeMenu(true);
    });
    item.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        focusItem(index + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        focusItem(index - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        focusItem(0);
      } else if (event.key === "End") {
        event.preventDefault();
        focusItem(items.length - 1);
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
      }
    });
  });

  document.addEventListener("pointerdown", function (event) {
    if (!open) return;
    if (wrap.contains(event.target)) return;
    closeMenu(false);
  });

  setOpen(false);
})();
