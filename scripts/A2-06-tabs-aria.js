/* ============================================================
   A2-06 · Tabs ARIA
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="tabs-aria"]
   Arquivos: styles/A2-06-tabs-aria.css + scripts/A2-06-tabs-aria.js
   HTML: <section id="tabs-aria"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-06-tabs-aria.css.

   O QUE É E QUANDO USAR
   - Descrição: Abas horizontais e verticais com semântica ARIA completa (tablist/tab/tabpanel), roving tabindex e navegação por setas, Home e End.
   - Objetivo: Organizar visões paralelas da mesma entidade respeitando rigorosamente o padrão WAI-ARIA Tabs.
   - Casos de utilização:
     - Detalhes de registro divididos em Visão geral, Especificações e Histórico.
     - Painéis de configuração com navegação lateral vertical.
     - Quando não usar: Usar abas quando o usuário precisa comparar dois painéis lado a lado simultaneamente.

   TOKENS E ESTILO
   - Tokens locais com fallback: --ta-surface, --ta-surface-2, --ta-ink, --ta-muted, --ta-line, --ta-accent
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="tabs-aria"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="tabs-aria"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Aba ativa: aria-selected="true", tabindex="0", painel correspondente sem hidden.
   - Abas inativas: aria-selected="false", tabindex="-1", painéis com hidden.
   - Orientação vertical: .ta-shell.is-vertical + aria-orientation="vertical".

   COMPORTAMENTO E EVENTOS
   - click em [role="tab"] ativa a aba e exibe seu painel.
   - keydown com ArrowRight/ArrowLeft (ou ArrowDown/ArrowUp em vertical), Home e End ativa a aba alvo com wrap-around e move o foco.
   - click em [data-ta-orient] alterna horizontal/vertical.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Transição leve de 140ms apenas em cor, fundo e borda das abas, sem salto de layout.
   - Movimento reduzido: CSS remove transition em [role="tab"].

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: Implementa integralmente o padrão WAI-ARIA Tabs: aria-controls, aria-labelledby, aria-selected, aria-orientation, roving tabindex e hidden nos painéis inativos.
   - Responsividade (mobile <= 720px): Abaixo de 720px, o modo .is-vertical colapsa para layout em pilha horizontal para evitar estreitamento excessivo do painel.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Pressionar ArrowRight na última aba volta para a primeira; ArrowLeft na primeira vai para a última.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="tabs-aria"]');
  if (!root) return;

  var shell = root.querySelector("[data-ta-shell]");
  var tablist = root.querySelector('[role="tablist"]');
  var indicator = root.querySelector("[data-ta-indicator]");
  var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
  var modeBtns = Array.prototype.slice.call(root.querySelectorAll("[data-ta-orient]"));
  var cue = root.querySelector("[data-ta-cue]");

  function moveIndicator(tab, instant) {
    if (!indicator || !tab) return;
    if (instant) indicator.style.transition = "none";
    indicator.style.width = tab.offsetWidth + "px";
    indicator.style.height = tab.offsetHeight + "px";
    indicator.style.transform = "translate3d(" + tab.offsetLeft + "px, " + tab.offsetTop + "px, 0)";
    if (instant) {
      indicator.getBoundingClientRect();
      indicator.style.transition = "";
    }
  }

  function selectTab(tab, moveFocus) {
    var targetId = tab.getAttribute("aria-controls");
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p) {
      var show = p.id === targetId;
      p.hidden = !show;
      p.classList.remove("is-entering");
      if (show) {
        void p.offsetWidth;
        p.classList.add("is-entering");
      }
    });
    moveIndicator(tab, false);
    if (moveFocus) tab.focus();
    if (cue) cue.textContent = "Aba ativa: " + tab.textContent.trim() + ".";
  }

  tabs.forEach(function (tab, idx) {
    tab.addEventListener("click", function () {
      selectTab(tab, false);
    });
    tab.addEventListener("keydown", function (ev) {
      var vertical = tablist && tablist.getAttribute("aria-orientation") === "vertical";
      var nextKey = vertical ? "ArrowDown" : "ArrowRight";
      var prevKey = vertical ? "ArrowUp" : "ArrowLeft";
      var next = -1;
      if (ev.key === nextKey || ev.key === "ArrowRight") next = (idx + 1) % tabs.length;
      else if (ev.key === prevKey || ev.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
      else if (ev.key === "Home") next = 0;
      else if (ev.key === "End") next = tabs.length - 1;
      if (next >= 0) {
        ev.preventDefault();
        selectTab(tabs[next], true);
      }
    });
  });

  function syncIndicator() {
    var active = root.querySelector('[role="tab"][aria-selected="true"]') || tabs[0];
    moveIndicator(active, true);
  }

  modeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var orient = btn.getAttribute("data-ta-orient") || "horizontal";
      if (tablist) tablist.setAttribute("aria-orientation", orient);
      if (shell) shell.classList.toggle("is-vertical", orient === "vertical");
      modeBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      requestAnimationFrame(syncIndicator);
      if (cue) cue.textContent = "Orientação das abas alterada para " + orient + ".";
    });
  });

  requestAnimationFrame(syncIndicator);
  window.addEventListener("resize", syncIndicator);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncIndicator);
  }
})();
