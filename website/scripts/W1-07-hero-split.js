/* ============================================================
   W1-07 · Split Hero & Product Showcase Hero
   ID: W1-07 (hero-split) | Segmento: Website (Hero)
   Arquivos: website/scripts/W1-07-hero-split.js · website/styles/W1-07-hero-split.css
   HTML: website/hero.html#hero-split ([data-pattern="hero-split"])
   ------------------------------------------------------------
   O que faz:      Hero dividido entre proposta de valor e vitrine interativa de produto com
     troca de vistas e variação invertida.
   Comportamento:  - Funcionamento: A IIFE liga os botões `[data-hs-view]` ao objeto
     `views`, alterna `aria-pressed` e escreve `textContent` nos slots do mockup. - Estados:
     Vista ativa (`aria-pressed="true"`) vs inativas (`false`); layout padrão vs invertido
     (`.hs-grid--reversed`). - Eventos: `click` em `[data-hs-view]` e nos CTAs `.hs-grid a`.
     - Interaçõe…
   Acessibilidade: - Desktop: Duas colunas lado a lado (`copy` + `media`, ou invertido). -
     Tablet: Mantém duas colunas até `720px`. - Mobile: Em `<= 720px`,
     `grid-template-columns: 1fr` e `order: 0` em `.hs-grid--reversed .hs-media` para manter
     copy primeiro. - Alterações de estrutura: Empilhament…
   ============================================================ */
/* --- 07. Hero Split (tilt 3D + paralaxe + crossfade suave) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="hero-split"]');
  if (!root) return;

  var btns = Array.prototype.slice.call(root.querySelectorAll("[data-hs-view]"));
  var panels = Array.prototype.slice.call(root.querySelectorAll("[data-hs-panel]"));
  var urlEl = root.querySelector("[data-hs-url]");
  var tiltZone = root.querySelector("[data-hs-tilt-zone]");
  var card = root.querySelector("[data-hs-card]");
  var status = root.querySelector("[data-hs-status]");

  var urls = {
    estudio: "atelier.local/estudio",
    pedidos: "atelier.local/pedidos",
    fluxo: "atelier.local/fluxo"
  };

  function setView(name) {
    btns.forEach(function (b) {
      var active = b.getAttribute("data-hs-view") === name;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    panels.forEach(function (p) {
      p.classList.toggle("is-active", p.getAttribute("data-hs-panel") === name);
    });
    if (urlEl) urlEl.textContent = urls[name] || "atelier.local";
    if (status) status.textContent = "Vista ativa: " + name.charAt(0).toUpperCase() + name.slice(1) + " — transição crossfade + slide concluída.";
  }

  btns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setView(btn.getAttribute("data-hs-view") || "estudio");
    });
  });

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (tiltZone && card && !reduced) {
    tiltZone.addEventListener("pointermove", function (event) {
      var rect = tiltZone.getBoundingClientRect();
      var nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      var ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      var rotY = (nx * 14).toFixed(2);
      var rotX = (-ny * 12).toFixed(2);
      card.style.transform = "rotateX(" + rotX + "deg) rotateY(" + rotY + "deg)";
      root.style.setProperty("--gx", ((nx + 0.5) * 100).toFixed(1) + "%");
      root.style.setProperty("--gy", ((ny + 0.5) * 100).toFixed(1) + "%");
      root.style.setProperty("--px", (nx * 14).toFixed(1) + "px");
      root.style.setProperty("--py", (ny * 10).toFixed(1) + "px");
    });

    tiltZone.addEventListener("pointerleave", function () {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
      root.style.setProperty("--gx", "50%");
      root.style.setProperty("--gy", "30%");
      root.style.setProperty("--px", "0px");
      root.style.setProperty("--py", "0px");
    });
  }

  Array.prototype.slice.call(root.querySelectorAll("a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA do Hero Split acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();

/* --- Botão Copiar ID e título (hero-split) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="hero-split"]');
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
