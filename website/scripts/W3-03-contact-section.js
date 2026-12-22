/* ============================================================
   W3-03 · Contact Section
   ID: W3-03 (contact-section) | Segmento: Website (Conversão e Comunicação)
   Arquivos: website/scripts/W3-03-contact-section.js · website/styles/W3-03-contact-section.css
   HTML: website/conversao.html#contact-section ([data-pattern="contact-section"])
   ------------------------------------------------------------
   O que faz:      Seção de contato em 2 colunas com canais, horários, mapa ilustrativo SVG
     offline, formulário validado, contador de caracteres e envio simulado.
   Comportamento:  - Evento `input` em `[data-ct-message]` atualiza `[data-ct-counter]` (`N
     / 280`) em tempo real e limpa `aria-invalid` quando atinge o mínimo de 10 caracteres. -
     `submit` valida nome (`>= 2`), assunto e mensagem (`>= 10`), atualiza `aria-invalid` e
     `data-state="ok"|"err"`, sem reload. - Clique em `[data-ct-copy]` anuncia o canal
     seleciona…
   Acessibilidade: - Em `<= 720px`, `.ct-layout` e `.ct-quick-grid` viram `1fr` e padding
     cai para `16px 14px`; SVG do mapa usa `width: 100%; height: auto`.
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

  initLocalVariantTabs(document.querySelector('[data-pattern="contact-section"]'));
  initContact();
})();

/* --- Botão Copiar ID e título (contact-section) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="contact-section"]');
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
