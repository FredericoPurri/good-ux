/* ============================================================
   F1 · FOUNDATION — Sistema de Design Vivo (Sprint F1)
   Cada init procura a própria cerca [data-pattern="<id>"] e
   nunca sai dela. JS clássico, sem módulos, sem fetch.
   ============================================================ */
(function () {
  "use strict";

  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

  function all(scope, sel) {
    return Array.prototype.slice.call(scope.querySelectorAll(sel));
  }

  function eachRoot(id, init) {
    all(document, '[data-pattern="' + id + '"]').forEach(function (root) {
      if (root.dataset.f1Ready === "1") return;
      root.dataset.f1Ready = "1";
      init(root);
    });
  }

  /* Grupo de botões com aria-pressed. Devolve função para marcar. */
  function pressGroup(root, selector, attr, onPick) {
    var buttons = all(root, selector);
    function mark(value) {
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute(attr) === value ? "true" : "false");
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var value = b.getAttribute(attr);
        mark(value);
        onPick(value, b);
      });
    });
    return mark;
  }

  function say(el, text) {
    if (el) el.textContent = text;
  }

  /* ---------- cor: utilidades ---------- */
  function parseHex(value) {
    var v = String(value || "").trim().replace(/^#/, "");
    if (/^[0-9a-f]{3}$/i.test(v)) {
      v = v.charAt(0) + v.charAt(0) + v.charAt(1) + v.charAt(1) + v.charAt(2) + v.charAt(2);
    }
    if (!/^[0-9a-f]{6}$/i.test(v)) return null;
    return {
      hex: "#" + v.toLowerCase(),
      r: parseInt(v.slice(0, 2), 16),
      g: parseInt(v.slice(2, 4), 16),
      b: parseInt(v.slice(4, 6), 16)
    };
  }

  function channel(c) {
    var s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  }

  function luminance(rgb) {
    return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
  }

  function contrast(a, b) {
    var la = luminance(a);
    var lb = luminance(b);
    var hi = Math.max(la, lb);
    var lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }

  function readableOn(rgb) {
    var dark = { r: 28, g: 23, b: 20 };
    var light = { r: 255, g: 252, b: 247 };
    return contrast(rgb, dark) >= contrast(rgb, light) ? "#1c1714" : "#fffcf7";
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
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  /* ============================================================
     01 · color-palettes
     ============================================================ */
  var STEPS = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"];
  var SCALES = [
    { name: "Primária · terracota", colors: ["#fbf1ee", "#f6e0da", "#ecc2b6", "#e09d8c", "#d47862", "#c24b32", "#a53d28", "#863222", "#68281c", "#4d1f17", "#2e120d"] },
    { name: "Secundária · pinho", colors: ["#eef6f4", "#d7ebe6", "#b3d8cf", "#86bfb2", "#5aa393", "#2f7a6c", "#1e4a42", "#1a3d37", "#16322e", "#122824", "#0b1816"] },
    { name: "Neutra · papel", colors: ["#faf7f2", "#f3eee6", "#e6ded2", "#d4cabb", "#b7ab9c", "#8a8178", "#6d655d", "#5e564e", "#3f3833", "#2a2420", "#1c1714"] }
  ];
  var SEMANTIC = [
    { cls: "is-ok", label: "Sucesso" },
    { cls: "is-warn", label: "Aviso" },
    { cls: "is-bad", label: "Erro" },
    { cls: "is-info", label: "Informação" }
  ];
  var SURFACES = [
    { cls: "s0", label: "Fundo" },
    { cls: "s1", label: "Superfície" },
    { cls: "s2", label: "Elevada" },
    { cls: "s3", label: "Afundada" }
  ];
  var PRESETS = [
    { label: "Tinta / papel", fg: "#1c1714", bg: "#f3eee6" },
    { label: "Branco / terracota", fg: "#ffffff", bg: "#c24b32" },
    { label: "Suave / papel", fg: "#8a8178", bg: "#f3eee6" },
    { label: "Escuro", fg: "#f4efe8", bg: "#161311" },
    { label: "Pinho / papel", fg: "#1e4a42", bg: "#f3eee6" }
  ];

  eachRoot("color-palettes", function (root) {
    var preview = root.querySelector("[data-cp-preview]");
    var scalesEl = root.querySelector("[data-cp-scales]");
    var semEl = root.querySelector("[data-cp-semantic]");
    var surfEl = root.querySelector("[data-cp-surfaces]");
    var status = root.querySelector("[data-cp-status]");

    SCALES.forEach(function (scale) {
      var row = document.createElement("div");
      row.className = "f1-scale-row";
      var name = document.createElement("p");
      name.className = "f1-scale-row__name";
      name.style.margin = "0";
      var strong = document.createElement("b");
      strong.textContent = scale.name;
      var range = document.createElement("span");
      range.textContent = "50 → 950";
      name.appendChild(strong);
      name.appendChild(range);
      var list = document.createElement("ul");
      list.className = "f1-swatches";
      scale.colors.forEach(function (hex, i) {
        var li = document.createElement("li");
        var btn = document.createElement("button");
        var rgb = parseHex(hex);
        btn.type = "button";
        btn.className = "f1-swatch";
        btn.style.setProperty("--c", hex);
        btn.style.setProperty("--t", readableOn(rgb));
        btn.setAttribute("data-cp-copy", hex);
        btn.setAttribute("aria-label", scale.name + " " + STEPS[i] + ", " + hex + ". Copiar valor.");
        var b = document.createElement("b");
        b.textContent = STEPS[i];
        var small = document.createElement("small");
        small.textContent = hex;
        btn.appendChild(b);
        btn.appendChild(small);
        li.appendChild(btn);
        list.appendChild(li);
      });
      row.appendChild(name);
      row.appendChild(list);
      scalesEl.appendChild(row);
    });

    SEMANTIC.forEach(function (s) {
      var li = document.createElement("li");
      li.className = s.cls;
      li.textContent = s.label;
      semEl.appendChild(li);
    });
    SURFACES.forEach(function (s) {
      var li = document.createElement("li");
      li.className = s.cls;
      var span = document.createElement("span");
      span.textContent = s.label;
      var small = document.createElement("small");
      li.appendChild(span);
      li.appendChild(small);
      surfEl.appendChild(li);
    });

    function paintSurfaceLabels() {
      all(surfEl, "li").forEach(function (li) {
        var cs = window.getComputedStyle(li);
        li.querySelector("small").textContent = rgbToHex(cs.backgroundColor);
      });
    }
    function rgbToHex(value) {
      var m = String(value).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!m) return value;
      return "#" + [m[1], m[2], m[3]].map(function (n) {
        var h = Number(n).toString(16);
        return h.length === 1 ? "0" + h : h;
      }).join("");
    }

    pressGroup(root, "[data-cp-theme]", "data-cp-theme", function (theme) {
      preview.setAttribute("data-theme", theme);
      requestAnimationFrame(paintSurfaceLabels);
      say(status, "Prévia " + (theme === "dark" ? "escura" : "clara") + " aplicada só neste palco.");
    });
    paintSurfaceLabels();

    root.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-cp-copy]");
      if (!btn || !root.contains(btn)) return;
      var hex = btn.getAttribute("data-cp-copy");
      btn.classList.remove("is-copied");
      void btn.offsetWidth;
      btn.classList.add("is-copied");
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(function () { btn.classList.remove("is-copied"); }, 1350);
      copyText(hex, function (ok) {
        say(status, ok ? "Copiado! " + hex + "." : "Copiado! Valor " + hex + ".");
      });
    });

    /* verificador de contraste */
    var fgText = root.querySelector("[data-cp-fg]");
    var bgText = root.querySelector("[data-cp-bg]");
    var fgPick = root.querySelector("[data-cp-fg-pick]");
    var bgPick = root.querySelector("[data-cp-bg-pick]");
    var fgErr = root.querySelector("[data-cp-fg-err]");
    var bgErr = root.querySelector("[data-cp-bg-err]");
    var sample = root.querySelector("[data-cp-sample]");
    var ratioEl = root.querySelector("[data-cp-ratio]");
    var presetsEl = root.querySelector("[data-cp-presets]");
    var lastFg = parseHex(fgText.value);
    var lastBg = parseHex(bgText.value);

    PRESETS.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "f1-preset";
      b.textContent = p.label;
      b.setAttribute("data-cp-preset", String(i));
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      presetsEl.appendChild(b);
    });

    function markPresets() {
      all(presetsEl, "[data-cp-preset]").forEach(function (b) {
        var p = PRESETS[Number(b.getAttribute("data-cp-preset"))];
        var on = p.fg === lastFg.hex && p.bg === lastBg.hex;
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    function readField(text, err, previous) {
      var parsed = parseHex(text.value);
      var bad = !parsed;
      err.hidden = !bad;
      if (bad) text.setAttribute("aria-invalid", "true");
      else text.removeAttribute("aria-invalid");
      return parsed || previous;
    }

    function updateContrast(announce) {
      lastFg = readField(fgText, fgErr, lastFg);
      lastBg = readField(bgText, bgErr, lastBg);
      var ratio = contrast(lastFg, lastBg);
      var shown = Math.floor(ratio * 100) / 100;
      ratioEl.textContent = fmt(shown, 2);
      var meterFill = root.querySelector("[data-cp-meter-fill]");
      if (meterFill) {
        var pct = Math.max(4, Math.min(100, ((ratio - 1) / 20) * 100));
        meterFill.style.width = pct.toFixed(1) + "%";
      }
      sample.style.setProperty("--fg", lastFg.hex);
      sample.style.setProperty("--bg", lastBg.hex);
      var checks = {
        "aa-normal": ratio >= 4.5,
        "aa-large": ratio >= 3,
        "aaa-normal": ratio >= 7,
        "aaa-large": ratio >= 4.5
      };
      var passed = 0;
      all(root, "[data-cp-badge]").forEach(function (li) {
        var ok = checks[li.getAttribute("data-cp-badge")];
        li.classList.toggle("is-pass", ok);
        li.classList.toggle("is-fail", !ok);
        if (ok) passed += 1;
      });
      fgPick.value = lastFg.hex;
      bgPick.value = lastBg.hex;
      markPresets();
      if (announce) {
        say(status, "Contraste " + fmt(shown, 2) + ":1 entre " + lastFg.hex + " e " + lastBg.hex + ". " + passed + " de 4 critérios atendidos.");
      }
    }

    [fgText, bgText].forEach(function (input) {
      input.addEventListener("input", function () { updateContrast(true); });
      input.addEventListener("blur", function () {
        var parsed = parseHex(input.value);
        if (parsed) input.value = parsed.hex;
      });
    });
    fgPick.addEventListener("input", function () { fgText.value = fgPick.value; updateContrast(true); });
    bgPick.addEventListener("input", function () { bgText.value = bgPick.value; updateContrast(true); });

    root.querySelector("[data-cp-swap]").addEventListener("click", function () {
      var a = lastFg.hex;
      fgText.value = lastBg.hex;
      bgText.value = a;
      updateContrast(true);
    });

    presetsEl.addEventListener("click", function (event) {
      var b = event.target.closest("[data-cp-preset]");
      if (!b) return;
      var p = PRESETS[Number(b.getAttribute("data-cp-preset"))];
      fgText.value = p.fg;
      bgText.value = p.bg;
      updateContrast(true);
    });

    updateContrast(false);
    say(status, "Contraste inicial " + ratioEl.textContent + ":1.");
  });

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

  /* ============================================================
     03 · spacing-dimensions
     ============================================================ */
  var DENSITY_LABEL = { compact: "Compacto", default: "Padrão", roomy: "Amplo" };

  eachRoot("spacing-dimensions", function (root) {
    var wrap = root.querySelector(".f1-space");
    var scale = root.querySelector("[data-sp-scale]");
    var demo = root.querySelector("[data-sp-demo]");
    var card = root.querySelector("[data-sp-card]");
    var marginBox = root.querySelector(".f1-demo__margin");
    var status = root.querySelector("[data-sp-status]");
    var density = "default";
    var base = 4;

    for (var i = 1; i <= 8; i++) {
      var li = document.createElement("li");
      var bar = document.createElement("i");
      var b = document.createElement("b");
      var small = document.createElement("small");
      bar.setAttribute("aria-hidden", "true");
      li.appendChild(bar);
      li.appendChild(b);
      li.appendChild(small);
      scale.appendChild(li);
    }

    function px(n) { return fmt(Math.round(n * 10) / 10, n % 1 ? 1 : 0) + " px"; }

    function paintScale() {
      var mult = density === "compact" ? 0.75 : density === "roomy" ? 1.35 : 1;
      all(scale, "li").forEach(function (li, idx) {
        var value = base * (idx + 1) * mult;
        li.querySelector("i").style.setProperty("--w", value + "px");
        li.querySelector("b").textContent = px(value);
        li.querySelector("small").textContent = "space-" + (idx + 1);
      });
    }

    function measure() {
      var cs = window.getComputedStyle(card);
      var ms = window.getComputedStyle(marginBox);
      var rect = card.getBoundingClientRect();
      var btn = card.querySelector(".f1-btn");
      var pad = cs.paddingTop;
      var mar = ms.marginTop;
      root.querySelector("[data-sp-m-pad]").textContent = Math.round(parseFloat(pad));
      root.querySelector("[data-sp-m-pad2]").textContent = pad;
      root.querySelector("[data-sp-m-margin]").textContent = Math.round(parseFloat(mar));
      root.querySelector("[data-sp-m-margin2]").textContent = mar;
      root.querySelector("[data-sp-m-gap]").textContent = cs.rowGap;
      root.querySelector("[data-sp-m-w]").textContent = Math.round(rect.width) + " px";
      root.querySelector("[data-sp-m-h]").textContent = Math.round(rect.height) + " px";
      root.querySelector("[data-sp-m-btn]").textContent = Math.round(btn.getBoundingClientRect().height) + " px";
    }

    function apply(announce) {
      wrap.setAttribute("data-density", density);
      wrap.setAttribute("data-base", String(base));
      demo.setAttribute("data-density", density);
      paintScale();
      window.setTimeout(measure, reduceMQ.matches ? 0 : 280);
      measure();
      if (announce) say(status, "Densidade " + DENSITY_LABEL[density] + " · base " + base + " px.");
    }

    pressGroup(root, "[data-sp-density]", "data-sp-density", function (v) { density = v; apply(true); });
    pressGroup(root, "[data-sp-base]", "data-sp-base", function (v) { base = parseInt(v, 10); apply(true); });
    window.addEventListener("resize", measure);
    apply(false);
    say(status, "Densidade Padrão · base 4 px.");
  });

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

  /* ============================================================
     05 · surface-appearance
     ============================================================ */
  eachRoot("surface-appearance", function (root) {
    var panel = root.querySelector("[data-sf-panel]");
    var radius = root.querySelector("[data-sf-radius]");
    var border = root.querySelector("[data-sf-border]");
    var style = root.querySelector("[data-sf-style]");
    var opacity = root.querySelector("[data-sf-opacity]");
    var code = root.querySelector("[data-sf-code]");
    var status = root.querySelector("[data-sf-status]");
    var elev = "2";

    function render(announce) {
      panel.setAttribute("data-elev", elev);
      panel.setAttribute("data-border", border.value);
      panel.setAttribute("data-style", style.value);
      panel.style.setProperty("--sf-radius", radius.value + "px");
      panel.style.setProperty("--sf-opacity", String(parseInt(opacity.value, 10) / 100));
      root.querySelector("[data-sf-radius-out]").textContent = radius.value + " px";
      root.querySelector("[data-sf-opacity-out]").textContent = opacity.value + "%";
      code.textContent = "elevation-" + elev + " · radius " + radius.value + "px · border " + border.value + " · " + style.value + " · opacity " + opacity.value + "%";
      all(root, "[data-sf-elevs] li").forEach(function (li) {
        li.classList.toggle("is-current", li.getAttribute("data-level") === elev);
      });
      if (announce) say(status, "Elevação " + elev + ", raio " + radius.value + " px, borda " + border.value + ", superfície " + style.value + ".");
    }

    var pickElev = pressGroup(root, "[data-sf-elev]", "data-sf-elev", function (v) { elev = v; render(true); });
    all(root, "[data-sf-elevs] li").forEach(function (li) {
      li.addEventListener("click", function () {
        var lvl = li.getAttribute("data-level");
        if (lvl != null) {
          elev = lvl;
          pickElev(lvl);
          render(true);
        }
      });
    });
    [radius, opacity].forEach(function (el) {
      el.addEventListener("input", function () { render(false); });
      el.addEventListener("change", function () { render(true); });
    });
    [border, style].forEach(function (el) {
      el.addEventListener("change", function () { render(true); });
    });
    render(false);
    say(status, "Elevação 2, raio 16 px. Use Tab para ver o contorno de foco.");
  });

  /* ============================================================
     06 · technical-systems
     ============================================================ */
  var EASES = {
    standard: "cubic-bezier(0.2, 0.7, 0.2, 1)",
    enter: "cubic-bezier(0, 0, 0.2, 1)",
    exit: "cubic-bezier(0.4, 0, 1, 1)",
    spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    linear: "linear"
  };
  var Z = { base: 0, sticky: 100, dropdown: 200, overlay: 300, modal: 400, toast: 500 };

  eachRoot("technical-systems", function (root) {
    var wrap = root.querySelector(".f1-tech");
    var stack = root.querySelector("[data-tc-stack]");
    var dur = root.querySelector("[data-tc-dur]");
    var ease = root.querySelector("[data-tc-ease]");
    var track = root.querySelector("[data-tc-motion]");
    var dot = root.querySelector("[data-tc-dot]");
    var play = root.querySelector("[data-tc-play]");
    var sim = root.querySelector("[data-tc-reduce]");
    var note = root.querySelector("[data-tc-motion-note]");
    var isize = root.querySelector("[data-tc-isize]");
    var stroke = root.querySelector("[data-tc-stroke]");
    var status = root.querySelector("[data-tc-status]");
    var current = null;

    function focusLayer(v, announce) {
      stack.setAttribute("data-front", v);
      all(stack, "[data-tc-layer]").forEach(function (layer) {
        var on = layer.getAttribute("data-tc-layer") === v;
        layer.classList.toggle("is-front", on);
        layer.setAttribute("aria-pressed", on ? "true" : "false");
      });
      all(root, "[data-tc-front]").forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-tc-front") === v ? "true" : "false");
      });
      if (announce) {
        say(status, "Camada " + v + " (z-index " + Z[v] + ") destacada na pilha isométrica.");
      }
    }
    pressGroup(root, "[data-tc-front]", "data-tc-front", function (v) {
      focusLayer(v, true);
    });
    all(stack, "[data-tc-layer]").forEach(function (layer) {
      layer.addEventListener("click", function () {
        focusLayer(layer.getAttribute("data-tc-layer"), true);
      });
    });
    focusLayer(stack.getAttribute("data-front") || "modal", false);

    function reduced() {
      return reduceMQ.matches || sim.checked;
    }
    function syncReduced() {
      wrap.classList.toggle("is-reduced", reduced());
      note.textContent = reduceMQ.matches
        ? "Sistema: prefers-reduced-motion ativo. O ponto troca de lado sem animar."
        : (sim.checked ? "Simulação: movimento reduzido. O ponto troca de lado sem animar." : "Sistema: movimento normal.");
    }
    if (typeof reduceMQ.addEventListener === "function") reduceMQ.addEventListener("change", syncReduced);
    sim.addEventListener("change", function () {
      syncReduced();
      say(status, sim.checked ? "Movimento reduzido simulado." : "Simulação de movimento reduzido desligada.");
    });
    syncReduced();

    var LANE_EASES = {
      linear: "linear",
      "ease-out": "cubic-bezier(0.22, 1, 0.36, 1)",
      spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      bounce: "cubic-bezier(0.34, 1.85, 0.64, 1)"
    };
    var lanes = all(root, "[data-tc-lane]");
    var activeAnims = [];

    function laneDistance(laneEl, dotEl) {
      return Math.max(0, laneEl.clientWidth - dotEl.offsetWidth - 12);
    }

    play.addEventListener("click", function () {
      var goingEnd = !dot.classList.contains("is-end");
      activeAnims.forEach(function (a) { try { a.cancel(); } catch (err) {} });
      activeAnims = [];
      var ms = parseInt(dur.value, 10) || 240;

      lanes.forEach(function (laneEl) {
        var dEl = laneEl.querySelector(".f1-motion__dot");
        if (!dEl) return;
        var kind = laneEl.getAttribute("data-tc-lane") || "linear";
        var dist = laneDistance(laneEl, dEl);
        var from = dEl.classList.contains("is-end") ? dist : 0;
        var to = goingEnd ? dist : 0;
        dEl.classList.toggle("is-end", goingEnd);

        if (reduced() || typeof dEl.animate !== "function") {
          if (typeof dEl.getAnimations === "function") {
            dEl.getAnimations().forEach(function (a) { a.cancel(); });
          }
          dEl.style.transform = "translateX(" + to + "px)";
          return;
        }
        var easing = kind === "linear" ? "linear" : (LANE_EASES[kind] || EASES[ease.value] || "linear");
        var anim = dEl.animate(
          [{ transform: "translateX(" + from + "px)" }, { transform: "translateX(" + to + "px)" }],
          { duration: Math.max(ms, 280), easing: easing, fill: "forwards" }
        );
        anim.onfinish = function () {
          dEl.style.transform = "translateX(" + to + "px)";
        };
        activeAnims.push(anim);
      });

      if (reduced()) {
        say(status, "Movimento reduzido: 4 trilhos movidos para " + (goingEnd ? "o fim" : "o início") + " sem animação.");
      } else {
        say(status, "Disparo comparado em 4 trilhos (linear · ease-out · spring · bounce) em " + Math.max(ms, 280) + " ms.");
      }
    });
    window.addEventListener("resize", function () {
      lanes.forEach(function (laneEl) {
        var dEl = laneEl.querySelector(".f1-motion__dot");
        if (dEl && dEl.classList.contains("is-end")) {
          dEl.style.transform = "translateX(" + laneDistance(laneEl, dEl) + "px)";
        }
      });
    });

    function paintIcons() {
      wrap.style.setProperty("--tc-icon", isize.value + "px");
      wrap.style.setProperty("--tc-stroke", stroke.value);
      root.querySelector("[data-tc-isize-out]").textContent = isize.value + " px";
      root.querySelector("[data-tc-stroke-out]").textContent = fmt(parseFloat(stroke.value), 2);
    }
    isize.addEventListener("input", paintIcons);
    stroke.addEventListener("input", paintIcons);
    paintIcons();
    say(status, "Escala de z-index: base 0 · sticky 100 · dropdown 200 · overlay 300 · modal 400 · toast 500.");
  });

  /* ============================================================
     07 · visual-identity
     ============================================================ */
  var BRANDS = {
    editorial: { logo: "E", name: "Ateliê Editorial", kicker: "Edição 07 · Identidade", label: "Editorial" },
    saas: { logo: "S", name: "Northwind Cloud", kicker: "Plataforma · Painel", label: "SaaS Frio" },
    quente: { logo: "Q", name: "Brasa Studio", kicker: "Coleção verão", label: "Marca Quente" }
  };
  var TOKEN_LIST = ["--vi-bg", "--vi-surface", "--vi-ink", "--vi-accent", "--vi-radius", "--vi-radius-btn", "--vi-pad", "--vi-gap"];

  eachRoot("visual-identity", function (root) {
    var stage = root.querySelector("[data-vi-stage]");
    var tokens = root.querySelector("[data-vi-tokens]");
    var status = root.querySelector("[data-vi-status]");
    var clicks = 0;

    function signature() {
      return all(stage, "*").map(function (el) { return el.tagName; }).join(",");
    }
    var baseSignature = signature();

    function paintTokens() {
      var cs = window.getComputedStyle(stage);
      tokens.textContent = "";
      TOKEN_LIST.forEach(function (name) {
        var value = cs.getPropertyValue(name).trim();
        var div = document.createElement("div");
        var dt = document.createElement("dt");
        var dd = document.createElement("dd");
        dt.textContent = name;
        if (/^#|^rgb/.test(value)) {
          var i = document.createElement("i");
          i.style.setProperty("--c", value);
          i.setAttribute("aria-hidden", "true");
          dd.appendChild(i);
        }
        dd.appendChild(document.createTextNode(value));
        div.appendChild(dt);
        div.appendChild(dd);
        tokens.appendChild(div);
      });
    }

    pressGroup(root, "[data-vi-brand]", "data-vi-brand", function (v) {
      var b = BRANDS[v];
      if (!b) return;
      stage.setAttribute("data-brand", v);
      root.querySelector("[data-vi-logo]").textContent = b.logo;
      root.querySelector("[data-vi-name]").textContent = b.name;
      root.querySelector("[data-vi-kicker]").textContent = b.kicker;
      requestAnimationFrame(function () {
        paintTokens();
        var same = signature() === baseSignature;
        stage.setAttribute("data-structure", same ? "intact" : "changed");
        say(status, b.label + " aplicada só por tokens. Estrutura " + (same ? "intacta" : "alterada") + " · cliques nos botões da marca: " + clicks + ".");
      });
    });

    all(stage, "[data-vi-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        clicks += 1;
        say(status, "Cliques nos botões da marca: " + clicks + " · marca " + BRANDS[stage.getAttribute("data-brand")].label + ".");
      });
    });

    paintTokens();
    stage.setAttribute("data-structure", "intact");
  });
})();

