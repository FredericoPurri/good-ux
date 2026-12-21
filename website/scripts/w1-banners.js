/* ============================================================
   ATELIER · WEBSITE · W1 — Banners (2 componentes independentes)
   Cada IIFE respeita estritamente sua cerca [data-pattern="<id>"].
   ============================================================ */

/* --- 09. Banner Promo (Countdown + Cupom copiável 100% file://) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="banner-promo"]');
  if (!root) return;

  var timerEl = root.querySelector("[data-bp-timer]");
  var pauseBtn = root.querySelector("[data-bp-pause]");
  var couponBtn = root.querySelector("[data-bp-coupon]");
  var couponLabel = root.querySelector("[data-bp-coupon-label]");
  var status = root.querySelector("[data-bp-status]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var remaining = 3 * 3600 + 42 * 60 + 18;
  var paused = reduce.matches;
  var intervalId = null;

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function renderTime() {
    if (!timerEl) return;
    var h = Math.floor(remaining / 3600);
    var m = Math.floor((remaining % 3600) / 60);
    var s = remaining % 60;
    timerEl.textContent = pad(h) + ":" + pad(m) + ":" + pad(s);
  }

  function syncPause() {
    if (!pauseBtn) return;
    pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    pauseBtn.textContent = paused ? "Retomar contador" : "Pausar contador";
  }

  function startTimer() {
    if (intervalId) clearInterval(intervalId);
    if (paused) return;
    intervalId = setInterval(function () {
      remaining = remaining > 0 ? remaining - 1 : 3 * 3600;
      renderTime();
    }, 1000);
  }

  if (pauseBtn) {
    pauseBtn.addEventListener("click", function () {
      paused = !paused;
      syncPause();
      startTimer();
      if (status) status.textContent = paused ? "Contador regressivo pausado." : "Contador regressivo em andamento.";
    });
  }

  renderTime();
  syncPause();
  startTimer();

  function copyFallback(text) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    } catch (err) {}
  }

  var copyReset = null;
  if (couponBtn) {
    couponBtn.addEventListener("click", function () {
      var code = couponBtn.getAttribute("data-bp-coupon") || "ATELIER20";
      var done = function () {
        couponBtn.classList.add("is-copied");
        if (couponLabel) couponLabel.textContent = "Copiado: " + code;
        if (status) status.textContent = "Cupom " + code + " copiado para a área de transferência.";
        if (copyReset) clearTimeout(copyReset);
        copyReset = setTimeout(function () {
          couponBtn.classList.remove("is-copied");
          if (couponLabel) couponLabel.textContent = "Copiar cupom: " + code;
        }, 2200);
      };

      done();
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(code).catch(function () {
          copyFallback(code);
        });
      } else {
        copyFallback(code);
      }
    });
  }

  Array.prototype.slice.call(root.querySelectorAll("a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "Link promocional acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();

/* --- 10. Banner CTA --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="banner-cta"]');
  if (!root) return;

  var status = root.querySelector("[data-bc-status]");
  Array.prototype.slice.call(root.querySelectorAll(".bc-stage a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA do banner acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();
