/* ============================================================
   31 · Scrollspy navigation
   Escopo: [data-pattern="scrollspy"]
   Cada corte tem o próprio scroller. A conta é o
   scrollTop mais a faixa, não um observer que pisca
   na fronteira. O clique rola o miolo e não a página.
   O item ativo do menu horizontal entra na vista.
   Reduced motion rola sem suavidade.
   ============================================================ */
(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="scrollspy"]');
  if (!root) return;

  var cue = root.querySelector("[data-sy-cue]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var seen = {};
  var seenGroup = {};
  var driving = false;

  var kinds = {
    vertical: "Lateral",
    horizontal: "Horizontal",
    nested: "Aninhado"
  };

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function demos() {
    return Array.prototype.slice.call(root.querySelectorAll("[data-sy-demo]"));
  }

  function sectionsOf(port) {
    return Array.prototype.slice.call(port.querySelectorAll("[data-sy-id]"));
  }

  function smoothOn() {
    return root.getAttribute("data-sy-smooth") !== "off" && !reduce.matches;
  }

  function coverOf(port) {
    var head = port.querySelector("[data-sy-head]");
    var cover = head ? head.offsetHeight : 0;
    var demo = port.closest("[data-sy-demo]");
    var nav = port.querySelector("[data-sy-nav]");
    if (demo && demo.getAttribute("data-sy-demo") === "horizontal" && port.classList.contains("is-sticky") && nav) {
      cover += nav.offsetHeight;
    }
    return cover;
  }

  function currentSection(port) {
    var list = sectionsOf(port);
    if (!list.length) return null;
    var line = port.scrollTop + coverOf(port) + 2;
    var hit = list[0];
    var i;
    for (i = 0; i < list.length; i++) {
      if (list[i].offsetTop <= line + 1) hit = list[i];
    }
    var nearEnd = port.scrollTop + port.clientHeight >= port.scrollHeight - 2;
    if (nearEnd) hit = list[list.length - 1];
    return hit;
  }

  function visibleButtons(nav) {
    return Array.prototype.filter.call(nav.querySelectorAll("button"), function (btn) {
      return btn.offsetParent !== null;
    });
  }

  function placeMark(nav, button) {
    var mark = nav.querySelector("[data-sy-mark]");
    if (!mark || !button) return;
    if (nav.classList.contains("sy__nav--row")) {
      mark.style.translate = button.offsetLeft + "px 0";
      mark.style.width = button.offsetWidth + "px";
      mark.style.height = "2px";
      return;
    }
    mark.style.translate = "0 " + button.offsetTop + "px";
    mark.style.height = button.offsetHeight + "px";
    mark.style.width = "2px";
  }

  function reveal(nav, button) {
    if (!nav.classList.contains("sy__nav--row") || !button) return;
    var left = button.offsetLeft;
    var right = left + button.offsetWidth;
    if (left < nav.scrollLeft) nav.scrollTo({ left: Math.max(0, left - 8), behavior: "auto" });
    else if (right > nav.scrollLeft + nav.clientWidth) {
      nav.scrollTo({ left: right - nav.clientWidth + 8, behavior: "auto" });
    }
  }

  function nameOf(port, id) {
    var btn = port.querySelector('[data-sy-go="' + id + '"]');
    if (btn) return btn.textContent.trim();
    var section = port.querySelector('[data-sy-id="' + id + '"]');
    var heading = section ? section.querySelector("h3, h4") : null;
    return heading ? heading.textContent.trim() : id;
  }

  function paint(port, quiet) {
    var hit = currentSection(port);
    if (!hit) return;
    var demo = port.closest("[data-sy-demo]");
    var kind = demo ? demo.getAttribute("data-sy-demo") : "";
    var flat = demo && demo.getAttribute("data-sy-tree") === "flat";
    var id = hit.getAttribute("data-sy-id");
    var parent = hit.getAttribute("data-sy-parent") || id;
    var nav = port.querySelector("[data-sy-nav]");
    if (!nav) return;
    var target = flat ? parent : id;
    var active = null;
    var entered = seenGroup[kind] !== parent;
    Array.prototype.forEach.call(nav.querySelectorAll("[data-sy-group]"), function (group) {
      var mine = group.getAttribute("data-sy-group") === parent;
      group.classList.toggle("is-on", mine);
      if (!mine || flat || !entered) return;
      var subs = group.querySelector(".sy__subs");
      var fold = group.querySelector("[data-sy-fold]");
      if (subs) subs.hidden = false;
      if (fold) fold.setAttribute("aria-expanded", "true");
    });
    if (!flat) seenGroup[kind] = parent;
    Array.prototype.forEach.call(nav.querySelectorAll("[data-sy-go]"), function (btn) {
      var on = btn.getAttribute("data-sy-go") === target && btn.offsetParent !== null;
      if (on) {
        btn.setAttribute("aria-current", "true");
        active = btn;
      } else btn.removeAttribute("aria-current");
    });
    if (!active) {
      Array.prototype.forEach.call(nav.querySelectorAll("[data-sy-go]"), function (btn) {
        var on = btn.getAttribute("data-sy-go") === parent && btn.offsetParent !== null;
        if (on && !active) {
          btn.setAttribute("aria-current", "true");
          active = btn;
        }
      });
    }
    placeMark(nav, active);
    reveal(nav, active);
    if (!quiet && seen[kind] && seen[kind] !== target) {
      say((kinds[kind] || "Seção") + ". " + nameOf(port, target) + ".");
    }
    seen[kind] = target;
  }

  function stickHeight(port) {
    var head = port.querySelector("[data-sy-head]");
    var height = head ? head.offsetHeight : 0;
    port.style.setProperty("--sy-stick", height + "px");
  }

  function trail(port) {
    var sheet = port.querySelector(".sy__sheet");
    if (!sheet) return;
    var room = port.clientHeight - coverOf(port);
    if (room < 48) room = 48;
    sheet.style.paddingBottom = room + "px";
  }

  function apply() {
    var sticky = root.getAttribute("data-sy-sticky") !== "off";
    var end = root.getAttribute("data-sy-side") === "end";
    var offset = root.getAttribute("data-sy-offset") || "0";
    var tree = root.getAttribute("data-sy-tree") !== "flat";
    demos().forEach(function (demo) {
      var port = demo.querySelector("[data-sy-port]");
      if (!port) return;
      port.classList.toggle("is-sticky", sticky);
      port.classList.toggle("is-end", end);
      port.setAttribute("data-sy-offset", offset);
      if (demo.getAttribute("data-sy-demo") === "nested") {
        demo.setAttribute("data-sy-tree", tree ? "tree" : "flat");
      }
      stickHeight(port);
      trail(port);
      paint(port, true);
    });
  }

  function go(port, id) {
    var section = port.querySelector('[data-sy-id="' + id + '"]');
    if (!section) return;
    var top = section.offsetTop - coverOf(port);
    if (top < 0) top = 0;
    driving = true;
    port.scrollTo({ top: top, behavior: smoothOn() ? "smooth" : "auto" });
    var demo = port.closest("[data-sy-demo]");
    var kind = demo ? demo.getAttribute("data-sy-demo") : "";
    say((kinds[kind] || "Seção") + ". Foi para " + nameOf(port, id) + ".");
    seen[kind] = id;
    function done() {
      driving = false;
      paint(port, true);
    }
    if ("onscrollend" in port) {
      port.addEventListener("scrollend", function once() {
        port.removeEventListener("scrollend", once);
        done();
      });
    } else window.setTimeout(done, smoothOn() ? 700 : 40);
  }

  function control(event, selector) {
    var node = event.target.closest(selector);
    if (!node || node === root || node.tagName !== "BUTTON" || !root.contains(node)) return null;
    return node;
  }

  root.addEventListener("click", function (event) {
    var side = control(event, "[data-sy-side]");
    if (side) {
      root.setAttribute("data-sy-side", side.getAttribute("data-sy-side"));
      press("[data-sy-side]", "data-sy-side", side.getAttribute("data-sy-side"));
      apply();
      say(side.getAttribute("data-sy-side") === "end"
        ? "O menu lateral foi para a direita. O horizontal fica no topo."
        : "O menu lateral foi para a esquerda. O horizontal fica no topo.");
      return;
    }
    var offset = control(event, "[data-sy-offset]");
    if (offset) {
      var value = offset.getAttribute("data-sy-offset");
      root.setAttribute("data-sy-offset", value);
      press("[data-sy-offset]", "data-sy-offset", value);
      apply();
      say(value === "0" ? "Sem faixa." : value === "32" ? "Faixa baixa." : "Faixa alta.");
      return;
    }
    var sticky = control(event, "[data-sy-sticky]");
    if (sticky) {
      var on = sticky.getAttribute("aria-pressed") !== "true";
      root.setAttribute("data-sy-sticky", on ? "on" : "off");
      sticky.setAttribute("aria-pressed", on ? "true" : "false");
      apply();
      say(on ? "O menu grudou." : "O menu rola junto.");
      return;
    }
    var smooth = control(event, "[data-sy-smooth]");
    if (smooth) {
      var soft = smooth.getAttribute("aria-pressed") !== "true";
      root.setAttribute("data-sy-smooth", soft ? "on" : "off");
      smooth.setAttribute("aria-pressed", soft ? "true" : "false");
      say(soft ? "A rolagem ficou suave." : "A rolagem ficou direta.");
      return;
    }
    var tree = control(event, "[data-sy-tree]");
    if (tree) {
      var hier = tree.getAttribute("aria-pressed") !== "true";
      root.setAttribute("data-sy-tree", hier ? "tree" : "flat");
      tree.setAttribute("aria-pressed", hier ? "true" : "false");
      seenGroup.nested = "";
      apply();
      say(hier ? "A navegação mostra os grupos." : "A navegação ficou só nos pais.");
      return;
    }
    var fold = control(event, "[data-sy-fold]");
    if (fold) {
      var group = fold.closest("[data-sy-group]");
      var subs = group ? group.querySelector(".sy__subs") : null;
      var open = fold.getAttribute("aria-expanded") !== "true";
      fold.setAttribute("aria-expanded", open ? "true" : "false");
      if (subs) subs.hidden = !open;
      var port = fold.closest("[data-sy-port]");
      if (port) paint(port, true);
      return;
    }
    var link = control(event, "[data-sy-go]");
    if (!link) return;
    var host = link.closest("[data-sy-port]");
    if (!host) return;
    event.preventDefault();
    go(host, link.getAttribute("data-sy-go"));
  });

  function press(selector, attr, value) {
    Array.prototype.forEach.call(root.querySelectorAll(selector), function (btn) {
      if (btn.tagName !== "BUTTON") return;
      btn.setAttribute("aria-pressed", btn.getAttribute(attr) === value ? "true" : "false");
    });
  }

  root.addEventListener("keydown", function (event) {
    var key = event.key;
    if (key !== "ArrowDown" && key !== "ArrowUp" && key !== "ArrowLeft" && key !== "ArrowRight") return;
    var port = event.target.closest("[data-sy-port]");
    if (!port || !root.contains(port)) return;
    if (event.target === port) {
      if (key !== "ArrowDown" && key !== "ArrowUp") return;
      event.preventDefault();
      port.scrollBy({ top: key === "ArrowDown" ? 80 : -80, behavior: smoothOn() ? "smooth" : "auto" });
      return;
    }
    var btn = event.target.closest("button");
    if (!btn) return;
    var nav = btn.closest("[data-sy-nav]");
    if (!nav) return;
    var row = nav.classList.contains("sy__nav--row");
    if (row && (key === "ArrowUp" || key === "ArrowDown")) return;
    if (!row && (key === "ArrowLeft" || key === "ArrowRight")) return;
    var all = visibleButtons(nav);
    var index = all.indexOf(btn);
    if (index < 0) return;
    var next = index + (key === "ArrowDown" || key === "ArrowRight" ? 1 : -1);
    if (next < 0 || next >= all.length) return;
    event.preventDefault();
    all[next].focus();
  });

  demos().forEach(function (demo) {
    var port = demo.querySelector("[data-sy-port]");
    if (!port) return;
    var ticking = false;
    port.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        paint(port, driving);
      });
    }, { passive: true });
  });

  window.addEventListener("resize", function () { apply(); });
  apply();
})();
