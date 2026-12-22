/* ============================================================
   W2-07 · Team, Statistics, Logo Wall & Client Showcases
   ID: W2-07 (team-stats-logos) | Segmento: Website (Apresentação de Conteúdo)
   Arquivos: website/scripts/W2-07-team-stats-logos.js · website/styles/W2-07-team-stats-logos.css
   HTML: website/conteudo.html#team-stats-logos ([data-pattern="team-stats-logos"])
   ------------------------------------------------------------
   O que faz:      Grade de equipe com avatares SVG, faixa de métricas, parede de logos
     (estática e marquee pausável) e vitrine de clientes.
   Comportamento:  - Funcionamento: A IIFE alterna entre parede estática e marquee contínuo;
     no modo marquee exibe o botão de pausa que alterna `.is-paused` em
     `[data-ts-marquee-track]` e atualiza `[data-ts-status]`. - Estados: Modo estático vs
     marquee (`hidden` nos contêineres); marquee em movimento vs pausado (`.is-paused` e
     `aria-pressed="true"`). - Eve…
   Acessibilidade: - Contrato ARIA e teclado: `<dl>` para estatísticas, segunda metade dos
     itens do marquee marcada com `aria-hidden="true"` para evitar leitura duplicada, botão
     de pausa explícito (WCAG 2.2.2) e `[data-ts-status]`.
   ============================================================ */
/* --- 07. Team, Stats & Logo Wall (Count-up + Marquee) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="team-stats-logos"]');
  if (!root) return;

  var modeBtns = Array.prototype.slice.call(root.querySelectorAll("[data-ts-logo-mode]"));
  var staticBox = root.querySelector("[data-ts-logo-static]");
  var marqueeBox = root.querySelector("[data-ts-logo-marquee]");
  var track = root.querySelector("[data-ts-marquee-track]");
  var pauseBtn = root.querySelector("[data-ts-marquee-pause]");
  var replayBtn = root.querySelector("[data-ts-replay]");
  var counters = Array.prototype.slice.call(root.querySelectorAll("[data-ts-count]"));
  var teamTab = root.querySelector('[data-variant-target="ts-team"]');
  var statusEl = root.querySelector("[data-ts-status]");

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var paused = reducedMotion;
  var animIds = [];

  function runCountUp() {
    animIds.forEach(function (id) { window.cancelAnimationFrame(id); });
    animIds = [];

    counters.forEach(function (el) {
      var target = parseInt(el.getAttribute("data-ts-count"), 10);
      var suffix = el.getAttribute("data-ts-suffix") || "";
      if (isNaN(target)) return;

      if (reducedMotion || target === 0) {
        el.textContent = target + suffix;
        return;
      }

      var duration = 900;
      var start = performance.now();
      el.textContent = "0" + suffix;

      function tick(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        var current = Math.round(eased * target);
        el.textContent = current + suffix;
        if (progress < 1) {
          animIds.push(window.requestAnimationFrame(tick));
        }
      }

      animIds.push(window.requestAnimationFrame(tick));
    });

    if (statusEl) {
      statusEl.textContent = "Estatísticas atualizadas: 48+ contratos, 0 ms de build, 100% offline.";
    }
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", runCountUp);
  }
  if (teamTab) {
    teamTab.addEventListener("click", function () {
      window.setTimeout(runCountUp, 40);
    });
  }

  function syncPause() {
    if (!track) return;
    track.classList.toggle("is-paused", paused);
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      pauseBtn.textContent = paused ? "Retomar marquee" : "Pausar marquee";
    }
  }

  if (staticBox && marqueeBox && track) {
    modeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-ts-logo-mode");
        modeBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        var isMarquee = mode === "marquee";
        staticBox.hidden = isMarquee;
        marqueeBox.hidden = !isMarquee;
        if (pauseBtn) pauseBtn.hidden = !isMarquee;
        syncPause();
        if (statusEl) {
          statusEl.textContent = isMarquee
            ? ("Parede de logos em modo marquee" + (paused ? " (pausado)." : " contínuo."))
            : "Parede de logos em modo estático.";
        }
      });
    });

    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        paused = !paused;
        syncPause();
        if (statusEl) {
          statusEl.textContent = paused ? "Marquee de logos pausado." : "Marquee de logos em movimento.";
        }
      });
    }

    syncPause();
  }
})();

/* --- Botão Copiar ID e título (team-stats-logos) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="team-stats-logos"]');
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
