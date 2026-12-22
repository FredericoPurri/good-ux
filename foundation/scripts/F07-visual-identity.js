/* ============================================================
   F07 · Hierarquia, Ritmo & Troca de Marca (visual-identity)
   HTML: foundation/index.html#visual-identity (trecho INÍCIO/FIM F07)
   CSS:  foundation/styles/F07-visual-identity.css
   Escopo: [data-pattern="visual-identity"] · 100% file:// (sem módulos, sem fetch)

   O QUE FAZ
   - Alterna um mini-produto inteiro entre 3 identidades (Editorial, SaaS Frio, Marca Quente)
     trocando apenas data-brand no palco e exibindo os tokens ativos, provando que o DOM
     e os ouvintes de clique permanecem intactos (contador de cliques preservado).

   ESTRUTURA OBRIGATÓRIA (data-*)
   - Raiz [data-pattern="visual-identity"]; palco [data-vi-stage], botões [data-vi-brand],
     ações [data-vi-action], lista de tokens [data-vi-tokens] e status [data-vi-status].
   - Botão copiar referência: [data-f1-copy-ref="F07 Hierarquia, Ritmo & Troca de Marca"] + [data-f1-copy-label].

   ESTADOS
   - Marca ativa: data-brand no palco e aria-pressed="true" no botão [data-vi-brand].
   - data-structure="intact" indica que o DOM não foi recriado; contador em [data-vi-status].
   COMPORTAMENTO E CUIDADOS
   - Nunca recria nem troca elementos do DOM ao mudar a marca (marca data-structure="intact");
     atualiza apenas data-brand, textos do logotipo/kicker e a tabela de tokens.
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

  bindCopyRef("visual-identity");
  fitTitleWidth("visual-identity");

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
