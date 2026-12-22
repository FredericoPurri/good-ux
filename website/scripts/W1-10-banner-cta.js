/* ============================================================
   W1-10 · CTA, Full-width, Image & Split Banners
   ID: W1-10 (banner-cta) | Segmento: Website (Banners)
   Arquivos: website/scripts/W1-10-banner-cta.js · website/styles/W1-10-banner-cta.css
   HTML: website/banners.html#banner-cta ([data-pattern="banner-cta"])
   ------------------------------------------------------------
   O que faz:      Banners de chamada intermediária nas variações full-width alto contraste,
     imagem offline com scrim e split 50/50.
   Comportamento:  - Funcionamento: As variações são controladas pelas abas acessíveis da
     casca; a IIFE escopada intercepta cliques de demonstração para dar feedback imediato na
     região viva. - Estados: 3 variações visuais selecionáveis via `[data-variant-tabs]`
     (`hidden`). - Eventos: `click` nos links `.bc-stage a`. - Interações: Alternar abas
     exibe cada a…
   Acessibilidade: - Desktop: Full-width em linha, split em 2 colunas 50/50. - Tablet:
     Mantém 2 colunas no split até `720px`. - Mobile: Em `<= 720px`, `.bc-split` empilha em
     1 coluna (`grid-template-columns: 1fr`) e `.bc-full` faz `flex-wrap: wrap`. -
     Alterações de estrutura: Empilhamento vertical…
   ============================================================ */
/* --- 10. Banner CTA (luz radial acompanhando o ponteiro) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="banner-cta"]');
  if (!root) return;

  var glowBanner = root.querySelector("[data-bc-glow]");
  var status = root.querySelector("[data-bc-status]");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (glowBanner && !reduced) {
    glowBanner.addEventListener("pointermove", function (event) {
      var rect = glowBanner.getBoundingClientRect();
      var mx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      var my = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      glowBanner.style.setProperty("--mx", mx.toFixed(1) + "%");
      glowBanner.style.setProperty("--my", my.toFixed(1) + "%");
    });
  }

  Array.prototype.slice.call(root.querySelectorAll(".bc-stage a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA do banner acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();

/* --- Botão Copiar ID e título (banner-cta) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="banner-cta"]');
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
