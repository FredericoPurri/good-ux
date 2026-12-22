/* ============================================================
   F04 · Grids, Flex & Containers (layout-systems)
   HTML: foundation/index.html#layout-systems (trecho INÍCIO/FIM F04)
   CSS:  foundation/styles/F04-layout-systems.css
   Escopo: [data-pattern="layout-systems"] · 100% file:// (sem módulos, sem fetch)

   O QUE FAZ
   - Simula breakpoints em moldura redimensionada por escala (sem overflow na página),
     alterna modos de layout (container, 12 colunas, flex, auto-fit) e liga/desliga
     a sobreposição visual das 12 colunas.

   ESTRUTURA OBRIGATÓRIA (data-*)
   - Raiz [data-pattern="layout-systems"]; botões [data-ly-bp], alternador [data-ly-overlay],
     moldura [data-ly-viewport], sizer [data-ly-sizer] e status [data-ly-status].
   - Botão copiar referência: [data-f1-copy-ref="F04 Grids, Flex & Containers"] + [data-f1-copy-label].

   ESTADOS
   - Breakpoint ativo em aria-pressed="true" no botão [data-ly-bp].
   - Sobreposição de colunas: aria-pressed no alternador [data-ly-overlay].
   - Estado anunciado em [data-ly-status].
   COMPORTAMENTO E CUIDADOS
   - Calcula fator de escala = min(1, larguraDisponivel / larguraSimulada) no load e resize
     para que a moldura nunca estoure viewports de 390 px ou 320 px.
   - Atualiza aria-pressed nos controles e anuncia estado em [data-ly-status].
   ============================================================ */
(function () {
  "use strict";

  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

  function all(scope, sel) {
    return Array.prototype.slice.call(scope.querySelectorAll(sel));
  }

  function eachRoot(id, init) {
    var nodes = document.querySelectorAll('[data-pattern="' + id + '"]');
    for (var i = 0; i < nodes.length; i += 1) {
      if (nodes[i].getAttribute("data-f1-ready") === "1") continue;
      nodes[i].setAttribute("data-f1-ready", "1");
      init(nodes[i]);
    }
  }

  function pressGroup(root, selector, attr, onPick) {
    var btns = all(root, selector);
    function activate(btn) {
      var val = btn.getAttribute(attr);
      btns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      onPick(val, btn);
    }
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () { activate(btn); });
    });
    return {
      btns: btns,
      pick: function (val) {
        var target = btns.find(function (b) { return b.getAttribute(attr) === val; }) || btns[0];
        if (target) activate(target);
      }
    };
  }

  function say(el, text) {
    if (!el) return;
    el.textContent = text;
  }

  function copyText(text, done) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function" && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  function bindCopyRef(id) {
    var nodes = document.querySelectorAll('[data-pattern="' + id + '"]');
    for (var i = 0; i < nodes.length; i += 1) {
      var btn = nodes[i].querySelector("[data-f1-copy-ref]");
      if (!btn || btn.getAttribute("data-f1-copy-ready") === "1") continue;
      btn.setAttribute("data-f1-copy-ready", "1");
      (function (button) {
        var timer = null;
        var label = button.querySelector("[data-f1-copy-label]");
        var live = button.parentNode && button.parentNode.querySelector("[data-f1-copy-live]");
        var defaultText = label ? label.textContent : button.textContent;
        button.addEventListener("click", function () {
          var text = button.getAttribute("data-f1-copy-ref") || "";
          if (!text) return;
          copyText(text, function () {
            button.classList.add("is-copied");
            if (label) label.textContent = "Copiado";
            if (live) live.textContent = text + " copiado.";
            if (timer) clearTimeout(timer);
            timer = setTimeout(function () {
              button.classList.remove("is-copied");
              if (label) label.textContent = defaultText;
              if (live) live.textContent = "";
            }, 1800);
          });
        });
      })(btn);
    }
  }


  /* Ajusta a largura do título à linha mais longa quando ele quebra (desktop),
     para o botão de copiar ficar logo depois do texto. */
  function fitTitleWidth(id) {
    var mq = window.matchMedia("(min-width: 721px)");
    function fit() {
      var heads = document.querySelectorAll('[data-pattern="' + id + '"] .f1-title-group h2');
      for (var i = 0; i < heads.length; i += 1) {
        var h = heads[i];
        h.style.width = "";
        if (!mq.matches) continue;
        var range = document.createRange();
        range.selectNodeContents(h);
        var rects = Array.prototype.slice.call(range.getClientRects());
        if (rects.length < 2) continue;
        var w = 0;
        for (var j = 0; j < rects.length; j += 1) w = Math.max(w, rects[j].width);
        h.style.width = Math.ceil(w) + "px";
      }
    }
    var pending = false;
    function schedule() {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(function () { pending = false; fit(); });
    }
    fit();
    window.addEventListener("resize", schedule);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  }

  bindCopyRef("layout-systems");
  fitTitleWidth("layout-systems");

  /* ============================================================
     04 · layout-systems
     ============================================================ */
  var BP_LABEL = { mobile: "Mobile · 390 px", tablet: "Tablet · 768 px", desktop: "Desktop · 1200 px" };
  var MODE_LABEL = { grid: "Grid 12 colunas", flex: "Flex", auto: "Auto-fit / minmax" };

  eachRoot("layout-systems", function (root) {
    var canvas = root.querySelector("[data-ly-canvas]");
    var wrap = canvas.parentNode;
    var TARGET = { mobile: 390, tablet: 768, desktop: 1200 };
    var sizer = document.createElement("div");
    sizer.className = "f1-canvas-sizer";
    wrap.insertBefore(sizer, canvas);
    sizer.appendChild(canvas);

    function fit() {
      var bp = canvas.getAttribute("data-bp");
      var target = TARGET[bp] || 1200;
      var avail = sizer.clientWidth;
      var scale = avail > 0 ? Math.min(1, avail / target) : 1;
      canvas.style.width = target + "px";
      canvas.style.transform = "scale(" + scale.toFixed(4) + ")";
      sizer.style.height = Math.ceil(canvas.offsetHeight * scale) + "px";
      canvas.setAttribute("data-scale", scale.toFixed(2));
    }
    var alignRow = root.querySelector("[data-ly-align-row]");
    var status = root.querySelector("[data-ly-status]");
    var label = root.querySelector("[data-ly-canvas-label]");
    var overlay = root.querySelector("[data-ly-overlay]");

    function report(announce) {
      var bp = canvas.getAttribute("data-bp");
      var mode = canvas.getAttribute("data-mode");
      fit();
      var width = canvas.offsetWidth;
      var cols = width < 600 ? 4 : width < 900 ? 8 : 12;
      var scale = parseFloat(canvas.getAttribute("data-scale") || "1");
      label.textContent = width + " px · " + cols + " col" + (scale < 0.999 ? " · escala " + Math.round(scale * 100) + "%" : "");
      alignRow.hidden = mode !== "flex";
      if (announce) {
        say(status, BP_LABEL[bp] + " · " + MODE_LABEL[mode] + " · moldura com " + width + " px, grade de " + cols + " colunas.");
      } else {
        say(status, BP_LABEL[bp] + " · " + MODE_LABEL[mode] + ".");
      }
    }

    pressGroup(root, "[data-ly-bp]", "data-ly-bp", function (v) {
      canvas.setAttribute("data-bp", v);
      window.setTimeout(function () { report(true); }, reduceMQ.matches ? 0 : 360);
      report(false);
    });
    pressGroup(root, "[data-ly-mode]", "data-ly-mode", function (v) {
      canvas.setAttribute("data-mode", v);
      report(true);
    });
    pressGroup(root, "[data-ly-justify]", "data-ly-justify", function (v) {
      canvas.setAttribute("data-justify", v);
      say(status, "justify-content: " + (v === "between" ? "space-between" : "flex-" + v) + ".");
    });
    overlay.addEventListener("change", function () {
      canvas.setAttribute("data-overlay", overlay.checked ? "on" : "off");
      say(status, overlay.checked ? "Sobreposição de colunas ligada." : "Sobreposição de colunas desligada.");
    });
    window.addEventListener("resize", function () { report(false); });
    if (typeof ResizeObserver === "function") new ResizeObserver(function () { fit(); }).observe(sizer);
    report(false);
  });

})();
