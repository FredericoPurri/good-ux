/* ============================================================
   W1-08 · Video Hero & Animated Hero
   ID: W1-08 (hero-motion) | Segmento: Website (Hero)
   Arquivos: website/scripts/W1-08-hero-motion.js · website/styles/W1-08-hero-motion.css
   HTML: website/hero.html#hero-motion ([data-pattern="hero-motion"])
   ------------------------------------------------------------
   O que faz:      Fundo fluido em canvas offline simulando vídeo ambiente com botão
     Pausar/Reproduzir acessível e entrada coreografada.
   Comportamento:  - Funcionamento: Desenha o frame inicial no canvas 2D; se
     `prefers-reduced-motion` não estiver ativo, inicia `requestAnimationFrame`. Ao pausar,
     chama `cancelAnimationFrame`. Na variação coreografada, aplica `.is-entered` para
     animar os 3 degraus. - Estados: Fundo reproduzindo (`aria-pressed="false"`, texto
     `Pausar fundo`) vs pausado (`a…
   Acessibilidade: - Desktop: Topo em linha e título amplo sobre o canvas. - Tablet: Escala
     fluida sem quebras. - Mobile: `.hm-top` usa `flex-wrap: wrap` mantendo o botão de pausa
     acessível em `390px`. - Alterações de estrutura: Tipografia reduz via `clamp()` sem
     overflow horizontal. - Comportamen…
   ============================================================ */
/* --- 08. Hero Motion (Aurora fluida + partículas em Canvas 60fps) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="hero-motion"]');
  if (!root) return;

  var box = root.querySelector("[data-hm-box]");
  var canvas = root.querySelector("[data-hm-canvas]");
  var toggleBtn = root.querySelector("[data-hm-toggle]");
  var replayBtn = root.querySelector("[data-hm-replay]");
  var status = root.querySelector("[data-hm-status]");

  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var paused = reduced;
  var rafId = null;
  var time = 2.4;

  var particles = [];
  for (var i = 0; i < 28; i++) {
    particles.push({
      x: (i * 37) % 100 / 100,
      y: (i * 53 + 17) % 100 / 100,
      r: 1.1 + (i % 4) * 0.65,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 5) * 0.00005)),
      vy: -(0.00015 + (i % 3) * 0.00006),
      a: 0.25 + (i % 4) * 0.16
    });
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(320, box.clientWidth);
    var h = Math.max(320, box.clientHeight);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawAurora(t) {
    var w = box.clientWidth || 800;
    var h = box.clientHeight || 410;
    var isDark = document.documentElement.classList.contains("is-dark");

    var bg = ctx.createLinearGradient(0, 0, w, h);
    if (isDark) {
      bg.addColorStop(0, "#100e14");
      bg.addColorStop(0.55, "#191520");
      bg.addColorStop(1, "#231715");
    } else {
      bg.addColorStop(0, "#181d26");
      bg.addColorStop(0.52, "#241d26");
      bg.addColorStop(1, "#331e19");
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "screen";

    var ribbons = [
      { y: h * 0.34, amp: 46, freq: 0.0028, speed: 0.65, c1: "rgba(224, 118, 76, 0.52)", c2: "rgba(246, 196, 159, 0.08)" },
      { y: h * 0.52, amp: 58, freq: 0.0021, speed: -0.48, c1: "rgba(44, 132, 114, 0.44)", c2: "rgba(143, 199, 182, 0.05)" },
      { y: h * 0.66, amp: 38, freq: 0.0034, speed: 0.42, c1: "rgba(116, 86, 178, 0.34)", c2: "rgba(224, 138, 116, 0.04)" }
    ];

    ribbons.forEach(function (rb, idx) {
      var grad = ctx.createLinearGradient(0, rb.y - 120, w, rb.y + 130);
      grad.addColorStop(0, rb.c2);
      grad.addColorStop(0.45, rb.c1);
      grad.addColorStop(1, rb.c2);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (var x = 0; x <= w + 24; x += 24) {
        var wave = Math.sin(x * rb.freq + t * rb.speed + idx * 1.4) * rb.amp +
                   Math.cos(x * rb.freq * 0.5 - t * rb.speed * 0.7) * (rb.amp * 0.45);
        ctx.lineTo(x, rb.y + wave);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    });

    // Orbe luminoso suave
    var orbX = w * (0.72 + Math.sin(t * 0.35) * 0.08);
    var orbY = h * (0.28 + Math.cos(t * 0.4) * 0.07);
    var orb = ctx.createRadialGradient(orbX, orbY, 8, orbX, orbY, Math.min(w, h) * 0.48);
    orb.addColorStop(0, "rgba(255, 224, 186, 0.38)");
    orb.addColorStop(0.45, "rgba(224, 122, 82, 0.16)");
    orb.addColorStop(1, "rgba(224, 122, 82, 0)");
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, w, h);

    // Partículas de luz
    particles.forEach(function (p) {
      if (!paused) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
      }
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 236, 212, " + p.a + ")";
      ctx.fill();
    });
  }

  function loop() {
    if (paused) return;
    time += 0.016;
    drawAurora(time);
    rafId = requestAnimationFrame(loop);
  }

  function syncToggleUI() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    toggleBtn.textContent = paused ? "▶ Reproduzir" : "❚❚ Pausar";
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      paused = !paused;
      syncToggleUI();
      if (paused) {
        if (rafId) cancelAnimationFrame(rafId);
        if (status) status.textContent = "Aurora pausada em frame estático.";
      } else {
        loop();
        if (status) status.textContent = "Aurora retomada em 60fps.";
      }
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", function () {
      box.classList.remove("is-entered");
      void box.offsetWidth;
      box.classList.add("is-entered");
      if (status) status.textContent = "Coreografia de entrada do Hero Motion reproduzida.";
    });
  }

  Array.prototype.slice.call(root.querySelectorAll("a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA do Hero Motion acionado: " + (a.textContent || "").trim() + ".";
    });
  });

  window.addEventListener("resize", function () {
    resize();
    drawAurora(time);
  });

  resize();
  syncToggleUI();
  drawAurora(time);
  if (!paused) loop();
})();

/* --- Botão Copiar ID e título (hero-motion) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="hero-motion"]');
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
