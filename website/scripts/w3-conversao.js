/* ============================================================
   ATELIER · WEBSITE · P4 — Conversão & Comunicação
   Abas acessíveis, luz radial --mx/--my, validação gentil com
   micro-shake + visto SVG, contador progressivo e contagem suave.
   100% file:// offline.
   ============================================================ */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initVariantTabs() {
    var groups = document.querySelectorAll("[data-variant-tabs]");
    groups.forEach(function (group) {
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
        tab.addEventListener("click", function () {
          activate(tab, false);
        });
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

  function triggerShake(el) {
    if (!el || reducedMotion) return;
    el.classList.remove("is-shaking");
    void el.offsetWidth;
    el.classList.add("is-shaking");
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(val || "").trim());
  }

  /* --- W3-01 · CTA Section --- */
  function initCtaSection() {
    var sec = document.querySelector('[data-pattern="cta-section"]');
    if (!sec) return;
    var statusEl = sec.querySelector("[data-cta-status]");

    sec.querySelectorAll("[data-cta-glow]").forEach(function (box) {
      box.addEventListener("pointermove", function (e) {
        var r = box.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var mx = ((e.clientX - r.left) / r.width) * 100;
        var my = ((e.clientY - r.top) / r.height) * 100;
        box.style.setProperty("--mx", mx.toFixed(1) + "%");
        box.style.setProperty("--my", my.toFixed(1) + "%");
      });
    });

    sec.querySelectorAll("[data-cta-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (statusEl) {
          statusEl.textContent = "Ação registrada: " + btn.getAttribute("data-cta-action") + ".";
        }
      });
    });
  }

  /* --- W3-02 · Newsletter & Lead Capture --- */
  function validateField(input, form) {
    var name = input.name;
    var errEl = form.querySelector('[data-field-error="' + name + '"]');
    var msg = "";
    if (input.type === "checkbox") {
      if (input.required && !input.checked) msg = "Confirme o consentimento para continuar.";
    } else if (input.type === "email") {
      if (!input.value.trim()) msg = "Informe seu e-mail.";
      else if (!isValidEmail(input.value)) msg = "Digite um e-mail válido (ex.: nome@empresa.com).";
    } else if (input.tagName === "SELECT") {
      if (input.required && !input.value) msg = "Selecione uma opção.";
    } else {
      if (input.required && input.value.trim().length < 2) msg = "Preencha este campo com pelo menos 2 caracteres.";
    }

    if (errEl) errEl.textContent = msg;
    if (msg) {
      input.setAttribute("aria-invalid", "true");
      input.classList.remove("is-valid");
      return false;
    }
    input.removeAttribute("aria-invalid");
    if (input.type !== "checkbox") input.classList.add("is-valid");
    return true;
  }

  function initNewsletter() {
    var sec = document.querySelector('[data-pattern="newsletter-capture"]');
    if (!sec) return;

    sec.querySelectorAll("[data-nl-form]").forEach(function (form) {
      var kind = form.getAttribute("data-nl-form");
      var successBox = sec.querySelector('[data-nl-success="' + kind + '"]');
      var resetBtn = sec.querySelector('[data-nl-reset="' + kind + '"]');
      var submitBtn = form.querySelector("[data-nl-submit]");
      var inputs = Array.prototype.slice.call(form.querySelectorAll("input, select"));

      inputs.forEach(function (inp) {
        var evt = inp.type === "checkbox" || inp.tagName === "SELECT" ? "change" : "input";
        inp.addEventListener(evt, function () {
          if (inp.getAttribute("aria-invalid") === "true" || inp.value.trim() !== "") {
            validateField(inp, form);
          }
        });
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var firstBad = null;
        inputs.forEach(function (inp) {
          if (!validateField(inp, form) && !firstBad) firstBad = inp;
        });
        if (firstBad) {
          triggerShake(firstBad.closest(".nl-field") || firstBad);
          firstBad.focus();
          return;
        }
        if (submitBtn) submitBtn.classList.add("is-done");
        var emailInp = form.querySelector('input[type="email"]');
        var showSuccess = function () {
          form.hidden = true;
          if (successBox) {
            var msgEl = successBox.querySelector("[data-nl-success-msg]");
            if (msgEl && emailInp) {
              msgEl.textContent = "Confirmação enviada para " + emailInp.value.trim() + ".";
            }
            successBox.hidden = false;
          }
        };
        if (reducedMotion) showSuccess();
        else window.setTimeout(showSuccess, 420);
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          form.reset();
          form.hidden = false;
          if (submitBtn) submitBtn.classList.remove("is-done");
          inputs.forEach(function (inp) {
            inp.removeAttribute("aria-invalid");
            inp.classList.remove("is-valid");
          });
          form.querySelectorAll("[data-field-error]").forEach(function (el) { el.textContent = ""; });
          if (successBox) successBox.hidden = true;
          if (inputs[0]) inputs[0].focus();
        });
      }
    });
  }

  /* --- W3-03 · Contact Section --- */
  function initContact() {
    var sec = document.querySelector('[data-pattern="contact-section"]');
    if (!sec) return;

    var form = sec.querySelector("[data-ct-form]");
    var successBox = sec.querySelector("[data-ct-success]");
    var resetBtn = sec.querySelector("[data-ct-reset]");
    var submitBtn = sec.querySelector("[data-ct-submit]");
    var textarea = sec.querySelector("#ct-message");
    var counter = sec.querySelector("[data-ct-counter]");
    var meter = sec.querySelector("[data-ct-meter]");

    function updateCounter() {
      if (!textarea || !counter || !meter) return;
      var len = textarea.value.length;
      var max = parseInt(textarea.getAttribute("maxlength") || "320", 10);
      var pct = Math.min(100, (len / max) * 100);
      counter.textContent = len + " / " + max;
      meter.style.width = pct.toFixed(1) + "%";
      var isMax = len >= max;
      var isWarn = !isMax && len >= Math.floor(max * 0.8);
      counter.classList.toggle("is-warn", isWarn);
      counter.classList.toggle("is-max", isMax);
      meter.classList.toggle("is-warn", isWarn);
      meter.classList.toggle("is-max", isMax);
    }

    if (textarea) {
      textarea.addEventListener("input", updateCounter);
      updateCounter();
    }

    if (form) {
      var fields = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea"));
      fields.forEach(function (inp) {
        var evt = inp.tagName === "SELECT" ? "change" : "input";
        inp.addEventListener(evt, function () {
          if (inp.getAttribute("aria-invalid") === "true" || inp.value.trim() !== "") {
            validateField(inp, form);
          }
        });
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var firstBad = null;
        fields.forEach(function (inp) {
          if (!validateField(inp, form) && !firstBad) firstBad = inp;
        });
        if (firstBad) {
          triggerShake(firstBad.closest(".nl-field") || firstBad);
          firstBad.focus();
          return;
        }
        if (submitBtn) submitBtn.classList.add("is-done");
        var nameInp = form.querySelector("#ct-name");
        var finish = function () {
          form.hidden = true;
          if (successBox) {
            var msgEl = successBox.querySelector("[data-ct-success-msg]");
            if (msgEl && nameInp) {
              msgEl.textContent = "Obrigado, " + nameInp.value.trim() + "! Responderemos em até 4h úteis.";
            }
            successBox.hidden = false;
          }
        };
        if (reducedMotion) finish();
        else window.setTimeout(finish, 420);
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          form.reset();
          form.hidden = false;
          if (submitBtn) submitBtn.classList.remove("is-done");
          fields.forEach(function (inp) {
            inp.removeAttribute("aria-invalid");
            inp.classList.remove("is-valid");
          });
          form.querySelectorAll("[data-field-error]").forEach(function (el) { el.textContent = ""; });
          if (successBox) successBox.hidden = true;
          updateCounter();
          if (fields[0]) fields[0].focus();
        });
      }
    }

    var quickStatus = sec.querySelector("[data-ct-quick-status]");
    sec.querySelectorAll("[data-ct-quick]").forEach(function (card) {
      card.addEventListener("click", function () {
        if (quickStatus) quickStatus.textContent = card.getAttribute("data-ct-quick");
      });
    });
  }

  /* --- W3-04 · Trust & Social Proof --- */
  function initTrust() {
    var sec = document.querySelector('[data-pattern="trust-social-proof"]');
    if (!sec) return;
    var vals = Array.prototype.slice.call(sec.querySelectorAll("[data-count-to]"));
    var replayBtn = sec.querySelector("[data-tr-replay]");

    function formatVal(el, num) {
      var prefix = el.getAttribute("data-count-prefix") || "";
      var suffix = el.getAttribute("data-count-suffix") || "";
      var dec = parseInt(el.getAttribute("data-count-decimals") || "0", 10);
      return prefix + num.toFixed(dec) + suffix;
    }

    function animateCounts() {
      vals.forEach(function (el) {
        var target = parseFloat(el.getAttribute("data-count-to") || "0");
        if (reducedMotion) {
          el.textContent = formatVal(el, target);
          return;
        }
        var start = performance.now();
        var dur = 760;
        function step(now) {
          var t = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - t, 3);
          el.textContent = formatVal(el, target * eased);
          if (t < 1) requestAnimationFrame(step);
          else el.textContent = formatVal(el, target);
        }
        requestAnimationFrame(step);
      });
    }

    if ("IntersectionObserver" in window && !reducedMotion) {
      var done = false;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !done) {
            done = true;
            animateCounts();
            io.disconnect();
          }
        });
      }, { threshold: 0.25 });
      io.observe(sec);
    } else {
      animateCounts();
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", animateCounts);
    }
  }

  function init() {
    initVariantTabs();
    initCtaSection();
    initNewsletter();
    initContact();
    initTrust();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
