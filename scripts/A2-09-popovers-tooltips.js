/* ============================================================
   A2-09 · Popovers, Tooltips & Contextual Dialog
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="popovers-tooltips"]
   Arquivos: styles/A2-09-popovers-tooltips.css + scripts/A2-09-popovers-tooltips.js
   HTML: <section id="popovers-tooltips"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-09-popovers-tooltips.css.

   O QUE É E QUANDO USAR
   - Descrição: Tooltip acessível por hover e foco (Escape fecha), popover clicável com ações e dialog de confirmação leve role="alertdialog" com foco preso e devolvido.
   - Objetivo: Separar corretamente informação passiva (tooltip), ação ancorada (popover) e confirmação bloqueante (alertdialog).
   - Casos de utilização:
     - Dicas de atalhos em botões de ícone, ajustes rápidos em linhas de tabela e confirmação de exclusão.
     - Quando não usar: Colocar botões clicáveis dentro de um tooltip ou abrir um alertdialog sem prender e devolver o foco.

   TOKENS E ESTILO
   - Tokens locais com fallback: --pt-surface, --pt-surface-2, --pt-ink, --pt-muted, --pt-line, --pt-accent, --pt-tip-bg, --pt-tip-ink
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="popovers-tooltips"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="popovers-tooltips"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Tooltip visível em hover/focus e oculto em blur/mouseleave/Escape.
   - Popover alterna hidden e aria-expanded="true|false"; fecha em clique fora ou Escape.
   - Alertdialog alterna hidden, prende foco (Tab/Shift+Tab) entre Cancelar e Confirmar e devolve foco a [data-pt-dlg-btn].

   COMPORTAMENTO E EVENTOS
   - mouseenter/mouseleave/focus/blur/Escape no tooltip.
   - click no gatilho, nos botões internos, fora do popover ou Escape para o popover.
   - click no gatilho, Cancelar, Confirmar, backdrop ou Escape/Tab no alertdialog.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Aparição imediata para evitar atraso em leitura de dica ou confirmação crítica.
   - Movimento reduzido: Sem animações dependentes de movimento.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: role="tooltip" ligado por aria-describedby, aria-expanded/aria-controls no popover e role="alertdialog" aria-modal="true" aria-labelledby aria-describedby com focus trap.
   - Responsividade (mobile <= 720px): Tooltip usa max-width: min(260px, 80vw), popover width: min(270px, 84vw) e dialog width: min(400px, 100%) sem overflow.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Pressionar Escape fecha qualquer camada aberta sem deixar aria-expanded="true" órfão; clique no backdrop cancela o alertdialog.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="popovers-tooltips"]');
  if (!root) return;

  var cue = root.querySelector("[data-pt-cue]");
  var tipBtn = root.querySelector("[data-pt-tip-btn]");
  var tipEl = root.querySelector("[data-pt-tip]");
  var popBtn = root.querySelector("[data-pt-pop-btn]");
  var popEl = root.querySelector("[data-pt-pop]");
  var popClose = root.querySelector("[data-pt-pop-close]");
  var popApply = root.querySelector("[data-pt-pop-apply]");
  var dlgBtn = root.querySelector("[data-pt-dlg-btn]");
  var dlgBackdrop = root.querySelector("[data-pt-dlg-backdrop]");
  var dlgCancel = root.querySelector("[data-pt-dlg-cancel]");
  var dlgConfirm = root.querySelector("[data-pt-dlg-confirm]");

  function setTip(show) {
    if (tipEl) tipEl.hidden = !show;
  }

  if (tipBtn) {
    tipBtn.addEventListener("mouseenter", function () { setTip(true); });
    tipBtn.addEventListener("mouseleave", function () { setTip(false); });
    tipBtn.addEventListener("focus", function () { setTip(true); });
    tipBtn.addEventListener("blur", function () { setTip(false); });
  }

  function setPop(show) {
    if (!popEl || !popBtn) return;
    popEl.hidden = !show;
    popBtn.setAttribute("aria-expanded", show ? "true" : "false");
    if (cue) cue.textContent = show ? "Popover aberto. Pressione Escape ou clique fora para fechar." : "Popover fechado.";
  }

  if (popBtn) {
    popBtn.addEventListener("click", function () {
      setPop(popEl ? popEl.hidden : false);
    });
  }
  if (popClose) popClose.addEventListener("click", function () { setPop(false); if (popBtn) popBtn.focus(); });
  if (popApply) {
    popApply.addEventListener("click", function () {
      setPop(false);
      if (popBtn) popBtn.focus();
      if (cue) cue.textContent = "Configuração rápida aplicada via Popover.";
    });
  }

  function openDlg() {
    if (!dlgBackdrop) return;
    dlgBackdrop.hidden = false;
    if (dlgCancel) dlgCancel.focus();
    if (cue) cue.textContent = "Alertdialog aberto. Confirme ou cancele para devolver o foco.";
  }

  function closeDlg(msg) {
    if (!dlgBackdrop || dlgBackdrop.hidden) return;
    dlgBackdrop.hidden = true;
    if (dlgBtn) dlgBtn.focus();
    if (cue && msg) cue.textContent = msg;
  }

  if (dlgBtn) dlgBtn.addEventListener("click", openDlg);
  if (dlgCancel) dlgCancel.addEventListener("click", function () { closeDlg("Remoção cancelada; foco restaurado."); });
  if (dlgConfirm) dlgConfirm.addEventListener("click", function () { closeDlg("Rascunho removido com confirmação; foco restaurado."); });
  if (dlgBackdrop) {
    dlgBackdrop.addEventListener("click", function (ev) {
      if (ev.target === dlgBackdrop) closeDlg("Alertdialog fechado.");
    });
  }

  document.addEventListener("click", function (ev) {
    if (popEl && !popEl.hidden && popBtn && !popEl.contains(ev.target) && !popBtn.contains(ev.target)) {
      setPop(false);
    }
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape") return;
    if (tipEl && !tipEl.hidden) setTip(false);
    if (popEl && !popEl.hidden) {
      setPop(false);
      if (popBtn) popBtn.focus();
    }
    if (dlgBackdrop && !dlgBackdrop.hidden) closeDlg("Alertdialog fechado por Escape.");
  });
})();
