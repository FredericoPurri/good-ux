/* ============================================================
   ATELIER · APPLICATION A2 — Dados, Feedback & Interações (A2-10 .. A2-13)
   Scripts 100% isolados por [data-pattern="<id>"], sem chamadas de rede, sem ES Modules.
   ============================================================ */

/* --- A2-10 · Data Table, Badges, Status & Empty States --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="data-table"]');
  if (!root) return;

  var ROWS = [
    { id: "OS-410", cliente: "Ótica Mirante", valor: 1840, status: "ativo", statusLabel: "Ativo" },
    { id: "OS-412", cliente: "Ateliê Aurora", valor: 920, status: "pendente", statusLabel: "Pendente" },
    { id: "OS-415", cliente: "Casa Prisma", valor: 3150, status: "ativo", statusLabel: "Ativo" },
    { id: "OS-419", cliente: "Estúdio Lume", valor: 640, status: "bloqueado", statusLabel: "Bloqueado" },
    { id: "OS-423", cliente: "Galeria Norte", valor: 2490, status: "pendente", statusLabel: "Pendente" }
  ];

  var tbody = root.querySelector("[data-dt-body]");
  var searchIn = root.querySelector("[data-dt-search]");
  var statusSel = root.querySelector("[data-dt-status]");
  var masterCb = root.querySelector("[data-dt-all]");
  var bulkBar = root.querySelector("[data-dt-bulk]");
  var bulkText = root.querySelector("[data-dt-bulk-text]");
  var bulkClear = root.querySelector("[data-dt-bulk-clear]");
  var emptyBox = root.querySelector("[data-dt-empty]");
  var resetBtn = root.querySelector("[data-dt-reset]");
  var sortBtns = Array.prototype.slice.call(root.querySelectorAll("[data-dt-sort]"));
  var cue = root.querySelector("[data-dt-cue]");

  var selected = Object.create(null);
  var sortKey = "id";
  var sortDir = "ascending";

  function fold(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  function getFiltered() {
    var q = fold(searchIn ? searchIn.value.trim() : "");
    var st = statusSel ? statusSel.value : "all";
    return ROWS.filter(function (r) {
      if (st !== "all" && r.status !== st) return false;
      if (q && fold(r.id + " " + r.cliente + " " + r.statusLabel).indexOf(q) === -1) return false;
      return true;
    }).sort(function (a, b) {
      var av = a[sortKey];
      var bv = b[sortKey];
      var cmp = typeof av === "number" ? (av - bv) : String(av).localeCompare(String(bv), "pt-BR");
      return sortDir === "ascending" ? cmp : -cmp;
    });
  }

  function syncSelection(visibleRows) {
    var visIds = visibleRows.map(function (r) { return r.id; });
    var visSel = visIds.filter(function (id) { return !!selected[id]; }).length;
    if (masterCb) {
      masterCb.checked = visIds.length > 0 && visSel === visIds.length;
      masterCb.indeterminate = visSel > 0 && visSel < visIds.length;
    }
    var totalSel = Object.keys(selected).filter(function (k) { return selected[k]; }).length;
    if (bulkBar) bulkBar.hidden = totalSel === 0;
    if (bulkText) bulkText.textContent = totalSel + (totalSel === 1 ? " linha selecionada" : " linhas selecionadas");
  }

  function render() {
    var rows = getFiltered();
    if (!tbody) return;
    tbody.innerHTML = "";
    if (emptyBox) emptyBox.hidden = rows.length > 0;

    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      var tdCb = document.createElement("td");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!selected[r.id];
      cb.setAttribute("aria-label", "Selecionar " + r.id);
      cb.addEventListener("change", function () {
        if (cb.checked) selected[r.id] = true;
        else delete selected[r.id];
        syncSelection(rows);
      });
      tdCb.appendChild(cb);

      var tdId = document.createElement("td");
      tdId.textContent = r.id;
      var tdCli = document.createElement("td");
      tdCli.textContent = r.cliente;
      var tdVal = document.createElement("td");
      tdVal.textContent = "R$ " + r.valor.toLocaleString("pt-BR");
      var tdSt = document.createElement("td");
      var badge = document.createElement("span");
      badge.className = "dt-badge dt-badge--" + r.status;
      badge.textContent = r.statusLabel;
      tdSt.appendChild(badge);

      tr.appendChild(tdCb);
      tr.appendChild(tdId);
      tr.appendChild(tdCli);
      tr.appendChild(tdVal);
      tr.appendChild(tdSt);
      tbody.appendChild(tr);
    });

    sortBtns.forEach(function (btn) {
      var th = btn.closest("th");
      var key = btn.getAttribute("data-dt-sort");
      if (th) th.setAttribute("aria-sort", key === sortKey ? sortDir : "none");
    });

    syncSelection(rows);
    if (cue) cue.textContent = rows.length ? (rows.length + " registros exibidos, ordenado por " + sortKey + " (" + sortDir + ").") : "Nenhum registro encontrado para os filtros atuais.";
  }

  sortBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-dt-sort");
      if (key === sortKey) {
        sortDir = sortDir === "ascending" ? "descending" : "ascending";
      } else {
        sortKey = key;
        sortDir = "ascending";
      }
      render();
    });
  });

  if (searchIn) searchIn.addEventListener("input", render);
  if (statusSel) statusSel.addEventListener("change", render);

  if (masterCb) {
    masterCb.addEventListener("change", function () {
      var rows = getFiltered();
      rows.forEach(function (r) {
        if (masterCb.checked) selected[r.id] = true;
        else delete selected[r.id];
      });
      render();
    });
  }

  if (bulkClear) {
    bulkClear.addEventListener("click", function () {
      selected = Object.create(null);
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (searchIn) searchIn.value = "";
      if (statusSel) statusSel.value = "all";
      render();
    });
  }

  render();
})();

/* --- A2-11 · Statistics Cards & Progress Indicators --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="kpi-progress-cards"]');
  if (!root) return;

  var DATA = {
    "7d": {
      orders: { val: "148", delta: "+12%", dir: "up", pct: 74 },
      sla: { val: "96,4%", delta: "+1,8%", dir: "up", pct: 96 },
      returns: { val: "2,1%", delta: "-0,4%", dir: "down", pct: 21 },
      ring: 78,
      step: 3
    },
    "30d": {
      orders: { val: "612", delta: "+8%", dir: "up", pct: 82 },
      sla: { val: "94,9%", delta: "0,0%", dir: "flat", pct: 95 },
      returns: { val: "2,6%", delta: "+0,3%", dir: "down", pct: 26 },
      ring: 86,
      step: 3
    },
    "90d": {
      orders: { val: "1.840", delta: "+19%", dir: "up", pct: 92 },
      sla: { val: "97,1%", delta: "+2,4%", dir: "up", pct: 97 },
      returns: { val: "1,7%", delta: "-1,1%", dir: "up", pct: 17 },
      ring: 92,
      step: 4
    }
  };

  var periodBtns = Array.prototype.slice.call(root.querySelectorAll("[data-kp-period]"));
  var ringCircle = root.querySelector("[data-kp-ring]");
  var ringPct = root.querySelector("[data-kp-ring-pct]");
  var steps = Array.prototype.slice.call(root.querySelectorAll("[data-kp-step]"));
  var cue = root.querySelector("[data-kp-cue]");
  var CIRC = 2 * Math.PI * 31;

  if (ringCircle) {
    ringCircle.setAttribute("stroke-dasharray", CIRC.toFixed(1));
  }

  function applyPeriod(key) {
    var d = DATA[key] || DATA["7d"];
    ["orders", "sla", "returns"].forEach(function (metric) {
      var m = d[metric];
      var valEl = root.querySelector('[data-kp-val="' + metric + '"]');
      var delEl = root.querySelector('[data-kp-delta="' + metric + '"]');
      var barEl = root.querySelector('[data-kp-bar="' + metric + '"]');
      if (valEl) valEl.textContent = m.val;
      if (delEl) {
        delEl.textContent = m.delta;
        delEl.className = "kp-delta kp-delta--" + m.dir;
      }
      if (barEl) barEl.style.width = m.pct + "%";
    });

    if (ringCircle) {
      var offset = CIRC * (1 - d.ring / 100);
      ringCircle.setAttribute("stroke-dashoffset", offset.toFixed(1));
    }
    if (ringPct) ringPct.textContent = d.ring + "%";

    steps.forEach(function (s) {
      var idx = Number(s.getAttribute("data-kp-step"));
      s.classList.toggle("is-done", idx < d.step);
      s.classList.toggle("is-active", idx === d.step);
    });

    periodBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-kp-period") === key ? "true" : "false");
    });
    if (cue) cue.textContent = "Indicadores atualizados para a janela de " + key + " (meta concluída: " + d.ring + "%).";
  }

  periodBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyPeriod(btn.getAttribute("data-kp-period") || "7d");
    });
  });

  applyPeriod("7d");
})();

/* --- A2-12 · Toast Messages, Notifications & Inline Alerts --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="toasts-notifications"]');
  if (!root) return;

  var stack = root.querySelector("[data-tn-stack]");
  var cue = root.querySelector("[data-tn-cue]");
  var triggers = Array.prototype.slice.call(root.querySelectorAll("[data-tn-fire]"));
  var dismissBtns = Array.prototype.slice.call(root.querySelectorAll("[data-tn-dismiss]"));

  var COPY = {
    success: "Alterações salvas no rascunho.",
    warning: "Conexão lenta detectada; fila local ativa.",
    error: "Falha ao validar o lote #412.",
    info: "Nova versão do catálogo disponível."
  };

  function spawnToast(kind) {
    if (!stack) return;
    var toast = document.createElement("div");
    toast.className = "tn-toast tn-toast--" + kind;
    toast.setAttribute("role", kind === "error" ? "alert" : "status");
    toast.setAttribute("aria-live", kind === "error" ? "assertive" : "polite");

    var text = document.createElement("span");
    text.textContent = COPY[kind] || "Notificação.";

    var acts = document.createElement("div");
    acts.className = "tn-toast__acts";

    var undoBtn = document.createElement("button");
    undoBtn.type = "button";
    undoBtn.className = "tn-mini";
    undoBtn.textContent = "Desfazer";
    undoBtn.setAttribute("data-tn-undo", "");
    undoBtn.addEventListener("click", function () {
      clearTimeout(timer);
      toast.remove();
      if (cue) cue.textContent = "Ação desfeita a partir do toast (" + kind + ").";
    });

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "tn-mini";
    closeBtn.textContent = "Fechar";
    closeBtn.addEventListener("click", function () {
      clearTimeout(timer);
      toast.remove();
    });

    acts.appendChild(undoBtn);
    acts.appendChild(closeBtn);
    toast.appendChild(text);
    toast.appendChild(acts);
    stack.prepend(toast);

    var remaining = 5000;
    var startedAt = Date.now();
    var timer = setTimeout(function () { toast.remove(); }, remaining);

    function pause() {
      clearTimeout(timer);
      remaining = Math.max(800, remaining - (Date.now() - startedAt));
    }
    function resume() {
      startedAt = Date.now();
      timer = setTimeout(function () { toast.remove(); }, remaining);
    }

    toast.addEventListener("mouseenter", pause);
    toast.addEventListener("focusin", pause);
    toast.addEventListener("mouseleave", resume);
    toast.addEventListener("focusout", resume);

    if (cue) cue.textContent = "Toast disparado (" + kind + "): " + text.textContent;
  }

  triggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      spawnToast(btn.getAttribute("data-tn-fire") || "info");
    });
  });

  dismissBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var box = btn.closest(".tn-alert");
      if (box) box.hidden = true;
      if (cue) cue.textContent = "Alerta inline dispensado.";
    });
  });
})();

/* --- A2-13 · Resizable Panels & Keyboard Shortcuts --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="resizable-panels"]');
  if (!root) return;

  var split = root.querySelector("[data-rp-split]");
  var handle = root.querySelector("[data-rp-handle]");
  var leftOut = root.querySelector("[data-rp-left-out]");
  var rightOut = root.querySelector("[data-rp-right-out]");
  var cue = root.querySelector("[data-rp-cue]");

  var MIN = 22;
  var MAX = 78;
  var pct = 50;
  var dragging = false;

  function applyPct(next, announceMsg) {
    pct = Math.max(MIN, Math.min(MAX, Math.round(next)));
    if (split) split.style.setProperty("--rp-left", pct + "%");
    if (handle) handle.setAttribute("aria-valuenow", String(pct));
    if (leftOut) leftOut.textContent = pct + "%";
    if (rightOut) rightOut.textContent = (100 - pct) + "%";
    if (cue && announceMsg) cue.textContent = announceMsg;
  }

  if (handle && split) {
    handle.addEventListener("pointerdown", function (ev) {
      dragging = true;
      handle.classList.add("is-dragging");
      if (handle.setPointerCapture) handle.setPointerCapture(ev.pointerId);
    });

    handle.addEventListener("pointermove", function (ev) {
      if (!dragging) return;
      var rect = split.getBoundingClientRect();
      if (!rect.width) return;
      var ratio = ((ev.clientX - rect.left) / rect.width) * 100;
      applyPct(ratio, "Divisória ajustada para " + Math.round(Math.max(MIN, Math.min(MAX, ratio))) + "% / " + (100 - Math.round(Math.max(MIN, Math.min(MAX, ratio)))) + "%.");
    });

    function stopDrag() {
      if (!dragging) return;
      dragging = false;
      handle.classList.remove("is-dragging");
    }

    handle.addEventListener("pointerup", stopDrag);
    handle.addEventListener("pointercancel", stopDrag);

    handle.addEventListener("dblclick", function () {
      applyPct(50, "Proporção resetada para 50% / 50% via duplo clique.");
    });

    handle.addEventListener("keydown", function (ev) {
      var step = ev.shiftKey ? 10 : 4;
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        applyPct(pct + step, "Painel esquerdo ampliado para " + Math.min(MAX, pct + step) + "%.");
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        applyPct(pct - step, "Painel esquerdo reduzido para " + Math.max(MIN, pct - step) + "%.");
      } else if (ev.key === "Home") {
        ev.preventDefault();
        applyPct(MIN, "Painel esquerdo no mínimo (" + MIN + "%).");
      } else if (ev.key === "End") {
        ev.preventDefault();
        applyPct(MAX, "Painel esquerdo no máximo (" + MAX + "%).");
      } else if (ev.key === "Enter" || ev.key === "0") {
        ev.preventDefault();
        applyPct(50, "Proporção resetada para 50% / 50%.");
      }
    });
  }

  applyPct(50, "");
})();
