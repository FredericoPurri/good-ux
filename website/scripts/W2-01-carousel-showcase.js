/* ============================================================
   W2-01 · Image, Product, Content & Testimonial Carousels
   ID: W2-01 (carousel-showcase) | Segmento: Website (Carousels e Galerias)
   Arquivos: website/scripts/W2-01-carousel-showcase.js · website/styles/W2-01-carousel-showcase.css
   HTML: website/galerias.html#carousel-showcase ([data-pattern="carousel-showcase"])
   ------------------------------------------------------------
   O que faz:      Carrossel multi-modo (Imagem, Produto, Depoimento) com setas, indicadores
     clicáveis, autoplay pausável, arraste por ponteiro e loop infinito.
   Comportamento:  - Funcionamento: A IIFE controla o índice ativo, desloca
     `[data-cs-track]` via `translate3d(-index * 100%, 0, 0)`, sincroniza dots
     (`aria-current`), contador, loop modular, arraste por ponteiro (limiar 40px) e
     alternância de painéis `[data-cs-panel]`. - Estados: Slide ativo (`aria-current="true"`
     no dot); `.is-dragging` no viewport duran…
   Acessibilidade: - Contrato ARIA e teclado: `role="region"
     aria-roledescription="carousel"`, slides com `role="group"
     aria-roledescription="slide"`, indicadores com `aria-current`, foco visível de 2px e
     região viva `[data-cs-status]` (`role="status" aria-live="polite"`).
   ============================================================ */
/* --- 01. Carousel Showcase --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="carousel-showcase"]');
  if (!root) return;

  var viewport = root.querySelector("[data-cs-viewport]");
  var track = root.querySelector("[data-cs-track]");
  var slides = Array.prototype.slice.call(root.querySelectorAll("[data-cs-slide]"));
  var dots = Array.prototype.slice.call(root.querySelectorAll("[data-cs-dot]"));
  var prevBtn = root.querySelector("[data-cs-prev]");
  var nextBtn = root.querySelector("[data-cs-next]");
  var playBtn = root.querySelector("[data-cs-play]");
  var loopBtn = root.querySelector("[data-cs-loop]");
  var modeBtns = Array.prototype.slice.call(root.querySelectorAll("[data-cs-mode]"));
  var countEl = root.querySelector("[data-cs-count]");
  var statusEl = root.querySelector("[data-cs-status]");
  var progressBar = root.querySelector("[data-cs-progress]");
  if (!viewport || !track || slides.length === 0) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var index = 0;
  var total = slides.length;
  var loop = true;
  var mode = "image";
  var autoplayOn = !reducedMotion;
  var hoverPaused = false;
  var timer = null;

  var modeLabels = { image: "Imagem", product: "Produto", testimonial: "Depoimento" };

  function announce(msg) {
    if (statusEl) statusEl.textContent = msg;
  }

  function restartProgress() {
    if (!progressBar) return;
    progressBar.classList.remove("is-running", "is-paused");
    if (!autoplayOn || reducedMotion) {
      progressBar.style.transform = "scaleX(0)";
      return;
    }
    progressBar.style.transform = "";
    void progressBar.offsetWidth;
    progressBar.classList.add("is-running");
    if (hoverPaused) progressBar.classList.add("is-paused");
  }

  function setProgressPaused(isPaused) {
    if (!progressBar) return;
    progressBar.classList.toggle("is-paused", isPaused);
  }

  function render() {
    track.style.transform = "translate3d(" + (-index * 100) + "%, 0, 0)";
    slides.forEach(function (slide, i) {
      slide.classList.toggle("is-active", i === index);
      slide.classList.toggle("is-prev", i === (index - 1 + total) % total);
      slide.classList.toggle("is-next", i === (index + 1) % total);
    });
    dots.forEach(function (dot, i) {
      dot.setAttribute("aria-current", i === index ? "true" : "false");
    });
    if (countEl) {
      countEl.textContent = "0" + (index + 1) + " / 0" + total;
    }
    if (prevBtn) prevBtn.disabled = !loop && index === 0;
    if (nextBtn) nextBtn.disabled = !loop && index === total - 1;
    announce("Slide " + (index + 1) + " de " + total + " · Modo " + (modeLabels[mode] || mode) + (autoplayOn ? " · Autoplay ativo." : " · Autoplay pausado."));
  }

  function goTo(nextIdx) {
    if (loop) {
      index = ((nextIdx % total) + total) % total;
    } else {
      index = Math.max(0, Math.min(total - 1, nextIdx));
    }
    render();
    restartProgress();
  }

  function stopTimer() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function syncPlayBtn() {
    if (!playBtn) return;
    playBtn.setAttribute("aria-pressed", autoplayOn ? "true" : "false");
    playBtn.classList.toggle("is-on", autoplayOn);
    playBtn.textContent = autoplayOn ? "Pausar autoplay" : "Reproduzir autoplay";
  }

  function startTimer() {
    stopTimer();
    if (!autoplayOn || hoverPaused) return;
    restartProgress();
    timer = window.setInterval(function () {
      if (!loop && index === total - 1) {
        autoplayOn = false;
        syncPlayBtn();
        stopTimer();
        restartProgress();
        render();
        return;
      }
      goTo(index + 1);
    }, 4500);
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { goTo(index - 1); startTimer(); });
  if (nextBtn) nextBtn.addEventListener("click", function () { goTo(index + 1); startTimer(); });

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      var target = parseInt(dot.getAttribute("data-cs-dot"), 10);
      if (!isNaN(target)) {
        goTo(target);
        startTimer();
      }
    });
  });

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      autoplayOn = !autoplayOn;
      syncPlayBtn();
      if (autoplayOn) startTimer(); else { stopTimer(); restartProgress(); }
      render();
    });
  }

  if (loopBtn) {
    loopBtn.addEventListener("click", function () {
      loop = !loop;
      loopBtn.setAttribute("aria-pressed", loop ? "true" : "false");
      loopBtn.classList.toggle("is-on", loop);
      loopBtn.textContent = loop ? "Loop infinito: On" : "Loop infinito: Off";
      render();
    });
  }

  modeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      mode = btn.getAttribute("data-cs-mode") || "image";
      modeBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      var panels = root.querySelectorAll("[data-cs-panel]");
      panels.forEach(function (p) {
        p.hidden = p.getAttribute("data-cs-panel") !== mode;
      });
      render();
    });
  });

  viewport.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); startTimer(); }
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); startTimer(); }
    if (e.key === "Home") { e.preventDefault(); goTo(0); startTimer(); }
    if (e.key === "End") { e.preventDefault(); goTo(total - 1); startTimer(); }
  });

  /* Pausa em hover e foco */
  var region = root.querySelector("[data-cs-region]");
  if (region) {
    region.addEventListener("mouseenter", function () { hoverPaused = true; stopTimer(); setProgressPaused(true); });
    region.addEventListener("mouseleave", function () { hoverPaused = false; setProgressPaused(false); startTimer(); });
    region.addEventListener("focusin", function () { hoverPaused = true; stopTimer(); setProgressPaused(true); });
    region.addEventListener("focusout", function () { hoverPaused = false; setProgressPaused(false); startTimer(); });
  }

  /* Arraste por ponteiro com resistência nas bordas e inércia */
  var dragging = false;
  var startX = 0;
  var startTime = 0;
  var deltaX = 0;

  viewport.addEventListener("pointerdown", function (e) {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragging = true;
    startX = e.clientX;
    startTime = Date.now();
    deltaX = 0;
    viewport.classList.add("is-dragging");
    if (viewport.setPointerCapture) {
      try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
    }
    stopTimer();
    setProgressPaused(true);
  });

  viewport.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var rawDelta = e.clientX - startX;
    var atStartEdge = !loop && index === 0 && rawDelta > 0;
    var atEndEdge = !loop && index === total - 1 && rawDelta < 0;
    deltaX = (atStartEdge || atEndEdge) ? rawDelta * 0.32 : rawDelta;
    var pct = (deltaX / Math.max(1, viewport.clientWidth)) * 100;
    track.style.transform = "translate3d(" + (-index * 100 + pct) + "%, 0, 0)";
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    viewport.classList.remove("is-dragging");
    var elapsed = Math.max(1, Date.now() - startTime);
    var velocity = Math.abs(deltaX) / elapsed;
    if (Math.abs(deltaX) > 42 || (velocity > 0.45 && Math.abs(deltaX) > 18)) {
      goTo(deltaX < 0 ? index + 1 : index - 1);
    } else {
      render();
    }
    deltaX = 0;
    setProgressPaused(false);
    startTimer();
  }

  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  syncPlayBtn();
  render();
  startTimer();
})();

/* --- Botão Copiar ID e título (carousel-showcase) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="carousel-showcase"]');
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
