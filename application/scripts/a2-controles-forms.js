/* ============================================================
   ATELIER · APPLICATION A2 — Controles & Formulários (A2-01 .. A2-05)
   Scripts 100% isolados por [data-pattern="<id>"], offline em file://.
   ============================================================ */

/* --- A2-01 · Buttons & Button Groups --- */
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

/* --- A2-02 · Checkboxes, Radio Buttons & Range Slider --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="choice-controls"]');
  if (!root) return;

  var cue = root.querySelector("[data-cc-cue]");
  var parentBox = root.querySelector("[data-cc-all]");
  var childBoxes = Array.prototype.slice.call(root.querySelectorAll("[data-cc-child]"));
  var radios = Array.prototype.slice.call(root.querySelectorAll('input[type="radio"][name="cc-plan"]'));
  var minInput = root.querySelector("[data-cc-min]");
  var maxInput = root.querySelector("[data-cc-max]");
  var rangeOut = root.querySelector("[data-cc-range-out]");
  var sliderWrap = root.querySelector("[data-cc-slider]");

  function announce(msg) {
    if (cue) cue.textContent = msg;
  }

  function syncParent(silent) {
    if (!parentBox) return;
    var checkedCount = childBoxes.filter(function (b) { return b.checked; }).length;
    if (checkedCount === 0) {
      parentBox.checked = false;
      parentBox.indeterminate = false;
      parentBox.setAttribute("aria-checked", "false");
    } else if (checkedCount === childBoxes.length) {
      parentBox.checked = true;
      parentBox.indeterminate = false;
      parentBox.setAttribute("aria-checked", "true");
    } else {
      parentBox.checked = false;
      parentBox.indeterminate = true;
      parentBox.setAttribute("aria-checked", "mixed");
    }
    if (!silent) {
      announce("Permissões selecionadas: " + checkedCount + " de " + childBoxes.length + (parentBox.indeterminate ? " (estado indeterminado)." : "."));
    }
  }

  if (parentBox) {
    parentBox.addEventListener("change", function () {
      var target = parentBox.checked;
      childBoxes.forEach(function (b) { b.checked = target; });
      syncParent(false);
    });
  }

  childBoxes.forEach(function (b) {
    b.addEventListener("change", function () { syncParent(false); });
  });

  syncParent(true);

  function syncRadios() {
    radios.forEach(function (r) {
      var card = r.closest(".cc-radio");
      if (card) card.classList.toggle("is-selected", r.checked);
    });
  }

  radios.forEach(function (r) {
    r.addEventListener("change", function () {
      syncRadios();
      if (r.checked) announce("Prioridade selecionada: " + r.value + ".");
    });
  });
  syncRadios();

  function syncRange(source) {
    if (!minInput || !maxInput) return;
    var minVal = Number(minInput.value);
    var maxVal = Number(maxInput.value);
    var gap = 50;
    if (minVal > maxVal - gap) {
      if (source === "min") {
        minVal = maxVal - gap;
        minInput.value = String(minVal);
      } else {
        maxVal = minVal + gap;
        maxInput.value = String(maxVal);
      }
    }
    var lo = Number(minInput.min) || 0;
    var hi = Number(minInput.max) || 1000;
    var minPct = ((minVal - lo) / (hi - lo)) * 100;
    var maxPct = ((maxVal - lo) / (hi - lo)) * 100;
    if (sliderWrap) {
      sliderWrap.style.setProperty("--cc-min-pct", minPct + "%");
      sliderWrap.style.setProperty("--cc-max-pct", maxPct + "%");
    }
    minInput.setAttribute("aria-valuetext", "Mínimo R$ " + minVal);
    maxInput.setAttribute("aria-valuetext", "Máximo R$ " + maxVal);
    if (rangeOut) rangeOut.textContent = "R$ " + minVal + " – R$ " + maxVal;
    if (source) announce("Faixa de orçamento ajustada: R$ " + minVal + " até R$ " + maxVal + ".");
  }

  if (minInput && maxInput) {
    minInput.addEventListener("input", function () { syncRange("min"); });
    maxInput.addEventListener("input", function () { syncRange("max"); });
    syncRange("");
  }
})();

/* --- A2-03 · Text Inputs, Textarea, Masks & Validation States --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="form-inputs-masks"]');
  if (!root) return;

  var cue = root.querySelector("[data-fm-cue]");
  var cpfIn = root.querySelector("[data-fm-cpf]");
  var cpfHelp = root.querySelector("[data-fm-cpf-help]");
  var phoneIn = root.querySelector("[data-fm-phone]");
  var moneyIn = root.querySelector("[data-fm-money]");
  var dateIn = root.querySelector("[data-fm-date]");
  var dateHelp = root.querySelector("[data-fm-date-help]");
  var notesIn = root.querySelector("[data-fm-notes]");
  var counter = root.querySelector("[data-fm-counter]");
  var demoBtns = Array.prototype.slice.call(root.querySelectorAll("[data-fm-demo-state]"));

  function onlyDigits(s) {
    return String(s || "").replace(/\D+/g, "");
  }

  function formatCPF(raw) {
    var d = onlyDigits(raw).slice(0, 11);
    if (d.length <= 3) return d;
    if (d.length <= 6) return d.slice(0, 3) + "." + d.slice(3);
    if (d.length <= 9) return d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6);
    return d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6, 9) + "-" + d.slice(9);
  }

  function formatPhone(raw) {
    var d = onlyDigits(raw).slice(0, 11);
    if (d.length === 0) return "";
    if (d.length <= 2) return "(" + d;
    if (d.length <= 7) return "(" + d.slice(0, 2) + ") " + d.slice(2);
    return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
  }

  function formatBRL(raw) {
    var d = onlyDigits(raw).slice(0, 11);
    var cents = d ? parseInt(d, 10) : 0;
    var reais = (cents / 100).toFixed(2).replace(".", ",");
    var parts = reais.split(",");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return "R$ " + parts[0] + "," + parts[1];
  }

  function formatDate(raw) {
    var d = onlyDigits(raw).slice(0, 8);
    if (d.length <= 2) return d;
    if (d.length <= 4) return d.slice(0, 2) + "/" + d.slice(2);
    return d.slice(0, 2) + "/" + d.slice(2, 4) + "/" + d.slice(4);
  }

  function triggerShake(el) {
    if (!el) return;
    el.classList.remove("is-shaking");
    void el.offsetWidth;
    el.classList.add("is-shaking");
  }

  function setCpfState(state, message) {
    if (!cpfIn || !cpfHelp) return;
    cpfIn.classList.remove("is-focus-demo", "is-error", "is-success");
    cpfHelp.classList.remove("is-error", "is-success");
    cpfIn.removeAttribute("aria-invalid");
    if (state === "focus") {
      cpfIn.classList.add("is-focus-demo");
    } else if (state === "error") {
      cpfIn.classList.add("is-error");
      cpfHelp.classList.add("is-error");
      cpfIn.setAttribute("aria-invalid", "true");
      triggerShake(cpfIn);
    } else if (state === "success") {
      cpfIn.classList.add("is-success");
      cpfHelp.classList.add("is-success");
    }
    if (message) cpfHelp.textContent = message;
  }

  if (cpfIn) {
    cpfIn.addEventListener("input", function () {
      cpfIn.value = formatCPF(cpfIn.value);
      var d = onlyDigits(cpfIn.value);
      if (d.length === 0) {
        setCpfState("neutral", "Formato esperado: 000.000.000-00.");
      } else if (d.length < 11) {
        setCpfState("error", "Faltam " + (11 - d.length) + " dígitos para completar o CPF.");
      } else {
        setCpfState("success", "CPF completo e formatado.");
      }
      if (cue) cue.textContent = "CPF formatado: " + (cpfIn.value || "vazio") + ".";
    });
  }

  if (phoneIn) {
    phoneIn.addEventListener("input", function () {
      phoneIn.value = formatPhone(phoneIn.value);
      var d = onlyDigits(phoneIn.value);
      phoneIn.classList.toggle("is-success", d.length === 11);
      phoneIn.classList.toggle("is-error", d.length > 0 && d.length < 10);
      if (cue) cue.textContent = "Telefone formatado: " + (phoneIn.value || "vazio") + ".";
    });
  }

  if (moneyIn) {
    moneyIn.addEventListener("input", function () {
      moneyIn.value = formatBRL(moneyIn.value);
      var d = onlyDigits(moneyIn.value);
      moneyIn.classList.toggle("is-success", parseInt(d || "0", 10) > 0);
      if (cue) cue.textContent = "Valor formatado: " + moneyIn.value + ".";
    });
  }

  if (dateIn) {
    dateIn.addEventListener("input", function () {
      dateIn.value = formatDate(dateIn.value);
      var d = onlyDigits(dateIn.value);
      dateIn.classList.remove("is-error", "is-success");
      if (dateHelp) dateHelp.classList.remove("is-error", "is-success");
      if (d.length === 8) {
        var day = parseInt(d.slice(0, 2), 10);
        var mon = parseInt(d.slice(2, 4), 10);
        var yr = parseInt(d.slice(4, 8), 10);
        var ok = day >= 1 && day <= 31 && mon >= 1 && mon <= 12 && yr >= 1900 && yr <= 2100;
        if (ok) {
          dateIn.classList.add("is-success");
          if (dateHelp) {
            dateHelp.classList.add("is-success");
            dateHelp.textContent = "Data válida: " + dateIn.value + ".";
          }
        } else {
          dateIn.classList.add("is-error");
          triggerShake(dateIn);
          if (dateHelp) {
            dateHelp.classList.add("is-error");
            dateHelp.textContent = "Data inválida. Use dia 01–31 e mês 01–12.";
          }
        }
      } else if (dateHelp) {
        dateHelp.textContent = "Valida dia e mês ao completar 8 dígitos.";
      }
      if (cue) cue.textContent = "Data: " + (dateIn.value || "vazia") + ".";
    });
  }

  if (notesIn && counter) {
    var max = Number(notesIn.getAttribute("maxlength")) || 160;
    notesIn.addEventListener("input", function () {
      var len = notesIn.value.length;
      counter.textContent = len + "/" + max;
      counter.classList.toggle("is-near", len >= max - 25);
    });
  }

  demoBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var st = btn.getAttribute("data-fm-demo-state");
      demoBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      if (st === "neutral") {
        setCpfState("neutral", "Formato esperado: 000.000.000-00.");
      } else if (st === "focus") {
        setCpfState("focus", "Campo focado com anel luminoso de contraste.");
      } else if (st === "error") {
        setCpfState("error", "CPF incompleto — informe os 11 dígitos.");
      } else if (st === "success") {
        if (cpfIn && !cpfIn.value) cpfIn.value = "123.456.789-00";
        setCpfState("success", "Documento validado com visto de confirmação.");
      }
      if (cue) cue.textContent = "Estado demonstrado no campo CPF: " + st + ".";
    });
  });
})();

/* --- A2-04 · Multi-step Form Wizard --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="multi-step-form"]');
  if (!root) return;

  var step = 1;
  var total = 3;
  var panes = Array.prototype.slice.call(root.querySelectorAll("[data-ms-pane]"));
  var indicators = Array.prototype.slice.call(root.querySelectorAll("[data-ms-ind]"));
  var bar = root.querySelector("[data-ms-bar]");
  var prevBtn = root.querySelector("[data-ms-prev]");
  var nextBtn = root.querySelector("[data-ms-next]");
  var submitBtn = root.querySelector("[data-ms-submit]");
  var resetBtn = root.querySelector("[data-ms-reset]");
  var doneBox = root.querySelector("[data-ms-done]");
  var actionsBar = root.querySelector("[data-ms-actions]");
  var errEl = root.querySelector("[data-ms-err]");
  var cue = root.querySelector("[data-ms-cue]");

  var nameIn = root.querySelector("[data-ms-name]");
  var emailIn = root.querySelector("[data-ms-email]");
  var teamIn = root.querySelector("[data-ms-team]");
  var roleIn = root.querySelector("[data-ms-role]");

  function validateStep(n) {
    if (n === 1) {
      var name = nameIn ? nameIn.value.trim() : "";
      var email = emailIn ? emailIn.value.trim() : "";
      if (name.length < 2) return "Informe o nome completo (mínimo 2 caracteres).";
      if (!email || email.indexOf("@") < 1 || email.indexOf(".") < 0) return "Informe um e-mail corporativo válido.";
    }
    if (n === 2) {
      var team = teamIn ? teamIn.value.trim() : "";
      if (team.length < 2) return "Informe a equipe ou unidade de trabalho.";
    }
    return "";
  }

  function updateSummary() {
    var map = {
      name: nameIn ? nameIn.value.trim() : "—",
      email: emailIn ? emailIn.value.trim() : "—",
      team: teamIn ? teamIn.value.trim() : "—",
      role: roleIn ? roleIn.value : "—"
    };
    Object.keys(map).forEach(function (k) {
      var out = root.querySelector('[data-ms-out="' + k + '"]');
      if (out) out.textContent = map[k] || "—";
    });
  }

  function render(direction) {
    panes.forEach(function (p) {
      var n = Number(p.getAttribute("data-ms-pane"));
      var active = n === step;
      p.hidden = !active;
      p.classList.remove("is-enter-next", "is-enter-prev");
      if (active && direction) {
        void p.offsetWidth;
        p.classList.add(direction > 0 ? "is-enter-next" : "is-enter-prev");
      }
    });
    indicators.forEach(function (ind) {
      var n = Number(ind.getAttribute("data-ms-ind"));
      ind.classList.toggle("is-active", n === step);
      ind.classList.toggle("is-done", n < step);
      if (n === step) ind.setAttribute("aria-current", "step");
      else ind.removeAttribute("aria-current");
    });
    if (bar) bar.style.width = ((step / total) * 100) + "%";
    if (prevBtn) prevBtn.disabled = step === 1;
    if (nextBtn) nextBtn.hidden = step === total;
    if (submitBtn) submitBtn.hidden = step !== total;
    if (doneBox) doneBox.hidden = true;
    if (actionsBar) actionsBar.hidden = false;
    if (step === 3) updateSummary();
    if (errEl) errEl.textContent = "";
    if (cue) cue.textContent = "Etapa " + step + " de " + total + ".";
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      var problem = validateStep(step);
      if (problem) {
        if (errEl) errEl.textContent = problem;
        if (cue) cue.textContent = "Validação impediu avanço: " + problem;
        return;
      }
      if (step < total) {
        step += 1;
        render(1);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      if (step > 1) {
        step -= 1;
        render(-1);
      }
    });
  }

  if (submitBtn) {
    submitBtn.addEventListener("click", function () {
      updateSummary();
      panes.forEach(function (p) { p.hidden = true; });
      indicators.forEach(function (ind) {
        ind.classList.remove("is-active");
        ind.classList.add("is-done");
        ind.removeAttribute("aria-current");
      });
      if (bar) bar.style.width = "100%";
      if (actionsBar) actionsBar.hidden = true;
      if (doneBox) doneBox.hidden = false;
      if (cue) cue.textContent = "Cadastro multi-etapas concluído com sucesso.";
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      step = 1;
      render(-1);
    });
  }

  render(0);
})();

/* --- A2-05 · File Upload (Drag & Drop) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="file-upload"]');
  if (!root) return;

  var drop = root.querySelector("[data-fu-drop]");
  var input = root.querySelector("[data-fu-input]");
  var list = root.querySelector("[data-fu-list]");
  var cue = root.querySelector("[data-fu-cue]");
  var simValid = root.querySelector("[data-fu-sim-valid]");
  var simInvalid = root.querySelector("[data-fu-sim-invalid]");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ALLOWED = ["pdf", "png", "jpg", "jpeg", "svg", "csv"];
  var MAX_BYTES = 5 * 1024 * 1024;

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function addEntry(name, size) {
    if (!list) return;
    var ext = (name.split(".").pop() || "").toLowerCase();
    var invalidReason = "";
    if (ALLOWED.indexOf(ext) === -1) invalidReason = "Tipo ." + ext + " não permitido";
    else if (size > MAX_BYTES) invalidReason = "Excede limite de 5 MB";

    var li = document.createElement("li");
    li.className = "fu-item" + (invalidReason ? " is-invalid" : "");

    var row = document.createElement("div");
    row.className = "fu-item__row";

    var nameEl = document.createElement("span");
    nameEl.className = "fu-item__name";
    nameEl.textContent = name;

    var meta = document.createElement("span");
    meta.className = "fu-item__meta";
    meta.textContent = invalidReason ? invalidReason : formatSize(size) + " · 0%";

    var rm = document.createElement("button");
    rm.type = "button";
    rm.className = "fu-item__rm";
    rm.textContent = "Remover";
    rm.setAttribute("aria-label", "Remover " + name);
    rm.addEventListener("click", function () {
      if (reduceMotion) {
        li.remove();
      } else {
        li.classList.add("is-leaving");
        setTimeout(function () { li.remove(); }, 230);
      }
      if (cue) cue.textContent = "Arquivo removido: " + name + ".";
    });

    row.appendChild(nameEl);
    row.appendChild(meta);
    row.appendChild(rm);
    li.appendChild(row);

    if (!invalidReason) {
      var bar = document.createElement("div");
      bar.className = "fu-item__bar";
      var fill = document.createElement("div");
      fill.className = "fu-item__fill";
      bar.appendChild(fill);
      li.appendChild(bar);

      var pct = 0;
      var stepDelay = reduceMotion ? 30 : 110;
      var timer = setInterval(function () {
        pct = Math.min(100, pct + (reduceMotion ? 100 : 28));
        fill.style.width = pct + "%";
        meta.textContent = pct < 100 ? formatSize(size) + " · " + pct + "%" : formatSize(size) + " · Enviado";
        if (pct >= 100) clearInterval(timer);
      }, stepDelay);
    }

    list.appendChild(li);
    if (cue) {
      cue.textContent = invalidReason
        ? "Arquivo rejeitado (" + name + "): " + invalidReason + "."
        : "Arquivo aceito e em envio simulado: " + name + ".";
    }
  }

  function handleFiles(files) {
    if (!files || !files.length) return;
    Array.prototype.forEach.call(files, function (f) {
      addEntry(f.name, f.size);
    });
  }

  if (drop) {
    ["dragenter", "dragover"].forEach(function (evName) {
      drop.addEventListener(evName, function (ev) {
        ev.preventDefault();
        drop.classList.add("is-over");
      });
    });
    ["dragleave", "drop"].forEach(function (evName) {
      drop.addEventListener(evName, function (ev) {
        ev.preventDefault();
        drop.classList.remove("is-over");
      });
    });
    drop.addEventListener("drop", function (ev) {
      if (ev.dataTransfer && ev.dataTransfer.files) {
        handleFiles(ev.dataTransfer.files);
      }
    });
  }

  if (input) {
    input.addEventListener("change", function () {
      handleFiles(input.files);
      input.value = "";
    });
  }

  if (simValid) {
    simValid.addEventListener("click", function () {
      addEntry("especificacao-lote-412.pdf", 842100);
    });
  }

  if (simInvalid) {
    simInvalid.addEventListener("click", function () {
      addEntry("instalador-desconhecido.exe", 1920400);
    });
  }
})();
