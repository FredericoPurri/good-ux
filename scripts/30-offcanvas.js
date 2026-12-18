/* ============================================================
   30 · Offcanvas drawer
   Escopo: [data-pattern="offcanvas"]
   showModal() prende o foco e deixa o resto inert.
   O painel anima antes do close(), senão o navegador
   apaga a gaveta no primeiro frame. Escape espera a
   saída. O clique no véu só fecha se o controle deixar
   e se o ponteiro não começou dentro do painel.
   A página trava enquanto a gaveta está aberta.
   Reduced motion fecha na hora.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="offcanvas"]');
  if (!root) return;

  var dialog = root.querySelector("[data-oc]");
  var cue = root.querySelector("[data-oc-cue]");
  var status = root.querySelector("[data-oc-status]");
  var panel = root.querySelector(".oc__panel");
  if (!dialog || !panel) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var opener = null;
  var closing = false;
  var locked = false;
  var scrollY = 0;
  var downInside = false;
  var side = "right";
  var size = "media";
  var veil = true;
  var outside = true;
  var closeTimer = 0;

  var names = {
    right: "Direita",
    left: "Esquerda",
    bottom: "Baixo",
    detail: "Ficha"
  };

  function say(text) {
    if (cue) cue.textContent = text;
    if (status) status.textContent = text;
  }

  function lockPage() {
    if (locked) return;
    locked = true;
    scrollY = window.scrollY;
    var gap = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = gap + "px";
  }

  function unlockPage() {
    if (!locked) return;
    locked = false;
    document.documentElement.style.overflow = "";
    document.body.style.paddingRight = "";
    if (window.scrollY === scrollY) return;
    var scrolling = document.documentElement;
    var previous = scrolling.style.scrollBehavior;
    scrolling.style.scrollBehavior = "auto";
    window.scrollTo(0, scrollY);
    scrolling.style.scrollBehavior = previous;
  }

  function press(selector, attr, value) {
    Array.prototype.forEach.call(root.querySelectorAll(selector), function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute(attr) === value ? "true" : "false");
    });
  }

  function markSide(next) {
    Array.prototype.forEach.call(root.querySelectorAll(".oc__side"), function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-oc-open") === next ? "true" : "false");
    });
  }

  function showPane(next) {
    Array.prototype.forEach.call(dialog.querySelectorAll("[data-oc-pane]"), function (pane) {
      pane.hidden = pane.getAttribute("data-oc-pane") !== next;
    });
    var kicker = dialog.querySelector("[data-oc-kicker]");
    var title = dialog.querySelector("[data-oc-title]");
    if (kicker) kicker.textContent = names[next] || "Gaveta";
    if (title) {
      title.textContent = next === "detail" ? "Pedido 1842" : "A gaveta";
    }
  }

  function playIn() {
    panel.classList.remove("is-in");
    void panel.offsetWidth;
    panel.classList.add("is-in");
  }

  function setSize(value) {
    size = value;
    dialog.setAttribute("data-oc-size", value);
    press("[data-oc-width]", "data-oc-width", value);
  }

  function setVeil(on) {
    veil = on;
    dialog.classList.toggle("is-bare", !on);
    Array.prototype.forEach.call(root.querySelectorAll("[data-oc-veil]"), function (btn) {
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function setOutside(on) {
    outside = on;
    Array.prototype.forEach.call(root.querySelectorAll("[data-oc-outside]"), function (btn) {
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function sentence() {
    var where = names[side] || "Gaveta";
    var wide = size === "estreita" ? "estreita" : size === "larga" ? "larga" : "média";
    var veilText = veil ? "Véu aceso." : "Véu apagado.";
    var outText = outside ? " O clique fora fecha." : " O clique fora não fecha.";
    if (side === "bottom") return where + ". A folha usa a largura da tela. " + veilText + outText;
    return where + ". Largura " + wide + ". " + veilText + outText;
  }

  function focusClose() {
    var closer = dialog.querySelector("[data-oc-close]");
    if (closer) closer.focus();
  }

  function finish() {
    window.clearTimeout(closeTimer);
    closing = false;
    dialog.classList.remove("is-closing");
    panel.classList.remove("is-in");
    if (dialog.open) dialog.close();
    unlockPage();
    say("A gaveta fechou.");
    if (opener) opener.focus({ preventScroll: true });
  }

  function close() {
    if (!dialog.open || closing) return;
    if (reduce.matches) {
      finish();
      return;
    }
    closing = true;
    panel.classList.remove("is-in");
    dialog.classList.add("is-closing");
    var done = false;
    function end() {
      if (done) return;
      done = true;
      dialog.removeEventListener("animationend", onEnd);
      finish();
    }
    function onEnd(event) {
      if (event.target !== panel) return;
      end();
    }
    dialog.addEventListener("animationend", onEnd);
    closeTimer = window.setTimeout(end, 340);
  }

  function openFrom(button) {
    var next = button.getAttribute("data-oc-open");
    if (!next) return;
    if (!dialog.contains(button)) opener = button;
    side = next;
    if (next === "detail") setSize("larga");
    markSide(next);
    dialog.setAttribute("data-oc-side", next);
    showPane(next);
    say(sentence());
    if (dialog.open) {
      closing = false;
      window.clearTimeout(closeTimer);
      dialog.classList.remove("is-closing");
      if (!reduce.matches) playIn();
      return;
    }
    lockPage();
    dialog.showModal();
    if (!reduce.matches) playIn();
    focusClose();
  }

  root.addEventListener("click", function (event) {
    var launch = event.target.closest("[data-oc-open]");
    if (launch && root.contains(launch)) {
      openFrom(launch);
      return;
    }
    var widthBtn = event.target.closest("[data-oc-width]");
    if (widthBtn && root.contains(widthBtn)) {
      setSize(widthBtn.getAttribute("data-oc-width"));
      say(sentence());
      return;
    }
    var veilBtn = event.target.closest("[data-oc-veil]");
    if (veilBtn && root.contains(veilBtn)) {
      setVeil(veilBtn.getAttribute("aria-pressed") !== "true");
      say(sentence());
      return;
    }
    var outBtn = event.target.closest("[data-oc-outside]");
    if (outBtn && root.contains(outBtn)) {
      setOutside(outBtn.getAttribute("aria-pressed") !== "true");
      say(sentence());
      return;
    }
    var pick = event.target.closest("[data-oc-pick]");
    if (pick && root.contains(pick)) {
      say(pick.textContent.trim() + ". A gaveta continua.");
      return;
    }
    if (event.target.closest("[data-oc-save]")) {
      var arm = root.querySelector("#oc-arm");
      var note = arm && arm.value.trim() ? arm.value.trim() : "a armação";
      say("Salvou " + note + ". A gaveta continua.");
      return;
    }
    if (event.target.closest("[data-oc-ready]")) {
      say("Pedido 1842 marcado pronto. A gaveta continua.");
      return;
    }
    if (event.target.closest("[data-oc-close]")) close();
  });

  dialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    close();
  });

  dialog.addEventListener("pointerdown", function (event) {
    downInside = event.target !== dialog;
  });

  dialog.addEventListener("click", function (event) {
    if (event.target !== dialog) return;
    if (downInside) return;
    if (!outside) {
      say("O clique fora está desligado. A gaveta continua.");
      return;
    }
    close();
  });

  setSize(size);
  setVeil(veil);
  setOutside(outside);
  markSide(side);
  showPane(side);
})();
