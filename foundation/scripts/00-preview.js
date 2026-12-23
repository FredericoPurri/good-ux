/* ============================================================
   00 · Foundation · Prévia ao vivo (00-preview)
   Arquivos comuns do configurador Foundation: foundation/scripts/00-*.js e foundation/styles/00-*.css.
   Escopo: [data-fd-preview] em foundation/index.html · 100% file:// (sem módulos, sem fetch).

   O QUE FAZ
   - Desenha a prévia com peças reais do Ateliê: Website (W1-01, W1-06, W2-06, W3-01, W1-05)
     e Application (A2-01, A2-03, A2-02, A2-10, A2-12, A1-13).
   - Aplica na prévia os tokens de 00-kit (tokens) e o CSS das peças de 00-kit (scopedCss),
     os mesmos que vão para o arquivo .md.
   - Alterna Website / Application e claro / escuro só dentro da prévia, sem mexer no tema da página.
   - Largura da prévia: ajusta à coluna, ou simula celular (bp pequeno), tablet (bp médio) e desktop
     (o maior entre bp grande e o container). Se a coluna for menor que a largura simulada, a moldura
     é reduzida com transform: a largura de layout continua a simulada e as container queries respondem a ela.
   - Carrega do Google Fonts as fontes escolhidas; sem rede, ficam as fontes de reserva.

   CUIDADOS
   - O CSS das peças fica dentro de @scope (.fd-root): a foundation editada nunca muda a casca do Ateliê.
   - Nome e descrição do projeto entram por textContent.
   ============================================================ */
(function () {
  "use strict";
  var F = window.AtelierFoundation;
  if (!F || !F.kit) return;
  var K = F.kit;

  var box, styleEl, root, view = "website", mode = "light", width = "fit";
  var loadedFonts = {};

  function loadFonts(d) {
    var url = F.exporter ? F.exporter.googleFontsUrl(d) : "";
    if (!url || loadedFonts[url]) return;
    loadedFonts[url] = true;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    document.head.appendChild(link);
  }

  function applyTokens(target, d, m) {
    var map = K.tokenMap(d, m);
    Object.keys(map).forEach(function (k) { target.style.setProperty(k, map[k]); });
    target.setAttribute("data-fd-mode", m);
  }

  function renderRoot() {
    root.innerHTML = K.markup[view];
    var d = F.data();
    Array.prototype.forEach.call(root.querySelectorAll("[data-fd-project]"), function (n) {
      n.textContent = d.identity.project || "Projeto";
    });
    Array.prototype.forEach.call(root.querySelectorAll("[data-fd-description]"), function (n) {
      if (d.identity.description) n.textContent = d.identity.description;
    });
    Array.prototype.forEach.call(root.querySelectorAll("a[href='#']"), function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); });
    });
    root.classList.toggle("fd-no-motion", d.tech.reducedMotion === "desligar");
  }

  function render() {
    if (!root) return;
    var d = F.data();
    styleEl.textContent = K.scopedCss(d) + "\n@scope (.fd-root) {\n" + K.layoutCss.replace(/\.fd-root/g, ":scope") + "\n.fd-root.fd-no-motion *, .fd-root.fd-no-motion *::before, .fd-root.fd-no-motion *::after { transition: none !important; animation: none !important; }\n}\n";
    applyTokens(root, d, mode);
    renderRoot();
    loadFonts(d);
    var nameEl = box.querySelector("[data-fd-preview-name]");
    if (nameEl) nameEl.textContent = F.active().name;
  }

  function press(selector, attr, value) {
    Array.prototype.forEach.call(box.querySelectorAll(selector), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute(attr) === value ? "true" : "false");
    });
  }

  /* Largura simulada de cada opção. Desktop precisa ficar acima do breakpoint médio,
     senão o layout seria o de tablet. */
  function targetWidth(d) {
    var g = d.grid;
    if (width === "mobile") return Math.max(240, g.bpSm);
    if (width === "tablet") return Math.max(g.bpMd, g.bpSm + 1);
    if (width === "desktop") return Math.max(g.bpLg, g.bpMd + 1, g.container);
    return 0;
  }

  function applyWidth() {
    var frame = box.querySelector("[data-fd-frame]");
    var wrap = box.querySelector(".fd-preview__frame-wrap");
    var note = box.querySelector("[data-fd-scale]");
    var avail = wrap.clientWidth;
    var target = targetWidth(F.data());
    frame.style.maxWidth = "none";
    frame.style.transform = "";
    var scalerEl = frame.parentNode;
    scalerEl.style.height = "";
    scalerEl.style.width = "";
    frame.classList.remove("is-scaled");
    var scale = 1;
    if (!target) {
      frame.style.width = "";
      scalerEl.style.width = "";
    } else {
      frame.style.width = target + "px";
      if (target > avail && avail > 0) {
        scale = avail / target;
        frame.classList.add("is-scaled");
        frame.style.transform = "scale(" + scale + ")";
        scalerEl.style.height = (frame.offsetHeight * scale) + "px";
      }
    }
    if (note) {
      if (target && scale < 0.999) {
        note.hidden = false;
        note.textContent = "Largura simulada: " + Math.round(target) + " px, reduzida a " + Math.round(scale * 100) + "% para caber na coluna.";
      } else if (target) {
        note.hidden = false;
        note.textContent = "Largura simulada: " + Math.round(target) + " px.";
      } else {
        note.hidden = false;
        note.textContent = "Largura da coluna: " + Math.round(root.getBoundingClientRect().width) + " px.";
      }
    }
    press("[data-fd-width]", "data-fd-width", width);
  }

  function mount() {
    box = document.querySelector("[data-fd-preview]");
    if (!box) return;
    root = box.querySelector("[data-fd-root]");
    var frame0 = box.querySelector("[data-fd-frame]");
    if (frame0 && !frame0.parentNode.hasAttribute("data-fd-scaler")) {
      var scaler = document.createElement("div");
      scaler.setAttribute("data-fd-scaler", "");
      scaler.className = "fd-preview__scaler";
      frame0.parentNode.insertBefore(scaler, frame0);
      scaler.appendChild(frame0);
    }
    var wrap0 = box.querySelector(".fd-preview__frame-wrap");
    if (wrap0 && !box.querySelector("[data-fd-scale]")) {
      var noteEl = document.createElement("p");
      noteEl.className = "fd-preview__scale";
      noteEl.setAttribute("data-fd-scale", "");
      wrap0.parentNode.insertBefore(noteEl, wrap0.nextSibling);
    }
    styleEl = document.createElement("style");
    styleEl.setAttribute("data-fd-kit-style", "");
    document.head.appendChild(styleEl);

    Array.prototype.forEach.call(box.querySelectorAll("[data-fd-view]"), function (b) {
      b.addEventListener("click", function () {
        view = b.getAttribute("data-fd-view");
        press("[data-fd-view]", "data-fd-view", view);
        renderRoot();
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-fd-mode]"), function (b) {
      b.addEventListener("click", function () {
        mode = b.getAttribute("data-fd-mode");
        press("[data-fd-mode]", "data-fd-mode", mode);
        applyTokens(root, F.data(), mode);
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-fd-width]"), function (b) {
      b.addEventListener("click", function () { width = b.getAttribute("data-fd-width"); applyWidth(); });
    });
    /* links da prévia não navegam */
    root.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a");
      if (a) e.preventDefault();
    });
    applyWidth();
    if (window.ResizeObserver) {
      new ResizeObserver(function () { applyWidth(); }).observe(box.querySelector(".fd-preview__frame-wrap"));
    } else {
      window.addEventListener("resize", applyWidth);
    }

    /* tela estreita: a prévia abre e fecha sem cobrir o formulário */
    var toggle = document.querySelector("[data-fd-preview-toggle]");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var open = box.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.querySelector("[data-fd-preview-toggle-text]").textContent = open ? "Ocultar prévia" : "Mostrar prévia";
      });
    }
  }

  F.preview = { mount: mount, render: function () { render(); if (box) applyWidth(); }, applyWidth: applyWidth, applyTokens: applyTokens, getMode: function () { return mode; } };
})();
