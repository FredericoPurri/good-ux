/* ============================================================
   F03 · Espaçamento & Dimensões (spacing-dimensions)
   HTML: foundation/index.html#spacing-dimensions (trecho INÍCIO/FIM F03)
   CSS:  foundation/styles/F03-spacing-dimensions.css
   Escopo: [data-pattern="spacing-dimensions"] · 100% file:// (sem módulos, sem fetch)

   O QUE FAZ
   - Demonstra escala de 4/8 px, padding, margin, gap, min-width e max-width com
     alternância de densidade (compacta, padrão, ampla) e leitura das medidas reais
     em pixels via getComputedStyle / getBoundingClientRect.

   ESTRUTURA OBRIGATÓRIA (data-*)
   - Raiz [data-pattern="spacing-dimensions"]; botões [data-sp-density], palco [data-sp-demo],
     escala [data-sp-scale], leituras [data-sp-read-*] e status [data-sp-status].
   - Botão copiar referência: [data-f1-copy-ref="F03 Espaçamento & Dimensões"] + [data-f1-copy-label].

   ESTADOS
   - Densidade ativa: data-density="compact|default|spacious" em [data-sp-demo] e
     aria-pressed="true" no botão [data-sp-density] correspondente.
   - Medidas reais atualizadas nas leituras [data-sp-read-*].
   COMPORTAMENTO E CUIDADOS
   - Trocar densidade altera apenas data-density em [data-sp-demo] e relê as dimensões
     reais após o próximo frame (requestAnimationFrame) para refletir o CSS aplicado.
   - Evitar valores fora da grade de 4/8 px; atualizar aria-pressed e [data-sp-status].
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

  bindCopyRef("spacing-dimensions");
  fitTitleWidth("spacing-dimensions");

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

})();
