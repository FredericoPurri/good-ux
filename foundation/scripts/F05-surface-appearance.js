/* ============================================================
   F05 · Superfícies, Bordas & Elevação (surface-appearance)
   HTML: foundation/index.html#surface-appearance (trecho INÍCIO/FIM F05)
   CSS:  foundation/styles/F05-surface-appearance.css
   Escopo: [data-pattern="surface-appearance"] · 100% file:// (sem módulos, sem fetch)

   O QUE FAZ
   - Painel interativo que combina nível de elevação (0 a 4), estilo de superfície,
     raio de borda e opacidade em tempo real, atualizando os tokens exibidos e a prova visual.

   ESTRUTURA OBRIGATÓRIA (data-*)
   - Raiz [data-pattern="surface-appearance"]; botões [data-sf-elev], [data-sf-style],
     [data-sf-radius], painel de prova [data-sf-panel], cartões de elevação e [data-sf-status].
   - Botão copiar referência: [data-f1-copy-ref="F05 Superfícies, Bordas & Elevação"] + [data-f1-copy-label].

   ESTADOS
   - Elevação, estilo e raio ativos: aria-pressed="true" nos botões [data-sf-elev],
     [data-sf-style] e [data-sf-radius]; painel com data-elev / data-style / data-radius.
   - Mudanças anunciadas em [data-sf-status].
   COMPORTAMENTO E CUIDADOS
   - Escreve atributos data-elev / data-style / data-radius no painel sem trocar DOM.
   - Mantém contraste de borda no tema escuro (onde sombras somem) e anuncia mudanças em [data-sf-status].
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

  bindCopyRef("surface-appearance");
  fitTitleWidth("surface-appearance");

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

})();
