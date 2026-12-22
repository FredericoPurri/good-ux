/* ============================================================
   W2-02 · Fullscreen Slider
   ID: W2-02 (fullscreen-slider) | Segmento: Website (Carousels e Galerias)
   Arquivos: website/scripts/W2-02-fullscreen-slider.js · website/styles/W2-02-fullscreen-slider.css
   HTML: website/galerias.html#fullscreen-slider ([data-pattern="fullscreen-slider"])
   ------------------------------------------------------------
   O que faz:      Palco em proporção cheia com crossfade suave, contador 01/04, legenda
     sobre scrim legível, miniaturas e navegação completa por teclado.
   Comportamento:  - Funcionamento: A IIFE mantém o índice modular das cenas, alterna
     `.is-active` e `aria-hidden` nos slides, sincroniza miniaturas e contador, e permite
     expandir o palco em overlay fixo saindo por botão ou `Escape`. - Estados: Slide ativo
     (`.is-active`, `aria-hidden="false"`) vs inativo (`aria-hidden="true"`); miniatura
     ativa (`.is-active…
   Acessibilidade: - Contrato ARIA e teclado: `role="region"
     aria-roledescription="carousel"`, `aria-hidden` nas cenas inativas, `aria-current` nas
     miniaturas, foco restaurado em `[data-fs-expand]` ao sair com `Escape` e anúncios em
     `[data-fs-status]`.
   ============================================================ */
/* --- 02. Fullscreen Slider --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="fullscreen-slider"]');
  if (!root) return;

  var stage = root.querySelector("[data-fs-root]");
  var viewport = root.querySelector("[data-fs-viewport]");
  var slides = Array.prototype.slice.call(root.querySelectorAll("[data-fs-slide]"));
  var thumbs = Array.prototype.slice.call(root.querySelectorAll("[data-fs-thumb]"));
  var indicator = root.querySelector("[data-fs-indicator]");
  var prevBtn = root.querySelector("[data-fs-prev]");
  var nextBtn = root.querySelector("[data-fs-next]");
  var expandBtn = root.querySelector("[data-fs-expand]");
  var counter = root.querySelector("[data-fs-counter]");
  var statusEl = root.querySelector("[data-fs-status]");
  if (!viewport || slides.length === 0) return;

  var index = 0;
  var total = slides.length;

  function positionIndicator() {
    if (!indicator || !thumbs[index]) return;
    var activeThumb = thumbs[index];
    indicator.style.width = activeThumb.offsetWidth + "px";
    indicator.style.transform = "translate3d(" + (activeThumb.offsetLeft - 4) + "px, 0, 0)";
  }

  function render(animateCounter) {
    slides.forEach(function (s, i) {
      var active = i === index;
      s.classList.toggle("is-active", active);
      s.setAttribute("aria-hidden", active ? "false" : "true");
    });
    thumbs.forEach(function (t, i) {
      var active = i === index;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-current", active ? "true" : "false");
    });
    positionIndicator();
    if (counter) {
      if (animateCounter) {
        counter.classList.add("is-ticking");
        window.setTimeout(function () {
          counter.textContent = "0" + (index + 1) + " / 0" + total;
          counter.classList.remove("is-ticking");
        }, 120);
      } else {
        counter.textContent = "0" + (index + 1) + " / 0" + total;
      }
    }
    var heading = slides[index].querySelector("h3");
    if (statusEl) {
      statusEl.textContent = "Cena 0" + (index + 1) + " de 0" + total + " · " + (heading ? heading.textContent : "") + ".";
    }
  }

  function goTo(nextIdx) {
    index = ((nextIdx % total) + total) % total;
    render(true);
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { goTo(index - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { goTo(index + 1); });

  thumbs.forEach(function (t) {
    t.addEventListener("click", function () {
      var target = parseInt(t.getAttribute("data-fs-thumb"), 10);
      if (!isNaN(target)) goTo(target);
    });
  });

  function setExpanded(on) {
    if (!stage || !expandBtn) return;
    stage.classList.toggle("is-expanded", on);
    expandBtn.setAttribute("aria-pressed", on ? "true" : "false");
    expandBtn.textContent = on ? "Reduzir palco" : "Expandir palco";
    window.requestAnimationFrame(positionIndicator);
  }

  if (expandBtn) {
    expandBtn.addEventListener("click", function () {
      setExpanded(!stage.classList.contains("is-expanded"));
    });
  }

  viewport.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
    if (e.key === "Home") { e.preventDefault(); goTo(0); }
    if (e.key === "End") { e.preventDefault(); goTo(total - 1); }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && stage && stage.classList.contains("is-expanded")) {
      setExpanded(false);
      if (expandBtn) expandBtn.focus();
    }
  });

  window.addEventListener("resize", positionIndicator);
  render(false);
})();

/* --- Botão Copiar ID e título (fullscreen-slider) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="fullscreen-slider"]');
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
