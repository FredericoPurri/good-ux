/* ============================================================
   ATELIER · APPLICATION A2 — Navegação & Sobreposições (A2-06 .. A2-09)
   Scripts 100% isolados por [data-pattern="<id>"], offline em file://.
   ============================================================ */

/* --- A2-06 · Tabs ARIA --- */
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
  var jumpForm = root.querySelector("[data-pg-jump-form]");
  var jumpInput = root.querySelector("[data-pg-jump-input]");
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
    if (current < 1) current = 1;
    var first = (current - 1) * pageSize + 1;
    var last = Math.min(TOTAL_ITEMS, current * pageSize);

    if (summary) {
      summary.textContent = "Mostrando " + first + "–" + last + " de " + TOTAL_ITEMS + " registros";
    }
    if (jumpInput) {
      jumpInput.max = String(totalPages);
      jumpInput.value = String(current);
    }
    if (!nav) return;
    nav.innerHTML = "";

    function mkBtn(label, page, disabled, isCurrent, ariaLabel) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pg-btn";
      b.textContent = label;
      if (ariaLabel) b.setAttribute("aria-label", ariaLabel);
      if (disabled) b.disabled = true;
      if (isCurrent) b.setAttribute("aria-current", "page");
      b.addEventListener("click", function () {
        if (page !== current) {
          current = page;
          render();
          if (cue) cue.textContent = "Página " + current + " de " + totalPages + " (" + pageSize + " itens por página).";
        }
      });
      return b;
    }

    nav.appendChild(mkBtn("←", current - 1, current === 1, false, "Página anterior"));
    buildRange(current, totalPages).forEach(function (item) {
      if (item === "...") {
        var gap = document.createElement("span");
        gap.className = "pg-gap";
        gap.textContent = "…";
        gap.setAttribute("aria-hidden", "true");
        nav.appendChild(gap);
      } else {
        nav.appendChild(mkBtn(String(item), item, false, item === current, "Página " + item));
      }
    });
    nav.appendChild(mkBtn("→", current + 1, current === totalPages, false, "Próxima página"));
  }

  if (sizeSelect) {
    sizeSelect.addEventListener("change", function () {
      pageSize = Number(sizeSelect.value) || 10;
      current = 1;
      render();
      var totalPages = Math.ceil(TOTAL_ITEMS / pageSize);
      if (cue) cue.textContent = "Tamanho alterado para " + pageSize + " itens por página (" + totalPages + " páginas).";
    });
  }

  if (jumpForm && jumpInput) {
    jumpForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var totalPages = Math.max(1, Math.ceil(TOTAL_ITEMS / pageSize));
      var target = parseInt(jumpInput.value, 10);
      if (isNaN(target)) target = 1;
      target = Math.max(1, Math.min(totalPages, target));
      current = target;
      render();
      if (cue) cue.textContent = "Salto rápido para a página " + current + " de " + totalPages + ".";
    });
  }

  render();
})();

/* --- A2-08 · Command Menu (Ctrl/Cmd+K) --- */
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

/* --- A2-09 · Popovers, Tooltips & Alertdialog --- */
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
