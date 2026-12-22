/* ============================================================
   W1-06 · Hero Sections (Editorial, Imagem & Fullscreen)
   ID: W1-06 (hero-editorial) | Segmento: Website (Hero)
   Arquivos: website/scripts/W1-06-hero-editorial.js · website/styles/W1-06-hero-editorial.css
   HTML: website/hero.html#hero-editorial ([data-pattern="hero-editorial"])
   ------------------------------------------------------------
   O que faz:      Aberturas editoriais em três variações: centralizado tipográfico, imagem
     SVG offline com scrim e fullscreen com rolagem.
   Comportamento:  - Funcionamento: O script liga o botão `[data-he-scroll-to-fold]` ao
     `scrollTo` do contêiner fullscreen respeitando `prefers-reduced-motion`. - Estados: 3
     variações via `[data-variant-tabs]`; posição topo vs segunda dobra alcançada no painel
     fullscreen. - Eventos: `click` em `[data-he-scroll-to-fold]` e nos links `.he-box a`. -
     Interaçõe…
   Acessibilidade: - Desktop: Tipografia ampla com CTAs lado a lado. - Tablet: `clamp()`
     escala o título suavemente. - Mobile: Em `390px`, CTAs fazem `flex-wrap: wrap` e
     padding preserva leitura sem overflow horizontal. - Alterações de estrutura: Escala
     tipográfica fluida sem media queries extras.…
   ============================================================ */
/* --- 06. Hero Editorial --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="hero-editorial"]');
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-he-variant]"));
  var canvas = root.querySelector("[data-he-canvas]");
  var replayBtn = root.querySelector("[data-he-replay]");
  var status = root.querySelector("[data-he-status]");

  var labels = {
    classic: "Clássico",
    image: "Imagem de fundo",
    fullscreen: "Fullscreen"
  };

  function replayEntrance() {
    if (!canvas) return;
    canvas.classList.remove("is-entered");
    void canvas.offsetWidth;
    canvas.classList.add("is-entered");
  }

  function setVariant(kind) {
    tabs.forEach(function (t) {
      var active = t.getAttribute("data-he-variant") === kind;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (canvas) {
      canvas.classList.remove("is-classic", "is-image", "is-fullscreen");
      canvas.classList.add("is-" + kind);
      replayEntrance();
    }
    if (status) {
      status.textContent = "Variação: " + (labels[kind] || kind) + " — entrada coreografada executada.";
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      setVariant(tab.getAttribute("data-he-variant") || "classic");
    });
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", function () {
      replayEntrance();
      if (status) status.textContent = "Coreografia de entrada (stagger) reproduzida novamente.";
    });
  }

  Array.prototype.slice.call(root.querySelectorAll("a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA do Hero Editorial acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();

/* --- Botão Copiar ID e título (hero-editorial) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="hero-editorial"]');
  if (!sec) return;
  var btn = sec.querySelector("[data-copy-ref]");
  if (!btn || btn.dataset.copyBound) return;
  btn.dataset.copyBound = "1";
  var label = btn.querySelector("[data-copy-label]");
  var status = sec.querySelector("[data-copy-status]");
  var defaultText = label ? label.textContent : btn.textContent;
  var timer = null;

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function showCopied(text) {
    btn.classList.add("is-copied");
    if (label) label.textContent = "Copiado";
    else btn.textContent = "Copiado";
    if (status) status.textContent = "Copiado: " + text;
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      btn.classList.remove("is-copied");
      if (label) label.textContent = defaultText;
      else btn.textContent = defaultText;
    }, 1800);
  }

  btn.addEventListener("click", function () {
    var text = btn.getAttribute("data-copy-ref") || "";
    if (!text) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        showCopied(text);
      }).catch(function () {
        if (fallbackCopy(text)) showCopied(text);
      });
    } else {
      if (fallbackCopy(text)) showCopied(text);
    }
  });
})();
