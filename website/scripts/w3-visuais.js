/* ============================================================
   ATELIER · WEBSITE · P4 — Visuais Complementares
   Abas acessíveis, slider de intensidade, máscaras/transições,
   scroll reveal + parallax com progresso e aurora canvas 60fps.
   100% file:// offline.
   ============================================================ */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initVariantTabs() {
    document.querySelectorAll("[data-variant-tabs]").forEach(function (group) {
      var tabs = Array.prototype.slice.call(group.querySelectorAll("[data-variant-target]"));
      var stage = group.closest(".pattern__stage") || group.parentElement;

      function activate(tab, moveFocus) {
        var target = tab.getAttribute("data-variant-target");
        tabs.forEach(function (t) {
          var isOn = t === tab;
          t.setAttribute("aria-selected", isOn ? "true" : "false");
          t.tabIndex = isOn ? 0 : -1;
        });
        if (stage) {
          stage.querySelectorAll("[data-variant-panel]").forEach(function (panel) {
            panel.hidden = panel.getAttribute("data-variant-panel") !== target;
          });
        }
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

  /* --- W3-05 · Background Patterns --- */
  function initBackgroundPatterns() {
    var sec = document.querySelector('[data-pattern="background-patterns"]');
    if (!sec) return;

    var range = sec.querySelector("[data-bp-range]");
    var valEl = sec.querySelector("[data-bp-range-val]");
    var surfaces = Array.prototype.slice.call(sec.querySelectorAll("[data-bp-surface]"));
    var geoCanvas = sec.querySelector("[data-bp-canvas]");
    var geoBtns = Array.prototype.slice.call(sec.querySelectorAll("[data-bp-geo]"));

    function applyAlpha() {
      if (!range) return;
      var v = parseInt(range.value, 10) || 65;
      if (valEl) valEl.textContent = v + "%";
      surfaces.forEach(function (s) {
        s.style.setProperty("--bp-alpha", (v / 100).toFixed(2));
      });
    }

    if (range) {
      range.addEventListener("input", applyAlpha);
      applyAlpha();
    }

    geoBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-bp-geo");
        geoBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        if (geoCanvas) {
          geoCanvas.classList.remove("bp-canvas--grid", "bp-canvas--dots", "bp-canvas--diag");
          geoCanvas.classList.add("bp-canvas--" + mode);
        }
      });
    });
  }

  /* --- W3-06 · Image Masks & Transitions --- */
  function initImageMasks() {
    var sec = document.querySelector('[data-pattern="image-masks"]');
    if (!sec) return;

    var frame = sec.querySelector("[data-im-frame]");
    var maskBtns = Array.prototype.slice.call(sec.querySelectorAll("[data-im-mask]"));
    maskBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-im-mask");
        maskBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        if (frame) {
          frame.classList.remove("im-mask--organic", "im-mask--diagonal", "im-mask--arch");
          frame.classList.add("im-mask--" + mode);
        }
      });
    });

    var transStage = sec.querySelector("[data-im-trans-stage]");
    var transBtns = Array.prototype.slice.call(sec.querySelectorAll("[data-im-trans]"));
    transBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-im-trans");
        transBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        if (transStage) {
          transStage.classList.remove("im-trans--wave", "im-trans--slant", "im-trans--overlap");
          transStage.classList.add("im-trans--" + mode);
        }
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

  /* --- W3-08 · Aurora Canvas 60fps & Floating Glass --- */
  function initFloatingAurora() {
    var sec = document.querySelector('[data-pattern="floating-animated-bg"]');
    if (!sec) return;

    var canvas = sec.querySelector("[data-fa-canvas]");
    var toggleBtn = sec.querySelector("[data-fa-toggle]");
    var toggleLbl = sec.querySelector("[data-fa-toggle-label]");
    var floatStage = sec.querySelector("[data-fa-float-stage]");
    var paused = reducedMotion;
    var t = 1.4;
    var rafId = null;

    function syncToggleUi() {
      sec.classList.toggle("is-paused", paused);
      if (toggleBtn) toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      if (toggleLbl) toggleLbl.textContent = paused ? "Reproduzir animação" : "Pausar animação";
    }

    function drawFrame(timeVal) {
      if (!canvas) return;
      var rect = canvas.getBoundingClientRect();
      var w = Math.max(300, Math.floor(rect.width));
      var h = Math.max(240, Math.floor(rect.height));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      var ctx = canvas.getContext("2d");
      if (!ctx) return;

      var isDark = document.documentElement.classList.contains("is-dark");
      var bg = ctx.createLinearGradient(0, 0, w, h);
      if (isDark) {
        bg.addColorStop(0, "#14110f");
        bg.addColorStop(1, "#1e1714");
      } else {
        bg.addColorStop(0, "#241e1b");
        bg.addColorStop(1, "#182825");
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      var blobs = [
        { x: 0.25 + 0.16 * Math.sin(timeVal * 0.7), y: 0.35 + 0.18 * Math.cos(timeVal * 0.6), r: 0.55, c: "rgba(194, 75, 50, 0.58)" },
        { x: 0.72 + 0.15 * Math.cos(timeVal * 0.55), y: 0.42 + 0.16 * Math.sin(timeVal * 0.8), r: 0.58, c: "rgba(36, 110, 96, 0.52)" },
        { x: 0.5 + 0.18 * Math.sin(timeVal * 0.45 + 1.5), y: 0.78 + 0.12 * Math.cos(timeVal * 0.5), r: 0.52, c: "rgba(224, 158, 86, 0.42)" }
      ];

      ctx.globalCompositeOperation = "screen";
      blobs.forEach(function (b) {
        var cx = b.x * w;
        var cy = b.y * h;
        var rad = Math.max(w, h) * b.r;
        var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, b.c);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalCompositeOperation = "source-over";
    }

    function loop() {
      if (paused) {
        rafId = null;
        return;
      }
      t += 0.014;
      drawFrame(t);
      rafId = requestAnimationFrame(loop);
    }

    drawFrame(t);
    syncToggleUi();
    if (!paused) loop();

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        paused = !paused;
        syncToggleUi();
        if (!paused && !rafId) loop();
      });
    }

    if (floatStage && !reducedMotion) {
      floatStage.addEventListener("pointermove", function (e) {
        var r = floatStage.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = ((e.clientX - r.left) / r.width - 0.5) * 2;
        var py = ((e.clientY - r.top) / r.height - 0.5) * 2;
        floatStage.style.setProperty("--px", px.toFixed(2));
        floatStage.style.setProperty("--py", py.toFixed(2));
      });
      floatStage.addEventListener("pointerleave", function () {
        floatStage.style.setProperty("--px", "0");
        floatStage.style.setProperty("--py", "0");
      });
    }
  }

  function init() {
    initVariantTabs();
    initBackgroundPatterns();
    initImageMasks();
    initScrollParallax();
    initFloatingAurora();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
