/* ============================================================
   A2-01 · Buttons & Button Groups
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="buttons-groups"]
   Arquivos: styles/A2-01-buttons-groups.css + scripts/A2-01-buttons-groups.js
   HTML: <section id="buttons-groups"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-01-buttons-groups.css.

   O QUE É E QUANDO USAR
   - Descrição: Hierarquia completa de botões (primário, secundário, fantasma, destrutivo, ícone + texto, desabilitado e carregando) combinada com toolbar segmentada acessível.
   - Objetivo: Padronizar ações de tela com peso visual claro, estado de carregamento com aria-busy e alternância de modos numa toolbar navegável por setas.
   - Casos de utilização:
     - Rodapés de formulários e modais com ação principal, secundária e destrutiva.
     - Barras de ferramentas compactas para alternar visualização (Lista, Grade, Quadro, Linha do tempo).
     - Quando não usar: Usar mais de um botão primário no mesmo bloco de decisão ou esconder ações críticas dentro de links sem semântica de botão.

   TOKENS E ESTILO
   - Tokens locais com fallback: --bg-surface, --bg-surface-2, --bg-ink, --bg-soft, --bg-muted, --bg-line, --bg-accent, --bg-accent-ink, --bg-danger, --bg-danger-soft, --bg-radius
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="buttons-groups"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="buttons-groups"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Padrão / Hover / Focus-visible / Active (translateY(1px)).
   - Desabilitado (:disabled, opacidade 0.45, cursor not-allowed).
   - Carregando (.is-loading, aria-busy="true", spinner visível, texto Salvando...).
   - Segmento ativo na toolbar (aria-pressed="true", tabindex="0"; inativos aria-pressed="false", tabindex="-1").

   COMPORTAMENTO E EVENTOS
   - click em [data-bg-action] anuncia a ação no [data-bg-cue].
   - click em [data-bg-loading] alterna .is-loading, aria-busy e rótulo.
   - click ou keydown (ArrowRight, ArrowLeft, Home, End) em [data-bg-seg] move foco e atualiza aria-pressed + tabindex.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Transições de cor/borda de 160ms, transform de 140ms no clique e rotação contínua de 650ms no .bg-btn__spinner sem alterar largura/altura do botão.
   - Movimento reduzido: CSS remove transition e substitui a animação giratória do spinner por borda pontilhada estática.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: Botões nativos <button type="button">, aria-busy dinâmico no carregamento, role="toolbar" com roving tabindex e anúncios em role="status" aria-live="polite".
   - Responsividade (mobile <= 720px): .bg-row e .bg-toolbar usam flex-wrap: wrap e max-width: 100%, mantendo altura mínima de 36–40px e 0px de overflow horizontal.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Cliques repetidos no botão de carregamento alternam o estado limpo sem timers órfãos; teclas fora das setas não interferem na rolagem da página.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="buttons-groups"]');
  if (!root) return;

  var cue = root.querySelector("[data-bg-cue]");
  var loadBtn = root.querySelector("[data-bg-loading]");
  var toolbar = root.querySelector("[data-bg-toolbar]");
  var pill = root.querySelector("[data-bg-pill]");
  var segs = toolbar ? Array.prototype.slice.call(toolbar.querySelectorAll("[data-bg-seg]")) : [];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var loadTimers = [];

  function announce(msg) {
    if (cue) cue.textContent = msg;
  }

  root.querySelectorAll("[data-bg-action]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var act = btn.getAttribute("data-bg-action") || "Ação";
      if (btn.classList.contains("bg-btn--icon")) {
        var starred = btn.classList.toggle("is-starred");
        btn.setAttribute("aria-pressed", starred ? "true" : "false");
        announce(starred ? "Item marcado como favorito." : "Item removido dos favoritos.");
        return;
      }
      announce("Ação acionada: " + act + ".");
    });
  });

  if (loadBtn) {
    var label = loadBtn.querySelector("[data-bg-loading-label]");
    function clearTimers() {
      loadTimers.forEach(function (t) { clearTimeout(t); });
      loadTimers = [];
    }
    loadBtn.addEventListener("click", function () {
      if (loadBtn.classList.contains("is-loading")) {
        clearTimers();
        loadBtn.classList.remove("is-loading", "is-done");
        loadBtn.setAttribute("aria-busy", "false");
        if (label) label.textContent = "Salvar alterações";
        announce("Salvamento cancelado.");
        return;
      }
      clearTimers();
      loadBtn.classList.remove("is-done");
      loadBtn.classList.add("is-loading");
      loadBtn.setAttribute("aria-busy", "true");
      if (label) label.textContent = "Salvando...";
      announce("Salvando alterações (aria-busy=true)...");

      var t1 = setTimeout(function () {
        loadBtn.classList.remove("is-loading");
        loadBtn.classList.add("is-done");
        loadBtn.setAttribute("aria-busy", "false");
        if (label) label.textContent = "Salvo!";
        announce("Alterações salvas com confirmação visual.");

        var t2 = setTimeout(function () {
          loadBtn.classList.remove("is-done");
          if (label) label.textContent = "Salvar alterações";
        }, reduceMotion ? 900 : 1800);
        loadTimers.push(t2);
      }, reduceMotion ? 250 : 850);
      loadTimers.push(t1);
    });
  }

  function movePill(btn, instant) {
    if (!pill || !btn) return;
    if (instant) pill.style.transition = "none";
    pill.style.width = btn.offsetWidth + "px";
    pill.style.height = btn.offsetHeight + "px";
    pill.style.transform = "translate3d(" + btn.offsetLeft + "px, " + btn.offsetTop + "px, 0)";
    if (instant) {
      pill.getBoundingClientRect();
      pill.style.transition = "";
    }
  }

  if (toolbar && segs.length) {
    function activateSeg(btn, silent) {
      segs.forEach(function (item) {
        var on = item === btn;
        item.setAttribute("aria-pressed", on ? "true" : "false");
        item.tabIndex = on ? 0 : -1;
      });
      movePill(btn, false);
      if (!silent) announce("Visão ativa na barra: " + btn.textContent.trim() + ".");
    }

    segs.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        activateSeg(btn, false);
      });
      btn.addEventListener("keydown", function (ev) {
        var next = -1;
        if (ev.key === "ArrowRight") next = (idx + 1) % segs.length;
        else if (ev.key === "ArrowLeft") next = (idx - 1 + segs.length) % segs.length;
        else if (ev.key === "Home") next = 0;
        else if (ev.key === "End") next = segs.length - 1;
        if (next >= 0) {
          ev.preventDefault();
          segs[next].focus();
          activateSeg(segs[next], false);
        }
      });
    });

    function syncInitialPill() {
      var active = toolbar.querySelector('[data-bg-seg][aria-pressed="true"]') || segs[0];
      movePill(active, true);
    }

    requestAnimationFrame(syncInitialPill);
    window.addEventListener("resize", syncInitialPill);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncInitialPill);
    }
  }
})();
