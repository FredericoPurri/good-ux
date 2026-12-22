/* ============================================================
   F06 · Tokens, Z-index, Motion & Acessibilidade (technical-systems)
   HTML: foundation/index.html#technical-systems (trecho INÍCIO/FIM F06)
   CSS:  foundation/styles/F06-technical-systems.css
   Escopo: [data-pattern="technical-systems"] · 100% file:// (sem módulos, sem fetch)

   O QUE FAZ
   - Permite selecionar camadas na pilha de z-index (destacando a camada ativa e seu valor),
     disparar animação comparativa simultânea nos 4 trilhos de easing/duração via Web Animations API
     (respeitando prefers-reduced-motion e o alternador local de movimento reduzido).

   ESTRUTURA OBRIGATÓRIA (data-*)
   - Raiz [data-pattern="technical-systems"]; botões [data-tc-z], pilha [data-tc-stack],
     trilhos [data-tc-lane] com .f1-motion__dot, controles [data-tc-dur], [data-tc-play],
     [data-tc-reduce] e status [data-tc-status].
   - Botão copiar referência: [data-f1-copy-ref="F06 Tokens, Z-index, Motion & Acessibilidade"] + [data-f1-copy-label].

   ESTADOS
   - Camada selecionada: aria-pressed="true" no botão [data-tc-z] e .is-front na camada.
   - Movimento reduzido: preferência do sistema (reduceMQ) ou alternador [data-tc-reduce].
   - Estado anunciado em [data-tc-status].

   COMPORTAMENTO E CUIDADOS
   - Cancela animações anteriores antes de disparar novas para não acumular timers/WAAPI órfãos.
   - Com movimento reduzido (SO ou botão local), reduz duração para salto quase instantâneo
     e anuncia o estado em [data-tc-status].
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

  bindCopyRef("technical-systems");
  fitTitleWidth("technical-systems");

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

})();
