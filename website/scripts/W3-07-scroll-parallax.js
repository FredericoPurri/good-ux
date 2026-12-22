/* ============================================================
   W3-07 · Scroll Reveals & Parallax
   ID: W3-07 (scroll-parallax) | Segmento: Website (Elementos Visuais Complementares)
   Arquivos: website/scripts/W3-07-scroll-parallax.js · website/styles/W3-07-scroll-parallax.css
   HTML: website/visuais.html#scroll-parallax ([data-pattern="scroll-parallax"])
   ------------------------------------------------------------
   O que faz:      Palco rolável interno com revelação progressiva via IntersectionObserver
     (fade-up, stagger, barra de progresso), parallax suave em camadas e botão Reiniciar.
   Comportamento:  - `IntersectionObserver` com `root: scroller` e `threshold: 0.2` adiciona
     `.is-visible` e chama `unobserve()` uma única vez por cartão. - Listener `scroll` com
     `{ passive: true }` atualiza a largura de `[data-sp-bar]` e os deslocamentos
     `translate3d` das camadas de parallax. - Botão `[data-sp-reset]` devolve `scrollTop =
     0` nos dois palc…
   Acessibilidade: - Palcos têm altura fixa confortável (`270px`) com `overflow-y: auto` e
     zero overflow horizontal em desktop e mobile (`390px`).
   ============================================================ */
(function () {
  "use strict";
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function initLocalVariantTabs(sec) {
    if (!sec) return;
    sec.querySelectorAll("[data-variant-tabs]").forEach(function (group) {
      if (group.dataset.variantTabsBound) return;
      group.dataset.variantTabsBound = "1";
      var tabs = Array.prototype.slice.call(group.querySelectorAll("[data-variant-target]"));
      var stage = group.closest(".pattern__stage") || sec;
      function activate(tab, moveFocus) {
        var target = tab.getAttribute("data-variant-target");
        tabs.forEach(function (t) {
          var isOn = t === tab;
          t.setAttribute("aria-selected", isOn ? "true" : "false");
          t.tabIndex = isOn ? 0 : -1;
        });
        stage.querySelectorAll("[data-variant-panel]").forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-variant-panel") !== target;
        });
        if (moveFocus) tab.focus();
      }
      tabs.forEach(function (tab, idx) {
        tab.addEventListener("click", function () { activate(tab, false); });
        tab.addEventListener("keydown", function (e) {
          var next = idx;
          if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
          else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
          else if (e.key === "Home") next = 0;
          else if (e.key === "End") next = tabs.length - 1;
          else return;
          e.preventDefault();
          activate(tabs[next], true);
        });
      });
    });
  }
  /* --- W3-07 · Scroll Reveal & Parallax --- */
  function initScrollParallax() {
    var sec = document.querySelector('[data-pattern="scroll-parallax"]');
    if (!sec) return;

    var revealBox = sec.querySelector('[data-sp-scroll="reveal"]');
    var revealBar = sec.querySelector('[data-sp-progress="reveal"]');
    var items = Array.prototype.slice.call(sec.querySelectorAll("[data-sp-item]"));
    var pxBox = sec.querySelector('[data-sp-scroll="parallax"]');
    var pxBar = sec.querySelector('[data-sp-progress="parallax"]');
    var pxLayers = Array.prototype.slice.call(sec.querySelectorAll("[data-px-speed]"));
    var resetBtn = sec.querySelector("[data-sp-reset]");

    function updateProgress(box, bar) {
      if (!box || !bar) return 0;
      var max = Math.max(1, box.scrollHeight - box.clientHeight);
      var ratio = Math.min(1, Math.max(0, box.scrollTop / max));
      bar.style.width = (ratio * 100).toFixed(1) + "%";
      return ratio;
    }

    var io = null;
    function observeItems() {
      if (reducedMotion || !("IntersectionObserver" in window) || !revealBox) {
        items.forEach(function (el) { el.classList.add("is-visible"); });
        return;
      }
      if (io) io.disconnect();
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      }, { root: revealBox, threshold: 0.15 });
      items.forEach(function (el) { io.observe(el); });
    }

    if (revealBox) {
      revealBox.addEventListener("scroll", function () {
        updateProgress(revealBox, revealBar);
      });
      observeItems();
    }

    function updateParallax() {
      var ratio = updateProgress(pxBox, pxBar);
      if (reducedMotion) return;
      pxLayers.forEach(function (layer) {
        var speed = parseFloat(layer.getAttribute("data-px-speed") || "0");
        var offset = ratio * speed * 90;
        layer.style.transform = "translate3d(0, " + (-offset).toFixed(1) + "px, 0)";
      });
    }

    if (pxBox) {
      pxBox.addEventListener("scroll", updateParallax);
      updateParallax();
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (revealBox) {
          revealBox.scrollTop = 0;
          updateProgress(revealBox, revealBar);
          if (!reducedMotion) {
            items.forEach(function (el) { el.classList.remove("is-visible"); });
            window.setTimeout(observeItems, 80);
          }
        }
        if (pxBox) {
          pxBox.scrollTop = 0;
          updateParallax();
        }
      });
    }
  }

  initLocalVariantTabs(document.querySelector('[data-pattern="scroll-parallax"]'));
  initScrollParallax();
})();

/* --- Botão Copiar ID e título (scroll-parallax) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="scroll-parallax"]');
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
