/* ============================================================
   ATELIER · WEBSITE · W2 — Carousels e Galerias (Craft P3)
   Cada IIFE respeita estritamente sua cerca [data-pattern="<id>"].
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

/* --- 04. Before and After Gallery --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="before-after"]');
  if (!root) return;

  var stage = root.querySelector("[data-ba-stage]");
  var handle = root.querySelector("[data-ba-handle]");
  var readout = root.querySelector("[data-ba-readout]");
  var statusEl = root.querySelector("[data-ba-status]");
  var presets = Array.prototype.slice.call(root.querySelectorAll("[data-ba-preset]"));
  if (!stage || !handle) return;

  var value = 50;

  function setPosition(pct, animate) {
    stage.classList.toggle("is-animated", Boolean(animate));
    value = Math.max(0, Math.min(100, Math.round(pct)));
    stage.style.setProperty("--ba-pos", value + "%");
    handle.setAttribute("aria-valuenow", String(value));
    handle.setAttribute("aria-valuetext", value + "% Depois visível");
    if (readout) readout.textContent = "Divisor em " + value + "%";
    if (statusEl) statusEl.textContent = "Divisor em " + value + "% · " + value + "% Depois, " + (100 - value) + "% Antes.";
    presets.forEach(function (btn) {
      btn.classList.toggle("is-active", parseInt(btn.getAttribute("data-ba-preset"), 10) === value);
    });
  }

  function updateFromClientX(clientX) {
    var rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    var pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(pct, false);
  }

  var dragging = false;
  stage.addEventListener("pointerdown", function (e) {
    dragging = true;
    stage.classList.add("is-dragging");
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    }
    updateFromClientX(e.clientX);
    handle.focus();
  });
  stage.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });
  function stopDrag() {
    dragging = false;
    stage.classList.remove("is-dragging");
  }
  stage.addEventListener("pointerup", stopDrag);
  stage.addEventListener("pointercancel", stopDrag);

  handle.addEventListener("keydown", function (e) {
    var step = e.shiftKey ? 1 : 5;
    if (e.key === "ArrowLeft") { e.preventDefault(); setPosition(value - step, false); }
    if (e.key === "ArrowRight") { e.preventDefault(); setPosition(value + step, false); }
    if (e.key === "Home") { e.preventDefault(); setPosition(0, true); }
    if (e.key === "End") { e.preventDefault(); setPosition(100, true); }
  });

  presets.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = parseInt(btn.getAttribute("data-ba-preset"), 10);
      if (!isNaN(target)) setPosition(target, true);
    });
  });

  setPosition(50, false);
})();
