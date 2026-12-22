/* ============================================================
   F02 · Sistema Tipográfico (typography-system)
   HTML: foundation/index.html#typography-system (trecho INÍCIO/FIM F02)
   CSS:  foundation/styles/F02-typography-system.css
   Escopo: [data-pattern="typography-system"] · 100% file:// (sem módulos, sem fetch)

   O QUE FAZ
   - Espécime tipográfico vivo: troca pareamento display/corpo/mono, escala modular
     fluida (clamp), peso, altura de linha, tracking, largura simulada de viewport
     e sobreposição de grade de baseline, exibindo tamanhos reais computados.

   ESTRUTURA OBRIGATÓRIA (data-*)
   - Raiz [data-pattern="typography-system"]; controles de pareamento/escala/viewport/baseline
     ([data-ty-*]), moldura [data-ty-viewport], sizer [data-ty-sizer], leituras computadas
     e status [data-ty-status] (role="status" aria-live="polite").
   - Botão copiar referência: [data-f1-copy-ref="F02 Sistema Tipográfico"] + [data-f1-copy-label].

   ESTADOS
   - Botões de pareamento, escala e viewport usam aria-pressed="true" no ativo.
   - Baseline ligada/desligada reflete em .f1-specimen.has-baseline.
   - Resumo das escolhas anunciado em [data-ty-status].
   COMPORTAMENTO E CUIDADOS
   - Recalcula escala do .f1-viewport no load e no resize (mantendo altura do sizer sincronizada)
     para nunca gerar rolagem horizontal em mobile.
   - Atualiza aria-pressed nos botões e anuncia resumo em [data-ty-status].
   ============================================================ */
(function () {
  "use strict";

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

  function say(el, text) {
    if (!el) return;
    el.textContent = text;
  }

  function fmt(n, digits) {
    return n.toFixed(digits).replace(".", ",");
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

  bindCopyRef("typography-system");
  fitTitleWidth("typography-system");

  /* ============================================================
     02 · typography-system
     ============================================================ */
  var LEVELS = [
    { tag: "H1", step: 5 },
    { tag: "H2", step: 4 },
    { tag: "H3", step: 3 },
    { tag: "H4", step: 2 },
    { tag: "H5", step: 1 },
    { tag: "H6", step: 0 }
  ];
  var PAIRS = { editorial: "Editorial", produto: "Produto", classico: "Clássico" };

  eachRoot("typography-system", function (root) {
    var pair = root.querySelector("[data-ty-pair]");
    var ratioSel = root.querySelector("[data-ty-ratio]");
    var vw = root.querySelector("[data-ty-vw]");
    var lh = root.querySelector("[data-ty-lh]");
    var ls = root.querySelector("[data-ty-ls]");
    var frame = root.querySelector("[data-ty-frame]");
    var specimen = root.querySelector("[data-ty-specimen]");
    var heads = root.querySelector("[data-ty-heads]");
    var display = root.querySelector("[data-ty-display]");
    var mono = root.querySelector("[data-ty-mono]");
    var status = root.querySelector("[data-ty-status]");
    var vwOut = root.querySelector("[data-ty-vw-out]");
    var lhOut = root.querySelector("[data-ty-lh-out]");
    var lsOut = root.querySelector("[data-ty-ls-out]");
    var frameLabel = root.querySelector("[data-ty-frame-label]");
    var kicker = root.querySelector("[data-ty-kicker]");

    LEVELS.forEach(function (lv) {
      var li = document.createElement("li");
      var code = document.createElement("code");
      var span = document.createElement("span");
      code.setAttribute("data-ty-code", lv.tag);
      span.textContent = lv.tag + " · Hierarquia de leitura";
      li.appendChild(code);
      li.appendChild(span);
      heads.appendChild(li);
    });

    /* clamp entre 320px e 1280px: mínimo = 78% do máximo */
    function fluid(maxPx) {
      var minPx = maxPx * 0.78;
      var slope = (maxPx - minPx) / (1280 - 320);
      var intercept = minPx - slope * 320;
      return { min: minPx, max: maxPx, slope: slope, intercept: intercept };
    }
    function atWidth(f, w) {
      var v = f.intercept + f.slope * w;
      return Math.min(f.max, Math.max(f.min, v));
    }
    function clampText(f) {
      return "clamp(" + fmt(f.min / 16, 3) + "rem, " + fmt(f.intercept / 16, 3) + "rem + " + fmt(f.slope * 100, 3) + "vw, " + fmt(f.max / 16, 3) + "rem)";
    }

    function render(announce) {
      var ratio = parseFloat(ratioSel.value) || 1.25;
      var w = parseInt(vw.value, 10) || 960;
      var base = 16;
      frame.style.setProperty("--ty-w", w + "px");
      frame.setAttribute("data-pair", pair.value);
      specimen.style.setProperty("--ty-lh", lh.value);
      specimen.style.setProperty("--ty-ls", ls.value + "em");

      LEVELS.forEach(function (lv) {
        var f = fluid(base * Math.pow(ratio, lv.step));
        var size = atWidth(f, w);
        var li = heads.querySelector('[data-ty-code="' + lv.tag + '"]').parentNode;
        li.querySelector("span").style.setProperty("--size", size.toFixed(2) + "px");
        li.querySelector("code").textContent = lv.tag + " · " + fmt(size, 1) + " px";
        if (lv.tag === "H1") mono.textContent = "mono · H1 " + clampText(f);
      });
      var fd = fluid(base * Math.pow(ratio, 6));
      display.style.setProperty("--ty-display-size", atWidth(fd, w).toFixed(2) + "px");
      var fb = fluid(base);
      root.querySelector("[data-ty-body]").style.setProperty("--ty-body-size", Math.max(15, atWidth(fb, w)).toFixed(2) + "px");

      vwOut.textContent = w + " px";
      lhOut.textContent = fmt(parseFloat(lh.value), 2);
      var lsv = parseFloat(ls.value);
      lsOut.textContent = (lsv < 0 ? "−" : "") + fmt(Math.abs(lsv), 3) + " em";
      frameLabel.textContent = w + " px · razão " + fmt(ratio, 3) + " · " + PAIRS[pair.value];
      kicker.textContent = "Display · " + PAIRS[pair.value];
      if (announce) {
        say(status, "Viewport " + w + " px, razão " + fmt(ratio, 3) + ", pareamento " + PAIRS[pair.value] + ".");
      }
    }

    [pair, ratioSel, vw, lh, ls].forEach(function (el) {
      el.addEventListener("input", function () { render(false); });
      el.addEventListener("change", function () { render(true); });
    });
    /* moldura na largura simulada; se o palco for menor, reduz por escala e mostra «escala X%» */
    var tySizer = document.createElement("div");
    tySizer.className = "f1-viewport-sizer";
    frame.parentNode.insertBefore(tySizer, frame);
    tySizer.appendChild(frame);
    var tyBase = "";
    var tyCtx = document.createElement("canvas").getContext("2d");
    function tyLongestWord() {
      var els = [display].concat(all(heads, "li span"));
      var need = 0;
      els.forEach(function (el) {
        var cs = getComputedStyle(el);
        tyCtx.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
        var ls = parseFloat(cs.letterSpacing) || 0;
        el.textContent.split(/\s+/).forEach(function (wd) {
          if (wd) need = Math.max(need, tyCtx.measureText(wd).width + ls * wd.length);
        });
      });
      return need;
    }
    function tyFit() {
      var target = parseInt(vw.value, 10) || 960;
      var avail = tySizer.clientWidth;
      var layout = Math.min(target, avail || target);
      frame.style.transition = "none"; /* a transição de largura atrasaria a medição */
      frame.style.width = layout + "px";
      frame.style.transform = "scale(1)";
      /* maior palavra precisa caber inteira: alarga a moldura só o necessário e reduz por escala */
      /* quanto a maior palavra passa da largura útil, medido no próprio elemento */
      function overflowPx() {
        var extra = 0;
        [display].concat(all(heads, "li span")).forEach(function (el) {
          extra = Math.max(extra, el.scrollWidth - el.clientWidth);
        });
        return extra;
      }
      for (var guard = 0; guard < 6 && overflowPx() > 0; guard++) {
        layout = Math.ceil(layout + overflowPx() + 2);
        frame.style.width = layout + "px";
      }
      var scale = avail > 0 ? Math.min(1, avail / layout) : 1;
      frame.style.transform = "scale(" + scale.toFixed(4) + ")";
      tySizer.style.height = Math.ceil(frame.offsetHeight * scale) + "px";
      void frame.offsetWidth;
      frame.style.transition = "";
      frameLabel.textContent = tyBase + (scale < 0.999 ? " · escala " + Math.round(scale * 100) + "%" : "");
    }
    var renderBase = render;
    render = function (announce) {
      renderBase(announce);
      tyBase = frameLabel.textContent;
      tyFit();
    };
    if (typeof ResizeObserver === "function") new ResizeObserver(function () { tyFit(); }).observe(tySizer);

    var gridToggle = root.querySelector("[data-ty-grid-toggle]");
    if (gridToggle) {
      gridToggle.addEventListener("click", function () {
        var on = gridToggle.getAttribute("aria-pressed") !== "true";
        gridToggle.setAttribute("aria-pressed", on ? "true" : "false");
        specimen.classList.toggle("has-baseline", on);
        say(status, on ? "Grade de linhas de base ativada (24 px)." : "Grade de linhas de base oculta.");
      });
    }
    render(false);
    say(status, "Escala modular pronta: H6 = 16 px × razão⁰ … display = 16 px × razão⁶.");
  });

})();
