/* ============================================================
   ATELIER · APPLICATION A2 — Navegação & Sobreposições (A2-06 .. A2-09)
   Scripts 100% isolados por [data-pattern="<id>"], sem chamadas de rede, sem ES Modules.
   ============================================================ */

/* --- A2-06 · Tabs ARIA --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="tabs-aria"]');
  if (!root) return;

  var shell = root.querySelector("[data-ta-shell]");
  var tablist = root.querySelector('[role="tablist"]');
  var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
  var modeBtns = Array.prototype.slice.call(root.querySelectorAll("[data-ta-orient]"));
  var cue = root.querySelector("[data-ta-cue]");

  function selectTab(tab, moveFocus) {
    var targetId = tab.getAttribute("aria-controls");
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p) {
      p.hidden = p.id !== targetId;
    });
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

  modeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var orient = btn.getAttribute("data-ta-orient") || "horizontal";
      if (tablist) tablist.setAttribute("aria-orientation", orient);
      if (shell) shell.classList.toggle("is-vertical", orient === "vertical");
      modeBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      if (cue) cue.textContent = "Orientação das abas alterada para " + orient + ".";
    });
  });
})();

/* --- A2-07 · Pagination --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="pagination-bar"]');
  if (!root) return;

  var TOTAL_ITEMS = 128;
  var pageSize = 10;
  var current = 1;
  var nav = root.querySelector("[data-pg-nav]");
  var summary = root.querySelector("[data-pg-summary]");
  var sizeSelect = root.querySelector("[data-pg-size]");
  var cue = root.querySelector("[data-pg-cue]");

  function buildRange(cur, total) {
    if (total <= 7) {
      var all = [];
      for (var i = 1; i <= total; i++) all.push(i);
      return all;
    }
    var out = [1];
    if (cur > 3) out.push("...");
    var start = Math.max(2, cur - 1);
    var end = Math.min(total - 1, cur + 1);
    for (var j = start; j <= end; j++) out.push(j);
    if (cur < total - 2) out.push("...");
    out.push(total);
    return out;
  }

  function render() {
    var totalPages = Math.max(1, Math.ceil(TOTAL_ITEMS / pageSize));
    if (current > totalPages) current = totalPages;
    var first = (current - 1) * pageSize + 1;
    var last = Math.min(TOTAL_ITEMS, current * pageSize);

    if (summary) {
      summary.textContent = "Mostrando " + first + "–" + last + " de " + TOTAL_ITEMS + " registros";
    }
    if (!nav) return;
    nav.innerHTML = "";

    var prev = document.createElement("button");
    prev.type = "button";
    prev.className = "pg-btn";
    prev.textContent = "Anterior";
    prev.disabled = current === 1;
    prev.addEventListener("click", function () {
      if (current > 1) { current -= 1; render(); }
    });
    nav.appendChild(prev);

    buildRange(current, totalPages).forEach(function (tok) {
      if (tok === "...") {
        var ell = document.createElement("span");
        ell.className = "pg-ellipsis";
        ell.textContent = "…";
        ell.setAttribute("aria-hidden", "true");
        nav.appendChild(ell);
        return;
      }
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pg-btn";
      btn.textContent = String(tok);
      btn.setAttribute("aria-label", "Página " + tok);
      if (tok === current) btn.setAttribute("aria-current", "page");
      btn.addEventListener("click", function () {
        current = tok;
        render();
      });
      nav.appendChild(btn);
    });

    var next = document.createElement("button");
    next.type = "button";
    next.className = "pg-btn";
    next.textContent = "Próxima";
    next.disabled = current === totalPages;
    next.addEventListener("click", function () {
      if (current < totalPages) { current += 1; render(); }
    });
    nav.appendChild(next);

    if (cue) cue.textContent = "Página " + current + " de " + totalPages + " (" + pageSize + " itens por página).";
  }

  if (sizeSelect) {
    sizeSelect.addEventListener("change", function () {
      pageSize = Number(sizeSelect.value) || 10;
      current = 1;
      render();
    });
  }

  render();
})();

/* --- A2-08 · Command Menu (Ctrl/Cmd+K) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="command-menu"]');
  if (!root) return;

  var trigger = root.querySelector("[data-cm-open]");
  var backdrop = root.querySelector("[data-cm-backdrop]");
  var input = root.querySelector("[data-cm-input]");
  var listEl = root.querySelector("[data-cm-list]");
  var cue = root.querySelector("[data-cm-cue]");

  var COMMANDS = [
    { id: "new-order", group: "Ações rápidas", label: "Criar novo pedido", kbd: "N" },
    { id: "export-csv", group: "Ações rápidas", label: "Exportar tabela para CSV", kbd: "E" },
    { id: "invite-user", group: "Ações rápidas", label: "Convidar membro da equipe", kbd: "I" },
    { id: "go-table", group: "Navegação", label: "Ir para Data Table", kbd: "G T" },
    { id: "go-kpi", group: "Navegação", label: "Ir para KPIs e Progresso", kbd: "G K" },
    { id: "toggle-theme", group: "Preferências", label: "Alternar tema claro/escuro", kbd: "T" }
  ];

  var filtered = COMMANDS.slice();
  var activeIdx = 0;
  var lastFocused = null;

  function fold(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  function highlight(text, query) {
    var q = String(query || "").trim();
    if (!q) return document.createTextNode(text);
    var frag = document.createDocumentFragment();
    var idx = fold(text).indexOf(fold(q));
    if (idx === -1) {
      frag.appendChild(document.createTextNode(text));
      return frag;
    }
    if (idx > 0) frag.appendChild(document.createTextNode(text.slice(0, idx)));
    var mark = document.createElement("mark");
    mark.textContent = text.slice(idx, idx + q.length);
    frag.appendChild(mark);
    if (idx + q.length < text.length) frag.appendChild(document.createTextNode(text.slice(idx + q.length)));
    return frag;
  }

  function renderList(query) {
    if (!listEl) return;
    var q = fold(String(query || "").trim());
    filtered = COMMANDS.filter(function (c) {
      return !q || fold(c.label + " " + c.group).indexOf(q) !== -1;
    });
    if (activeIdx >= filtered.length) activeIdx = 0;
    listEl.innerHTML = "";
    if (!filtered.length) {
      var empty = document.createElement("div");
      empty.className = "cm-empty";
      empty.textContent = "Nenhum comando encontrado para esta busca.";
      listEl.appendChild(empty);
      return;
    }
    var lastGroup = "";
    filtered.forEach(function (cmd, idx) {
      if (cmd.group !== lastGroup) {
        lastGroup = cmd.group;
        var g = document.createElement("div");
        g.className = "cm-group";
        g.textContent = cmd.group;
        listEl.appendChild(g);
      }
      var opt = document.createElement("div");
      opt.className = "cm-option";
      opt.setAttribute("role", "option");
      opt.id = "cm-opt-" + cmd.id;
      opt.setAttribute("aria-selected", idx === activeIdx ? "true" : "false");
      var left = document.createElement("span");
      left.appendChild(highlight(cmd.label, query));
      var right = document.createElement("kbd");
      right.className = "cm-kbd";
      right.textContent = cmd.kbd;
      opt.appendChild(left);
      opt.appendChild(right);
      opt.addEventListener("mouseenter", function () {
        activeIdx = idx;
        updateActive();
      });
      opt.addEventListener("click", function () {
        execute(cmd);
      });
      listEl.appendChild(opt);
    });
    updateActive();
  }

  function updateActive() {
    if (!listEl) return;
    var opts = listEl.querySelectorAll('[role="option"]');
    opts.forEach(function (o, i) {
      o.setAttribute("aria-selected", i === activeIdx ? "true" : "false");
    });
    if (input && filtered[activeIdx]) {
      input.setAttribute("aria-activedescendant", "cm-opt-" + filtered[activeIdx].id);
    }
  }

  function openMenu() {
    if (!backdrop) return;
    lastFocused = document.activeElement;
    backdrop.hidden = false;
    activeIdx = 0;
    if (input) {
      input.value = "";
      renderList("");
      input.focus();
    }
    if (cue) cue.textContent = "Paleta aberta. Digite para filtrar ou use ↑/↓ e Enter.";
  }

  function closeMenu() {
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function execute(cmd) {
    closeMenu();
    if (cmd.id === "toggle-theme") {
      document.documentElement.classList.toggle("is-dark");
    }
    if (cue) cue.textContent = "Comando executado: " + cmd.label + " (" + cmd.kbd + ").";
  }

  if (trigger) trigger.addEventListener("click", openMenu);

  if (backdrop) {
    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) closeMenu();
    });
  }

  if (input) {
    input.addEventListener("input", function () {
      activeIdx = 0;
      renderList(input.value);
    });
    input.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        if (filtered.length) { activeIdx = (activeIdx + 1) % filtered.length; updateActive(); }
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        if (filtered.length) { activeIdx = (activeIdx - 1 + filtered.length) % filtered.length; updateActive(); }
      } else if (ev.key === "Enter") {
        ev.preventDefault();
        if (filtered[activeIdx]) execute(filtered[activeIdx]);
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        closeMenu();
        if (cue) cue.textContent = "Paleta fechada via Escape.";
      }
    });
  }

  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      if (backdrop && !backdrop.hidden) closeMenu();
      else openMenu();
    }
  });
})();

/* --- A2-09 · Popovers, Tooltips & Contextual Dialog --- */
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

  function setTip(open) {
    if (!tipEl) return;
    tipEl.hidden = !open;
  }

  if (tipBtn && tipEl) {
    tipBtn.addEventListener("mouseenter", function () { setTip(true); });
    tipBtn.addEventListener("mouseleave", function () { setTip(false); });
    tipBtn.addEventListener("focus", function () { setTip(true); });
    tipBtn.addEventListener("blur", function () { setTip(false); });
    tipBtn.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") setTip(false);
    });
  }

  function setPop(open) {
    if (!popEl || !popBtn) return;
    popEl.hidden = !open;
    popBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (cue) cue.textContent = open ? "Popover contextual aberto." : "Popover contextual fechado.";
  }

  if (popBtn && popEl) {
    popBtn.addEventListener("click", function () {
      setPop(popEl.hidden);
    });
  }
  if (popClose) popClose.addEventListener("click", function () { setPop(false); if (popBtn) popBtn.focus(); });
  if (popApply) popApply.addEventListener("click", function () {
    setPop(false);
    if (popBtn) popBtn.focus();
    if (cue) cue.textContent = "Ação do popover aplicada com sucesso.";
  });

  function openDialog() {
    if (!dlgBackdrop) return;
    dlgBackdrop.hidden = false;
    if (dlgCancel) dlgCancel.focus();
    if (cue) cue.textContent = "Diálogo de confirmação aberto (role=alertdialog).";
  }

  function closeDialog(confirmed) {
    if (!dlgBackdrop || dlgBackdrop.hidden) return;
    dlgBackdrop.hidden = true;
    if (dlgBtn) dlgBtn.focus();
    if (cue) cue.textContent = confirmed ? "Ação confirmada no alertdialog." : "Diálogo cancelado; foco devolvido ao gatilho.";
  }

  if (dlgBtn) dlgBtn.addEventListener("click", openDialog);
  if (dlgCancel) dlgCancel.addEventListener("click", function () { closeDialog(false); });
  if (dlgConfirm) dlgConfirm.addEventListener("click", function () { closeDialog(true); });
  if (dlgBackdrop) {
    dlgBackdrop.addEventListener("click", function (ev) {
      if (ev.target === dlgBackdrop) closeDialog(false);
    });
    dlgBackdrop.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        closeDialog(false);
      } else if (ev.key === "Tab" && dlgCancel && dlgConfirm) {
        if (ev.shiftKey && document.activeElement === dlgCancel) {
          ev.preventDefault();
          dlgConfirm.focus();
        } else if (!ev.shiftKey && document.activeElement === dlgConfirm) {
          ev.preventDefault();
          dlgCancel.focus();
        }
      }
    });
  }

  document.addEventListener("click", function (ev) {
    if (popEl && !popEl.hidden && !popEl.contains(ev.target) && ev.target !== popBtn) {
      setPop(false);
    }
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      if (tipEl && !tipEl.hidden) setTip(false);
      if (popEl && !popEl.hidden) { setPop(false); if (popBtn) popBtn.focus(); }
    }
  });
})();
