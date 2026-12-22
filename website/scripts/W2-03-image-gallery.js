/* ============================================================
   W2-03 · Image Galleries & Masonry Galleries
   ID: W2-03 (image-gallery) | Segmento: Website (Carousels e Galerias)
   Arquivos: website/scripts/W2-03-image-gallery.js · website/styles/W2-03-image-gallery.css
   HTML: website/galerias.html#image-gallery ([data-pattern="image-gallery"])
   ------------------------------------------------------------
   O que faz:      Grade uniforme com filtro por categoria + lightbox acessível (Escape,
     setas e retorno de foco) e galeria Masonry responsiva.
   Comportamento:  - Funcionamento: Filtros ocultam itens não correspondentes via `hidden` e
     anunciam a contagem; clicar em qualquer cartão visível (grade ou masonry) abre o
     lightbox clonando o SVG inline, permite navegar entre os itens visíveis do painel ativo
     e devolve o foco ao disparador ao fechar. - Estados: Filtro ativo (`.is-active`,
     `aria-pressed="…
   Acessibilidade: - Contrato ARIA e teclado: Cartões são `<button type="button">` focáveis;
     lightbox usa `role="dialog" aria-modal="true" aria-labelledby="ig-lb-title"`, foca o
     botão Fechar ao abrir e devolve o foco a `lastTrigger` ao fechar; `[data-ig-status]`
     anuncia contagens.
   ============================================================ */
/* --- 03. Image Gallery & Masonry + Lightbox --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="image-gallery"]');
  if (!root) return;

  var filters = Array.prototype.slice.call(root.querySelectorAll("[data-ig-filter]"));
  var gridItems = Array.prototype.slice.call(root.querySelectorAll("[data-ig-grid] [data-ig-open]"));
  var allTriggers = Array.prototype.slice.call(root.querySelectorAll("[data-ig-open]"));
  var lightbox = root.querySelector("[data-ig-lightbox]");
  var lbTitle = root.querySelector("[data-ig-lb-title]");
  var lbDesc = root.querySelector("[data-ig-lb-desc]");
  var lbCanvas = root.querySelector("[data-ig-lb-canvas]");
  var lbPrev = root.querySelector("[data-ig-lb-prev]");
  var lbNext = root.querySelector("[data-ig-lb-next]");
  var lbCloses = Array.prototype.slice.call(root.querySelectorAll("[data-ig-lb-close]"));
  var statusEl = root.querySelector("[data-ig-status]");
  if (!lightbox) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var activeList = [];
  var activeIdx = 0;
  var lastTrigger = null;
  var closeTimer = null;

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-ig-filter") || "all";
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var shown = 0;
      gridItems.forEach(function (item) {
        var match = cat === "all" || item.getAttribute("data-ig-cat") === cat;
        item.hidden = !match;
        if (match) {
          item.classList.remove("is-entering");
          item.style.animationDelay = (shown * 45) + "ms";
          void item.offsetWidth;
          item.classList.add("is-entering");
          shown += 1;
        }
      });
      if (statusEl) {
        statusEl.textContent = shown + (shown === 1 ? " item visível" : " itens visíveis") + " no filtro " + cat + ".";
      }
    });
  });

  function renderLightbox(swapAnim) {
    var item = activeList[activeIdx];
    if (!item) return;
    var apply = function () {
      var title = item.getAttribute("data-ig-title") || "Imagem";
      var desc = item.getAttribute("data-ig-desc") || "";
      var svg = item.querySelector("svg");
      if (lbTitle) lbTitle.textContent = title + " (" + (activeIdx + 1) + "/" + activeList.length + ")";
      if (lbDesc) lbDesc.textContent = desc;
      if (lbCanvas) {
        lbCanvas.innerHTML = "";
        if (svg) lbCanvas.appendChild(svg.cloneNode(true));
        lbCanvas.classList.remove("is-swapping");
      }
    };
    if (swapAnim && lbCanvas && !reducedMotion) {
      lbCanvas.classList.add("is-swapping");
      window.setTimeout(apply, 130);
    } else {
      apply();
    }
  }

  function openLightbox(trigger) {
    if (closeTimer) { window.clearTimeout(closeTimer); closeTimer = null; }
    var panel = trigger.closest("[data-variant-panel]");
    var pool = panel ? Array.prototype.slice.call(panel.querySelectorAll("[data-ig-open]")) : allTriggers;
    activeList = pool.filter(function (el) { return !el.hidden; });
    activeIdx = Math.max(0, activeList.indexOf(trigger));
    lastTrigger = trigger;
    renderLightbox(false);
    lightbox.hidden = false;
    window.requestAnimationFrame(function () {
      lightbox.classList.add("is-open");
    });
    var closeBtn = lightbox.querySelector("button[data-ig-lb-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.classList.remove("is-open");
    var finish = function () {
      lightbox.hidden = true;
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    };
    if (reducedMotion) {
      finish();
    } else {
      closeTimer = window.setTimeout(finish, 240);
    }
  }

  allTriggers.forEach(function (btn) {
    btn.addEventListener("click", function () { openLightbox(btn); });
  });

  lbCloses.forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });

  if (lbPrev) {
    lbPrev.addEventListener("click", function () {
      if (activeList.length === 0) return;
      activeIdx = (activeIdx - 1 + activeList.length) % activeList.length;
      renderLightbox(true);
    });
  }
  if (lbNext) {
    lbNext.addEventListener("click", function () {
      if (activeList.length === 0) return;
      activeIdx = (activeIdx + 1) % activeList.length;
      renderLightbox(true);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
    if (e.key === "ArrowLeft" && activeList.length > 0) {
      e.preventDefault();
      activeIdx = (activeIdx - 1 + activeList.length) % activeList.length;
      renderLightbox(true);
    }
    if (e.key === "ArrowRight" && activeList.length > 0) {
      e.preventDefault();
      activeIdx = (activeIdx + 1) % activeList.length;
      renderLightbox(true);
    }
  });
})();

/* --- Botão Copiar ID e título (image-gallery) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="image-gallery"]');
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
