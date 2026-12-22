/* ============================================================
   W3-02 · Newsletter Capture
   ID: W3-02 (newsletter-capture) | Segmento: Website (Conversão e Comunicação)
   Arquivos: website/scripts/W3-02-newsletter-capture.js · website/styles/W3-02-newsletter-capture.css
   HTML: website/conversao.html#newsletter-capture ([data-pattern="newsletter-capture"])
   ------------------------------------------------------------
   O que faz:      Captura de newsletter e geração de leads com validação em tempo real,
     aria-invalid, consentimento opcional e feedback sem reload.
   Comportamento:  - Validação explícita no evento `submit` sem reload
     (`e.preventDefault()`), usando regex de e-mail e tamanho mínimo. - Campos marcados como
     inválidos revalidam em tempo real nos eventos `input`/`change` assim que o usuário
     corrige. - Em erro, move o foco ao primeiro campo `[aria-invalid="true"]`; em sucesso,
     anuncia confirmação em `data-…
   Acessibilidade: - Em `<= 720px`, `.nl-inline` e `.nl-grid` viram `1fr`, padding do cartão
     cai para `18px 14px` e `.nl-submit` ocupa `width: 100%`.
   ============================================================ */
(function () {
  "use strict";
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function triggerShake(el) {
    if (!el || reducedMotion) return;
    el.classList.remove("is-shaking");
    void el.offsetWidth;
    el.classList.add("is-shaking");
  }
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(val || "").trim());
  }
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

  initLocalVariantTabs(document.querySelector('[data-pattern="newsletter-capture"]'));
  initNewsletter();
})();

/* --- Botão Copiar ID e título (newsletter-capture) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="newsletter-capture"]');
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
