/* ============================================================
   F01 · Paletas & Escalas (color-palettes)
   HTML: foundation/index.html#color-palettes (trecho INÍCIO/FIM F01)
   CSS:  foundation/styles/F01-color-palettes.css
   Escopo: [data-pattern="color-palettes"] · 100% file:// (sem módulos, sem fetch)

   O QUE FAZ
   - Renderiza 3 escalas tonais (primária, secundária, neutra 50–950), semânticas,
     superfícies e 5 pares predefinidos; alterna prévia clara/escura local e
     calcula contraste WCAG 2.x ao vivo com cópia de #hex ao clicar nas amostras.

   ESTRUTURA OBRIGATÓRIA (data-*)
   - Raiz [data-pattern="color-palettes"]; [data-cp-preview], [data-cp-scales],
     [data-cp-semantic], [data-cp-surfaces], botões [data-cp-theme="light|dark"],
     campos [data-cp-fg]/[data-cp-bg] + pickers [data-cp-fg-pick]/[data-cp-bg-pick],
     erros [data-cp-fg-err]/[data-cp-bg-err], [data-cp-swap], [data-cp-sample],
     [data-cp-ratio], [data-cp-presets], 4x [data-cp-badge] e status [data-cp-status].
   - Botão copiar referência: [data-f1-copy-ref="F01 Paletas & Escalas"] + [data-f1-copy-label].

   ESTADOS
   - Prévia: data-theme="light|dark" em [data-cp-preview]; aria-pressed no botão ativo.
   - Selos: .is-pass / .is-fail; predefinido do par atual com aria-pressed="true".
   - Erro: .f1-err deixa de ser hidden e o campo recebe aria-invalid="true".
   COMPORTAMENTO E CUIDADOS
   - Contraste = (L1+0,05)/(L2+0,05) em sRGB linear; razão truncada em 2 casas (vírgula).
     Limites: AA normal >=4,5, AA grande >=3, AAA normal >=7, AAA grande >=4,5.
   - Hex inválido mostra .f1-err, marca aria-invalid="true" e mantém último valor válido;
     blur normaliza para #rrggbb. Não arredondar razão para cima nem sinalizar só por cor.
   - Cópia usa navigator.clipboard em contexto seguro com fallback textarea + execCommand("copy").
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

  bindCopyRef("color-palettes");
  fitTitleWidth("color-palettes");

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

})();
