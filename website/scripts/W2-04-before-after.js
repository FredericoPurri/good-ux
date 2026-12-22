/* ============================================================
   W2-04 · Before and After Gallery
   ID: W2-04 (before-after) | Segmento: Website (Carousels e Galerias)
   Arquivos: website/scripts/W2-04-before-after.js · website/styles/W2-04-before-after.css
   HTML: website/galerias.html#before-after ([data-pattern="before-after"])
   ------------------------------------------------------------
   O que faz:      Comparador visual interativo com recorte por clip-path e alça arrastável
     por ponteiro e teclado (role=slider).
   Comportamento:  - Funcionamento: Qualquer movimento de ponteiro no palco ou tecla na alça
     recalcula a porcentagem `0..100`, escreve `--ba-pos` em `[data-ba-stage]`, atualiza
     `aria-valuenow`/`aria-valuetext`, sincroniza atalhos e anuncia em `[data-ba-status]`. -
     Estados: Posição contínua `--ba-pos` (`0%` a `100%`); botão preset correspondente
     recebe `.is…
   Acessibilidade: - Contrato ARIA e teclado: `role="slider"`, `aria-label`,
     `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`, foco visível de
     2px na alça e região viva `[data-ba-status]`.
   ============================================================ */
/* --- 04. Before and After Gallery --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="before-after"]');
  if (!root) return;

  var stage = root.querySelector("[data-ba-stage]");
  var handle = root.querySelector("[data-ba-handle]");
  var readout = root.querySelector("[data-ba-readout]");
  var statusEl = root.querySelector("[data-ba-status]");
  var presets = Array.prototype.slice.call(root.querySelectorAll("[data-ba-preset]"));
  if (!stage || !handle) return;

  var value = 50;

  function setPosition(pct, animate) {
    stage.classList.toggle("is-animated", Boolean(animate));
    value = Math.max(0, Math.min(100, Math.round(pct)));
    stage.style.setProperty("--ba-pos", value + "%");
    handle.setAttribute("aria-valuenow", String(value));
    handle.setAttribute("aria-valuetext", value + "% Depois visível");
    if (readout) readout.textContent = "Divisor em " + value + "%";
    if (statusEl) statusEl.textContent = "Divisor em " + value + "% · " + value + "% Depois, " + (100 - value) + "% Antes.";
    presets.forEach(function (btn) {
      btn.classList.toggle("is-active", parseInt(btn.getAttribute("data-ba-preset"), 10) === value);
    });
  }

  function updateFromClientX(clientX) {
    var rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    var pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(pct, false);
  }

  var dragging = false;
  stage.addEventListener("pointerdown", function (e) {
    dragging = true;
    stage.classList.add("is-dragging");
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    }
    updateFromClientX(e.clientX);
    handle.focus();
  });
  stage.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });
  function stopDrag() {
    dragging = false;
    stage.classList.remove("is-dragging");
  }
  stage.addEventListener("pointerup", stopDrag);
  stage.addEventListener("pointercancel", stopDrag);

  handle.addEventListener("keydown", function (e) {
    var step = e.shiftKey ? 1 : 5;
    if (e.key === "ArrowLeft") { e.preventDefault(); setPosition(value - step, false); }
    if (e.key === "ArrowRight") { e.preventDefault(); setPosition(value + step, false); }
    if (e.key === "Home") { e.preventDefault(); setPosition(0, true); }
    if (e.key === "End") { e.preventDefault(); setPosition(100, true); }
  });

  presets.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = parseInt(btn.getAttribute("data-ba-preset"), 10);
      if (!isNaN(target)) setPosition(target, true);
    });
  });

  setPosition(50, false);
})();

/* --- Botão Copiar ID e título (before-after) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="before-after"]');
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
