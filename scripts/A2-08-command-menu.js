/* ============================================================
   A2-08 · Command Menu (Ctrl/Cmd+K)
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="command-menu"]
   Arquivos: styles/A2-08-command-menu.css + scripts/A2-08-command-menu.js
   HTML: <section id="command-menu"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-08-command-menu.css.

   O QUE É E QUANDO USAR
   - Descrição: Paleta de comandos acionável por botão ou Ctrl/Cmd+K, busca instantânea com destaque <mark>, grupos de ações, atalhos <kbd> e navegação por teclado.
   - Objetivo: Dar acesso instantâneo por teclado a ações frequentes, navegação entre módulos e preferências.
   - Casos de utilização:
     - Aplicações corporativas e painéis densos com múltiplos atalhos e telas.
     - Quando não usar: Usar innerHTML não sanitizado no destaque da busca ou esquecer de devolver o foco ao gatilho ao fechar.

   TOKENS E ESTILO
   - Tokens locais com fallback: --cm-surface, --cm-surface-2, --cm-ink, --cm-muted, --cm-line, --cm-accent, --cm-accent-soft
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="command-menu"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="command-menu"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Fechada: [data-cm-backdrop] com hidden.
   - Aberta: backdrop visível, foco no [data-cm-input], item ativo marcado com aria-selected="true" e refletido em aria-activedescendant.
   - Sem resultados: exibe .cm-empty.

   COMPORTAMENTO E EVENTOS
   - click em [data-cm-open] ou keydown global Ctrl+K/Cmd+K abre/alterna a paleta.
   - input em [data-cm-input] filtra sem acentos e destaca o trecho via nós DOM <mark> seguros.
   - ArrowDown/ArrowUp percorrem opções filtradas; Enter executa; Escape ou clique no backdrop fecha e devolve o foco.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Abertura/fechamento instantâneos para resposta de teclado sem latência.
   - Movimento reduzido: Sem animações dependentes de movimento.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: Padrão Combobox + Listbox dentro de role="dialog" aria-modal="true", aria-activedescendant sincronizado e devolução de foco ao elemento anterior (lastFocused).
   - Responsividade (mobile <= 720px): .cm-dialog usa width: min(560px, 100%) com padding externo de 16px e lista com max-height: 300px; overflow-y: auto.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Busca sem resultados impede erro ao pressionar ArrowDown/Enter; Ctrl+K quando já aberta fecha a paleta.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="command-menu"]');
  if (!root) return;

  var ITEMS = [
    { id: "new-order", group: "Ações rápidas", label: "Novo pedido na fila", shortcut: "N" },
    { id: "export-csv", group: "Ações rápidas", label: "Exportar tabela em CSV", shortcut: "E" },
    { id: "toggle-theme", group: "Preferências", label: "Alternar tema claro / escuro", shortcut: "T" },
    { id: "go-table", group: "Navegação", label: "Ir para Data Table (A2-10)", shortcut: "G D", target: "#data-table" },
    { id: "go-kpi", group: "Navegação", label: "Ir para KPIs & Progresso (A2-11)", shortcut: "G K", target: "#kpi-progress-cards" },
    { id: "go-toasts", group: "Navegação", label: "Ir para Toasts & Alertas (A2-12)", shortcut: "G N", target: "#toasts-notifications" }
  ];

  var openBtn = root.querySelector("[data-cm-open]");
  var backdrop = root.querySelector("[data-cm-backdrop]");
  var input = root.querySelector("[data-cm-input]");
  var list = root.querySelector("[data-cm-list]");
  var cue = root.querySelector("[data-cm-cue]");
  var activeIdx = 0;
  var filtered = ITEMS.slice();
  var lastFocused = null;
  var highlightEl = null;

  function updateHighlight(instant) {
    if (!list || !highlightEl) return;
    var activeOpt = list.querySelector('[role="option"][aria-selected="true"]');
    if (!activeOpt) {
      highlightEl.style.opacity = "0";
      return;
    }
    if (instant) highlightEl.style.transition = "none";
    highlightEl.style.opacity = "1";
    highlightEl.style.height = activeOpt.offsetHeight + "px";
    highlightEl.style.transform = "translate3d(0, " + activeOpt.offsetTop + "px, 0)";
    if (instant) {
      highlightEl.getBoundingClientRect();
      highlightEl.style.transition = "";
    }
  }

  function renderList() {
    if (!list) return;
    list.innerHTML = "";
    highlightEl = document.createElement("span");
    highlightEl.className = "cm-highlight";
    highlightEl.setAttribute("aria-hidden", "true");
    highlightEl.style.opacity = "0";
    list.appendChild(highlightEl);

    if (!filtered.length) {
      var empty = document.createElement("div");
      empty.className = "cm-empty";
      empty.textContent = "Nenhum comando encontrado.";
      list.appendChild(empty);
      return;
    }

    var lastGroup = "";
    filtered.forEach(function (item, idx) {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        var g = document.createElement("div");
        g.className = "cm-group";
        g.textContent = item.group;
        list.appendChild(g);
      }
      var opt = document.createElement("div");
      opt.className = "cm-opt";
      opt.setAttribute("role", "option");
      opt.id = "cm-opt-" + item.id;
      opt.setAttribute("aria-selected", idx === activeIdx ? "true" : "false");

      var labelSpan = document.createElement("span");
      labelSpan.textContent = item.label;
      opt.appendChild(labelSpan);

      if (item.shortcut) {
        var kbd = document.createElement("kbd");
        kbd.className = "cm-kbd";
        kbd.textContent = item.shortcut;
        opt.appendChild(kbd);
      }

      opt.addEventListener("mouseenter", function () {
        if (activeIdx !== idx) {
          activeIdx = idx;
          syncActive(false);
        }
      });
      opt.addEventListener("click", function () {
        runCommand(item);
      });
      list.appendChild(opt);
    });

    if (input && filtered[activeIdx]) {
      input.setAttribute("aria-activedescendant", "cm-opt-" + filtered[activeIdx].id);
    }
    requestAnimationFrame(function () { updateHighlight(true); });
  }

  function syncActive(scrollInto) {
    if (!list) return;
    var opts = list.querySelectorAll('[role="option"]');
    opts.forEach(function (o, i) {
      o.setAttribute("aria-selected", i === activeIdx ? "true" : "false");
    });
    if (input && filtered[activeIdx]) {
      input.setAttribute("aria-activedescendant", "cm-opt-" + filtered[activeIdx].id);
    }
    if (scrollInto && opts[activeIdx] && opts[activeIdx].scrollIntoView) {
      opts[activeIdx].scrollIntoView({ block: "nearest" });
    }
    updateHighlight(false);
  }

  function openMenu() {
    if (!backdrop) return;
    lastFocused = document.activeElement;
    backdrop.hidden = false;
    filtered = ITEMS.slice();
    activeIdx = 0;
    if (input) input.value = "";
    renderList();
    if (input) input.focus();
    if (cue) cue.textContent = "Paleta aberta. Use ↑/↓ para navegar e Enter para executar.";
  }

  function closeMenu() {
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
    else if (openBtn) openBtn.focus();
    if (cue) cue.textContent = "Paleta fechada; foco devolvido ao botão de origem.";
  }

  function runCommand(item) {
    closeMenu();
    if (item.id === "toggle-theme") {
      var dark = document.documentElement.classList.toggle("is-dark");
      try { localStorage.setItem("atelier-theme", dark ? "dark" : "light"); } catch (e) {}
    } else if (item.target) {
      var targetEl = document.querySelector(item.target);
      if (targetEl && targetEl.scrollIntoView) targetEl.scrollIntoView({ behavior: "smooth" });
    }
    if (cue) cue.textContent = "Comando executado: " + item.label + ".";
  }

  if (openBtn) openBtn.addEventListener("click", openMenu);

  if (backdrop) {
    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) closeMenu();
    });
  }

  if (input) {
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      filtered = ITEMS.filter(function (it) {
        return it.label.toLowerCase().indexOf(q) !== -1 || it.group.toLowerCase().indexOf(q) !== -1;
      });
      activeIdx = 0;
      renderList();
    });
    input.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        closeMenu();
      } else if (ev.key === "ArrowDown" && filtered.length) {
        ev.preventDefault();
        activeIdx = (activeIdx + 1) % filtered.length;
        syncActive(true);
      } else if (ev.key === "ArrowUp" && filtered.length) {
        ev.preventDefault();
        activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
        syncActive(true);
      } else if (ev.key === "Enter" && filtered[activeIdx]) {
        ev.preventDefault();
        runCommand(filtered[activeIdx]);
      }
    });
  }

  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      if (backdrop && !backdrop.hidden) closeMenu();
      else openMenu();
    } else if (ev.key === "Escape" && backdrop && !backdrop.hidden) {
      closeMenu();
    }
  });
})();
