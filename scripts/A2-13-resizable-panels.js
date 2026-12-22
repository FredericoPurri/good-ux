/* ============================================================
   A2-13 · Resizable Panels & Keyboard Shortcuts
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="resizable-panels"]
   Arquivos: styles/A2-13-resizable-panels.css + scripts/A2-13-resizable-panels.js
   HTML: <section id="resizable-panels"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-13-resizable-panels.css.

   O QUE É E QUANDO USAR
   - Descrição: Dois painéis redimensionáveis por divisória arrastável via PointerEvents e teclado (role="separator", limites 22%–78% e duplo clique para 50/50) com guia de atalhos.
   - Objetivo: Permitir que cada operador ajuste a proporção entre lista e detalhe usando mouse, toque ou teclado com o mesmo nível de precisão.
   - Casos de utilização:
     - Interfaces mestre-detalhe, editores lado a lado e painéis de inspeção.
     - Quando não usar: Permitir colapso total de um painel até 0% por arraste acidental ou implementar arraste apenas por mouse sem suporte a teclado.

   TOKENS E ESTILO
   - Tokens locais com fallback: --rp-surface, --rp-surface-2, --rp-ink, --rp-muted, --rp-line, --rp-accent, --rp-left
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="resizable-panels"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="resizable-panels"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Proporção contínua entre 22% e 78% refletida em --rp-left e aria-valuenow.
   - Arraste ativo: .rp-handle.is-dragging destaca a alça em --rp-accent.

   COMPORTAMENTO E EVENTOS
   - pointerdown ativa captura de ponteiro (setPointerCapture) e .is-dragging; pointermove recalcula porcentagem; pointerup/pointercancel encerram.
   - dblclick na divisória reseta para 50%.
   - keydown: ArrowLeft/ArrowRight (±4%, ou ±10% com Shift), Home (22%), End (78%), Enter/0 (50%).

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Redimensionamento direto via variável CSS --rp-left acompanhando 1:1 o ponteiro ou tecla, sem inércia artificial.
   - Movimento reduzido: Já opera sem animações contínuas.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: role="separator", tabindex="0", aria-orientation="vertical", aria-valuemin/aria-valuemax/aria-valuenow sincronizados e anúncio em [data-rp-cue].
   - Responsividade (mobile <= 720px): touch-action: none na alça de 12px evita conflito com scroll horizontal; painéis usam min-width: 0 e padding reduzido abaixo de 720px.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Arrastar fora dos limites do container é clamped entre 22% e 78%; pointercancel limpa .is-dragging para não prender o arraste.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="resizable-panels"]');
  if (!root) return;

  var split = root.querySelector("[data-rp-split]");
  var handle = root.querySelector("[data-rp-handle]");
  var leftOut = root.querySelector("[data-rp-left-out]");
  var rightOut = root.querySelector("[data-rp-right-out]");
  var presets = Array.prototype.slice.call(root.querySelectorAll("[data-rp-preset]"));
  var cue = root.querySelector("[data-rp-cue]");
  var MIN = 22;
  var MAX = 78;
  var pct = 50;

  function setPct(next, smooth) {
    pct = Math.max(MIN, Math.min(MAX, Math.round(next)));
    if (split) {
      split.classList.toggle("is-smooth", !!smooth);
      split.style.setProperty("--rp-left", pct + "%");
    }
    if (handle) handle.setAttribute("aria-valuenow", String(pct));
    if (leftOut) leftOut.textContent = pct + "%";
    if (rightOut) rightOut.textContent = (100 - pct) + "%";
    presets.forEach(function (b) {
      var v = Number(b.getAttribute("data-rp-preset"));
      b.setAttribute("aria-pressed", v === pct ? "true" : "false");
    });
    if (cue) cue.textContent = "Proporção atual: " + pct + "% / " + (100 - pct) + "%.";
  }

  presets.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = Number(btn.getAttribute("data-rp-preset")) || 50;
      setPct(target, true);
    });
  });

  if (handle && split) {
    var dragging = false;

    handle.addEventListener("pointerdown", function (ev) {
      dragging = true;
      handle.classList.add("is-dragging");
      if (handle.setPointerCapture) handle.setPointerCapture(ev.pointerId);
      split.classList.remove("is-smooth");
    });

    handle.addEventListener("pointermove", function (ev) {
      if (!dragging) return;
      var rect = split.getBoundingClientRect();
      if (!rect.width) return;
      var rel = ((ev.clientX - rect.left) / rect.width) * 100;
      setPct(rel, false);
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      handle.classList.remove("is-dragging");
    }

    handle.addEventListener("pointerup", endDrag);
    handle.addEventListener("pointercancel", endDrag);
    handle.addEventListener("dblclick", function () { setPct(50, true); });

    handle.addEventListener("keydown", function (ev) {
      var step = ev.shiftKey ? 10 : 4;
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        setPct(pct - step, true);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        setPct(pct + step, true);
      } else if (ev.key === "Home") {
        ev.preventDefault();
        setPct(MIN, true);
      } else if (ev.key === "End") {
        ev.preventDefault();
        setPct(MAX, true);
      } else if (ev.key === "Enter" || ev.key === "0") {
        ev.preventDefault();
        setPct(50, true);
      }
    });
  }

  setPct(50, false);
})();
