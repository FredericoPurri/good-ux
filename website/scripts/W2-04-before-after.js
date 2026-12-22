/* ============================================================
   W2-04 · Before and After Gallery
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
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
