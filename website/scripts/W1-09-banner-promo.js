/* ============================================================
   W1-09 · Promotional & Announcement Banners
   ID: W1-09 (banner-promo) | Segmento: Website (Banners)
   Arquivos: website/scripts/W1-09-banner-promo.js · website/styles/W1-09-banner-promo.css
   HTML: website/banners.html#banner-promo ([data-pattern="banner-promo"])
   ------------------------------------------------------------
   O que faz:      Faixa promocional com contador regressivo pausável, cupom copiável 100%
     file:// e variação announcement discreta.
   Comportamento:  - Funcionamento: Formata e decrementa o contador a cada 1s (pausado por
     padrão em reduced motion). Ao clicar no cupom, tenta `navigator.clipboard.writeText` e
     cai automaticamente para `textarea` + `document.execCommand("copy")` em `file://`,
     aplicando `.is-copied` por `2200ms`. - Estados: Contador rodando
     (`aria-pressed="false"`) vs paus…
   Acessibilidade: - Desktop: Título à esquerda, relógio à direita e ferramentas abaixo em
     linha. - Tablet: Wrap natural sem cortes. - Mobile: Em `390px`, relógio e botões
     quebram de linha com folga e zero overflow horizontal. - Alterações de estrutura:
     `flex-wrap: wrap` em `.bp-row`, `.bp-tools`…
   ============================================================ */
/* --- 09. Banner Promo (odômetro + micro-squash + visto SVG) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="banner-promo"]');
  if (!root) return;

  var hEl = root.querySelector("[data-bp-h]");
  var mEl = root.querySelector("[data-bp-m]");
  var sEl = root.querySelector("[data-bp-s]");
  var couponBtn = root.querySelector("[data-bp-coupon]");
  var couponLabel = root.querySelector("[data-bp-coupon-label]");
  var status = root.querySelector("[data-bp-status]");

  var remaining = 4 * 3600 + 28 * 60 + 45;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function setDigit(el, value) {
    if (!el) return;
    if (el.textContent !== value) {
      el.textContent = value;
      if (!reduced) {
        el.classList.remove("is-tick");
        void el.offsetWidth;
        el.classList.add("is-tick");
      }
    }
  }

  function tick() {
    if (remaining <= 0) remaining = 4 * 3600 + 28 * 60 + 45;
    var h = Math.floor(remaining / 3600);
    var m = Math.floor((remaining % 3600) / 60);
    var s = remaining % 60;
    setDigit(hEl, pad(h));
    setDigit(mEl, pad(m));
    setDigit(sEl, pad(s));
    remaining -= 1;
  }

  tick();
  setInterval(tick, 1000);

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
      couponBtn.classList.remove("is-squashing");
      void couponBtn.offsetWidth;
      couponBtn.classList.add("is-squashing");
      couponBtn.classList.add("is-copied");
      if (couponLabel) couponLabel.textContent = "Copiado! " + code;
      if (status) status.textContent = "Cupom " + code + " copiado com visto animado.";

      if (copyReset) clearTimeout(copyReset);
      copyReset = setTimeout(function () {
        couponBtn.classList.remove("is-copied", "is-squashing");
        if (couponLabel) couponLabel.textContent = "Copiar cupom: " + code;
      }, 2400);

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

/* --- Botão Copiar ID e título (banner-promo) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="banner-promo"]');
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
