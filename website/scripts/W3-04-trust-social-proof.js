/* ============================================================
   W3-04 · Trust & Social Proof
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   ID: W3-04 (trust-social-proof) | Segmento: Website (Conversão e Comunicação)
   Arquivos: website/scripts/W3-04-trust-social-proof.js · website/styles/W3-04-trust-social-proof.css
   HTML: website/conversao.html#trust-social-proof ([data-pattern="trust-social-proof"])
   ------------------------------------------------------------
   O que faz:      Indicadores de confiança (garantia, segurança, nota média com estrelas
     SVG acessíveis, métricas) e prova social com avatares SVG, depoimento e atividade
     recente.
   Comportamento:  - Sem auto-ticker nem pop-ups intrusivos: o usuário aciona
     `[data-tr-next]` para ciclar os registros recentes em `[data-tr-activity]`.
   Acessibilidade: - `.tr-strip` usa 4 colunas em desktop, 2 colunas em `<= 900px` e 1
     coluna em `<= 560px`, com 0px de overflow horizontal.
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

  initLocalVariantTabs(document.querySelector('[data-pattern="trust-social-proof"]'));
  initTrust();
})();
