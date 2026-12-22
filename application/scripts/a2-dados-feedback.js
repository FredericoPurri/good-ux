/* ============================================================
   ATELIER · APPLICATION A2 — Dados, Feedback & Layout (A2-10 .. A2-13)
   Scripts 100% isolados por [data-pattern="<id>"], offline em file://.
   ============================================================ */

/* --- A2-10 · Data Table & Empty States --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="data-table"]');
  if (!root) return;

  var ROWS = [
    { id: "PED-401", cliente: "Ótica Horizonte", valor: 1420, status: "ativo", statusLabel: "Ativo" },
    { id: "PED-402", cliente: "Clínica Ver Mais", valor: 890, status: "pendente", statusLabel: "Pendente" },
    { id: "PED-403", cliente: "Centro Óptico Sul", valor: 2340, status: "ativo", statusLabel: "Ativo" },
    { id: "PED-404", cliente: "Atelier Visão", valor: 615, status: "bloqueado", statusLabel: "Bloqueado" },
    { id: "PED-405", cliente: "Rede Luz Clara", valor: 1780, status: "pendente", statusLabel: "Pendente" }
  ];

  var tbody = root.querySelector("[data-dt-body]");
  var emptyEl = root.querySelector("[data-dt-empty]");
  var searchIn = root.querySelector("[data-dt-search]");
  var statusSel = root.querySelector("[data-dt-status]");
  var masterCb = root.querySelector("[data-dt-all]");
  var bulkBar = root.querySelector("[data-dt-bulk]");
  var bulkText = root.querySelector("[data-dt-bulk-text]");
  var bulkClear = root.querySelector("[data-dt-bulk-clear]");
  var bulkExport = root.querySelector("[data-dt-bulk-export]");
  var resetBtn = root.querySelector("[data-dt-reset]");
  var sortBtns = Array.prototype.slice.call(root.querySelectorAll("[data-dt-sort]"));
  var cue = root.querySelector("[data-dt-cue]");

  var sortKey = "id";
  var sortDir = "ascending";
  var selected = Object.create(null);

  function formatMoney(n) {
    return "R$ " + Number(n).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function getFiltered() {
    var q = searchIn ? searchIn.value.trim().toLowerCase() : "";
    var st = statusSel ? statusSel.value : "all";
    var list = ROWS.filter(function (r) {
      var matchQ = !q || r.id.toLowerCase().indexOf(q) !== -1 || r.cliente.toLowerCase().indexOf(q) !== -1;
      var matchSt = st === "all" || r.status === st;
      return matchQ && matchSt;
    });
    list.sort(function (a, b) {
      var av = a[sortKey];
      var bv = b[sortKey];
      var cmp = typeof av === "number" ? av - bv : String(av).localeCompare(String(bv), "pt-BR");
      return sortDir === "ascending" ? cmp : -cmp;
    });
    return list;
  }

  function render() {
    var rows = getFiltered();
    if (!tbody) return;
    tbody.innerHTML = "";

    if (emptyEl) emptyEl.hidden = rows.length > 0;

    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      var isSel = !!selected[r.id];
      if (isSel) tr.className = "is-selected";

      var tdCb = document.createElement("td");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = isSel;
      cb.setAttribute("aria-label", "Selecionar " + r.id);
      cb.addEventListener("change", function () {
        if (cb.checked) selected[r.id] = true;
        else delete selected[r.id];
        render();
      });
      tdCb.appendChild(cb);

      var tdId = document.createElement("td");
      tdId.textContent = r.id;

      var tdCli = document.createElement("td");
      tdCli.textContent = r.cliente;

      var tdVal = document.createElement("td");
      tdVal.textContent = formatMoney(r.valor);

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
      if (!th) return;
      var k = btn.getAttribute("data-dt-sort");
      th.setAttribute("aria-sort", k === sortKey ? sortDir : "none");
    });

    var visSelected = rows.filter(function (r) { return !!selected[r.id]; }).length;
    if (masterCb) {
      masterCb.checked = rows.length > 0 && visSelected === rows.length;
      masterCb.indeterminate = visSelected > 0 && visSelected < rows.length;
    }

    var totalSel = Object.keys(selected).length;
    if (bulkBar) bulkBar.hidden = totalSel === 0;
    if (bulkText) bulkText.textContent = totalSel + (totalSel === 1 ? " linha selecionada" : " linhas selecionadas");
    if (cue) cue.textContent = rows.length + " registros exibidos" + (totalSel ? " · " + totalSel + " selecionados." : ".");
  }

  sortBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-dt-sort");
      if (sortKey === key) {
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

  if (bulkExport) {
    bulkExport.addEventListener("click", function () {
      var ids = Object.keys(selected);
      if (cue) cue.textContent = "Lote preparado para exportação: " + ids.join(", ") + ".";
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
      orders: { val: "148", delta: "+12%", dir: "up", pct: 74, pts: [24, 19, 21, 14, 12, 7, 5] },
      sla: { val: "96,4%", delta: "+1,8%", dir: "up", pct: 96, pts: [18, 15, 16, 12, 10, 9, 6] },
      returns: { val: "2,1%", delta: "-0,4%", dir: "down", pct: 21, pts: [10, 12, 11, 16, 17, 20, 22] },
      ring: 78,
      step: 3
    },
    "30d": {
      orders: { val: "612", delta: "+8%", dir: "up", pct: 82, pts: [22, 20, 16, 17, 11, 9, 6] },
      sla: { val: "94,9%", delta: "0,0%", dir: "flat", pct: 95, pts: [14, 13, 15, 14, 12, 13, 12] },
      returns: { val: "2,6%", delta: "+0,3%", dir: "down", pct: 26, pts: [19, 17, 18, 15, 16, 14, 13] },
      ring: 86,
      step: 3
    },
    "90d": {
      orders: { val: "1.840", delta: "+19%", dir: "up", pct: 92, pts: [25, 22, 18, 15, 10, 6, 3] },
      sla: { val: "97,1%", delta: "+2,4%", dir: "up", pct: 97, pts: [19, 16, 13, 11, 9, 7, 4] },
      returns: { val: "1,7%", delta: "-1,1%", dir: "up", pct: 17, pts: [8, 11, 13, 16, 19, 21, 24] },
      ring: 92,
      step: 4
    }
  };

  var currentPeriod = "7d";
  var simOffset = 0;
  var periodsWrap = root.querySelector("[data-kp-periods]");
  var pill = root.querySelector("[data-kp-pill]");
  var periodBtns = Array.prototype.slice.call(root.querySelectorAll("[data-kp-period]"));
  var refreshBtn = root.querySelector("[data-kp-refresh]");
  var ringCircle = root.querySelector("[data-kp-ring]");
  var ringPct = root.querySelector("[data-kp-ring-pct]");
  var steps = Array.prototype.slice.call(root.querySelectorAll("[data-kp-step]"));
  var cue = root.querySelector("[data-kp-cue]");
  var CIRC = 2 * Math.PI * 33;

  function buildSparkPaths(pts) {
    var d = pts.map(function (y, idx) {
      var x = idx * 20;
      return (idx === 0 ? "M" : "L") + x + " " + y;
    }).join(" ");
    return { line: d, area: d + " L120 28 L0 28 Z" };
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

  function apply(period, bump) {
    var base = DATA[period] || DATA["7d"];
    currentPeriod = period;

    ["orders", "sla", "returns"].forEach(function (key) {
      var item = base[key];
      var valEl = root.querySelector('[data-kp-val="' + key + '"]');
      var deltaEl = root.querySelector('[data-kp-delta="' + key + '"]');
      var barEl = root.querySelector('[data-kp-bar="' + key + '"]');
      var sparkLine = root.querySelector('[data-kp-spark="' + key + '"]');
      var sparkArea = root.querySelector('[data-kp-spark-area="' + key + '"]');

      var pct = Math.max(8, Math.min(99, item.pct + (bump ? ((simOffset % 2 === 0) ? 4 : -3) : 0)));
      var valText = item.val;
      if (bump && key === "orders") {
        var rawNum = parseInt(item.val.replace(/\./g, ""), 10) + simOffset * 7;
        valText = rawNum.toLocaleString("pt-BR");
      }

      if (valEl) valEl.textContent = valText;
      if (deltaEl) {
        deltaEl.textContent = item.delta;
        deltaEl.className = "kp-delta kp-delta--" + item.dir;
      }
      if (barEl) barEl.style.width = pct + "%";

      var pts = item.pts.map(function (y, i) {
        if (!bump) return y;
        var shift = ((i + simOffset) % 3) - 1;
        return Math.max(3, Math.min(25, y + shift * 2));
      });
      var paths = buildSparkPaths(pts);
      if (sparkLine) sparkLine.setAttribute("d", paths.line);
      if (sparkArea) sparkArea.setAttribute("d", paths.area);
    });

    var ringVal = Math.max(40, Math.min(98, base.ring + (bump ? ((simOffset % 2 === 0) ? 3 : -2) : 0)));
    if (ringCircle) {
      ringCircle.style.strokeDasharray = String(CIRC);
      ringCircle.style.strokeDashoffset = String(CIRC * (1 - ringVal / 100));
    }
    if (ringPct) ringPct.textContent = ringVal + "%";

    steps.forEach(function (st) {
      var n = Number(st.getAttribute("data-kp-step"));
      st.classList.toggle("is-done", n < base.step);
      st.classList.toggle("is-active", n === base.step);
    });

    if (cue) {
      cue.textContent = bump
        ? "Leitura atualizada em tempo real para a janela de " + period + " (meta " + ringVal + "%)."
        : "Indicadores atualizados para a janela de " + period + ".";
    }
  }

  periodBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var p = btn.getAttribute("data-kp-period") || "7d";
      periodBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      movePill(btn, false);
      apply(p, false);
    });
  });

  if (refreshBtn) {
    refreshBtn.addEventListener("click", function () {
      simOffset += 1;
      refreshBtn.classList.remove("is-spinning");
      void refreshBtn.offsetWidth;
      refreshBtn.classList.add("is-spinning");
      apply(currentPeriod, true);
    });
  }

  function syncInitial() {
    var active = periodsWrap ? periodsWrap.querySelector('[aria-pressed="true"]') : periodBtns[0];
    movePill(active, true);
  }

  apply("7d", false);
  requestAnimationFrame(syncInitial);
  window.addEventListener("resize", syncInitial);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncInitial);
  }
})();

/* --- A2-12 · Toasts & Alert Banners --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="toasts-notifications"]');
  if (!root) return;

  var stack = root.querySelector("[data-tn-stack]");
  var cue = root.querySelector("[data-tn-cue]");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MESSAGES = {
    success: "Pedido #412 salvo e enfileirado na produção.",
    warning: "Prazo do lote #398 vence em 2 horas.",
    error: "Falha ao validar etiqueta — revise o código de barras.",
    info: "Sincronização em segundo plano concluída."
  };

  function dismissToast(el) {
    if (!el || el.dataset.leaving) return;
    el.dataset.leaving = "1";
    if (reduceMotion) {
      el.remove();
      return;
    }
    el.classList.add("is-leaving");
    setTimeout(function () { el.remove(); }, 240);
  }

  function spawnToast(type) {
    if (!stack) return;
    var t = document.createElement("div");
    t.className = "tn-toast tn-toast--" + type;
    t.setAttribute("role", type === "error" ? "alert" : "status");

    var body = document.createElement("div");
    body.className = "tn-toast__body";

    var msg = document.createElement("span");
    msg.className = "tn-toast__msg";
    var dot = document.createElement("span");
    dot.className = "tn-toast__dot";
    dot.setAttribute("aria-hidden", "true");
    var txt = document.createElement("span");
    txt.textContent = MESSAGES[type] || MESSAGES.info;
    msg.appendChild(dot);
    msg.appendChild(txt);

    var acts = document.createElement("span");
    acts.className = "tn-toast__acts";

    var undoBtn = document.createElement("button");
    undoBtn.type = "button";
    undoBtn.className = "tn-mini";
    undoBtn.textContent = "Desfazer";
    undoBtn.addEventListener("click", function () {
      clearTimeout(timer);
      dismissToast(t);
      if (cue) cue.textContent = "Ação do toast («" + type + "») desfeita.";
    });

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "tn-mini";
    closeBtn.textContent = "Fechar";
    closeBtn.addEventListener("click", function () {
      clearTimeout(timer);
      dismissToast(t);
    });

    acts.appendChild(undoBtn);
    acts.appendChild(closeBtn);
    body.appendChild(msg);
    body.appendChild(acts);
    t.appendChild(body);

    var timerBar = document.createElement("div");
    timerBar.className = "tn-toast__timer";
    timerBar.setAttribute("aria-hidden", "true");
    t.appendChild(timerBar);

    var remaining = 4500;
    var startedAt = Date.now();
    var timer = setTimeout(function () { dismissToast(t); }, remaining);

    function pause() {
      clearTimeout(timer);
      remaining = Math.max(400, remaining - (Date.now() - startedAt));
    }
    function resume() {
      startedAt = Date.now();
      timer = setTimeout(function () { dismissToast(t); }, remaining);
    }

    t.addEventListener("mouseenter", pause);
    t.addEventListener("mouseleave", resume);
    t.addEventListener("focusin", pause);
    t.addEventListener("focusout", resume);

    stack.prepend(t);
    if (cue) cue.textContent = "Toast disparado (" + type + "): " + (MESSAGES[type] || "");
  }

  root.querySelectorAll("[data-tn-fire]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      spawnToast(btn.getAttribute("data-tn-fire") || "info");
    });
  });

  root.querySelectorAll("[data-tn-dismiss]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var banner = btn.closest(".tn-alert");
      if (banner) banner.remove();
      if (cue) cue.textContent = "Banner de alerta dispensado.";
    });
  });
})();

/* --- A2-13 · Resizable Panels (Split View) --- */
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
