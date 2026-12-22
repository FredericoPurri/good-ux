/* ============================================================
   W1-09 · Promotional & Announcement Banners
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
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
