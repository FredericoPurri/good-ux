/* ============================================================
   ATELIER · APPLICATION A2 — Controles & Formulários (A2-01 .. A2-05)
   Scripts 100% isolados por [data-pattern="<id>"], sem chamadas de rede, sem ES Modules.
   ============================================================ */

/* --- A2-01 · Buttons & Button Groups --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="buttons-groups"]');
  if (!root) return;

  var cue = root.querySelector("[data-bg-cue]");
  var loadBtn = root.querySelector("[data-bg-loading]");
  var toolbar = root.querySelector('[role="toolbar"]');
  var segs = toolbar ? Array.prototype.slice.call(toolbar.querySelectorAll("[data-bg-seg]")) : [];

  function announce(msg) {
    if (cue) cue.textContent = msg;
  }

  root.querySelectorAll("[data-bg-action]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      announce("Ação acionada: " + btn.getAttribute("data-bg-action") + ".");
    });
  });

  if (loadBtn) {
    loadBtn.addEventListener("click", function () {
      var loading = loadBtn.classList.toggle("is-loading");
      loadBtn.setAttribute("aria-busy", loading ? "true" : "false");
      var label = loadBtn.querySelector("[data-bg-loading-label]");
      if (label) label.textContent = loading ? "Salvando..." : "Salvar alterações";
      announce(loading ? "Botão em estado de carregamento (aria-busy=true)." : "Carregamento concluído.");
    });
  }

  if (toolbar && segs.length) {
    function activateSeg(btn) {
      segs.forEach(function (item) {
        var on = item === btn;
        item.setAttribute("aria-pressed", on ? "true" : "false");
        item.tabIndex = on ? 0 : -1;
      });
      announce("Alinhamento/visão ativa na barra: " + btn.textContent.trim() + ".");
    }

    segs.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        activateSeg(btn);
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
          activateSeg(segs[next]);
        }
      });
    });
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

  function syncParent() {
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
    announce("Permissões selecionadas: " + checkedCount + " de " + childBoxes.length + (parentBox.indeterminate ? " (estado indeterminado)." : "."));
  }

  if (parentBox) {
    parentBox.addEventListener("change", function () {
      var target = parentBox.checked;
      childBoxes.forEach(function (b) { b.checked = target; });
      syncParent();
    });
  }

  childBoxes.forEach(function (b) {
    b.addEventListener("change", syncParent);
  });

  // Inicializa estado indeterminado real (2 de 3 marcados no HTML)
  syncParent();

  radios.forEach(function (r) {
    r.addEventListener("change", function () {
      if (r.checked) announce("Plano selecionado: " + r.value + ".");
    });
  });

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
  var cpfInput = root.querySelector("[data-fm-cpf]");
  var phoneInput = root.querySelector("[data-fm-phone]");
  var moneyInput = root.querySelector("[data-fm-money]");
  var notesInput = root.querySelector("[data-fm-notes]");
  var counter = root.querySelector("[data-fm-counter]");
  var stateBtns = Array.prototype.slice.call(root.querySelectorAll("[data-fm-demo-state]"));
  var cpfField = cpfInput ? cpfInput.closest(".fm-field") : null;
  var cpfHelp = root.querySelector("[data-fm-cpf-help]");

  function digits(str) {
    return String(str || "").replace(/D/g, "");
  }

  function formatCPF(raw) {
    var d = digits(raw).slice(0, 11);
    if (d.length <= 3) return d;
    if (d.length <= 6) return d.slice(0, 3) + "." + d.slice(3);
    if (d.length <= 9) return d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6);
    return d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6, 9) + "-" + d.slice(9);
  }

  function formatPhone(raw) {
    var d = digits(raw).slice(0, 11);
    if (!d) return "";
    if (d.length <= 2) return "(" + d;
    if (d.length <= 7) return "(" + d.slice(0, 2) + ") " + d.slice(2);
    return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
  }

  function formatMoney(raw) {
    var d = digits(raw).slice(0, 9);
    if (!d) return "R$ 0,00";
    var num = parseInt(d, 10) / 100;
    var parts = num.toFixed(2).split(".");
    var intPart = parts[0].replace(/B(?=(d{3})+(?!d))/g, ".");
    return "R$ " + intPart + "," + parts[1];
  }

  function applyCpfState(mode) {
    if (!cpfField || !cpfInput || !cpfHelp) return;
    cpfField.classList.remove("is-focus", "is-error", "is-success");
    cpfInput.removeAttribute("aria-invalid");
    if (mode === "focus") {
      cpfField.classList.add("is-focus");
      cpfHelp.textContent = "Digite apenas números; a pontuação é inserida automaticamente.";
    } else if (mode === "error") {
      cpfField.classList.add("is-error");
      cpfInput.setAttribute("aria-invalid", "true");
      cpfHelp.textContent = "CPF incompleto: informe os 11 dígitos no formato 000.000.000-00.";
    } else if (mode === "success") {
      cpfField.classList.add("is-success");
      cpfHelp.textContent = "CPF com 11 dígitos validado e pronto para envio.";
    } else {
      cpfHelp.textContent = "Formato esperado: 000.000.000-00.";
    }
    stateBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-fm-demo-state") === mode ? "true" : "false");
    });
    if (cue) cue.textContent = "Estado de validação do CPF: " + mode + ".";
  }

  if (cpfInput) {
    cpfInput.addEventListener("input", function () {
      cpfInput.value = formatCPF(cpfInput.value);
      var len = digits(cpfInput.value).length;
      if (len === 0) applyCpfState("neutral");
      else if (len < 11) applyCpfState("error");
      else applyCpfState("success");
    });
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      phoneInput.value = formatPhone(phoneInput.value);
      if (cue) cue.textContent = "Telefone formatado: " + (phoneInput.value || "vazio") + ".";
    });
  }

  if (moneyInput) {
    moneyInput.addEventListener("input", function () {
      moneyInput.value = formatMoney(moneyInput.value);
      if (cue) cue.textContent = "Valor monetário formatado: " + moneyInput.value + ".";
    });
  }

  if (notesInput && counter) {
    var maxLen = Number(notesInput.getAttribute("maxlength")) || 160;
    notesInput.addEventListener("input", function () {
      counter.textContent = notesInput.value.length + "/" + maxLen;
    });
  }

  stateBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-fm-demo-state") || "neutral";
      if (mode === "success" && cpfInput && digits(cpfInput.value).length < 11) {
        cpfInput.value = "123.456.789-01";
      } else if (mode === "error" && cpfInput && digits(cpfInput.value).length === 11) {
        cpfInput.value = "123.456";
      }
      applyCpfState(mode);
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
  var inds = Array.prototype.slice.call(root.querySelectorAll("[data-ms-ind]"));
  var bar = root.querySelector("[data-ms-bar]");
  var prevBtn = root.querySelector("[data-ms-prev]");
  var nextBtn = root.querySelector("[data-ms-next]");
  var submitBtn = root.querySelector("[data-ms-submit]");
  var doneBox = root.querySelector("[data-ms-done]");
  var resetBtn = root.querySelector("[data-ms-reset]");
  var actionsRow = root.querySelector("[data-ms-actions]");
  var errBox = root.querySelector("[data-ms-err]");
  var cue = root.querySelector("[data-ms-cue]");

  var nameIn = root.querySelector("[data-ms-name]");
  var emailIn = root.querySelector("[data-ms-email]");
  var teamIn = root.querySelector("[data-ms-team]");
  var roleIn = root.querySelector("[data-ms-role]");

  function updateSummary() {
    var map = {
      name: nameIn ? nameIn.value.trim() : "",
      email: emailIn ? emailIn.value.trim() : "",
      team: teamIn ? teamIn.value.trim() : "",
      role: roleIn ? roleIn.value : ""
    };
    Object.keys(map).forEach(function (k) {
      var el = root.querySelector('[data-ms-out="' + k + '"]');
      if (el) el.textContent = map[k] || "—";
    });
  }

  function render() {
    panes.forEach(function (p) {
      var pNum = Number(p.getAttribute("data-ms-pane"));
      p.hidden = pNum !== step;
    });
    inds.forEach(function (ind) {
      var iNum = Number(ind.getAttribute("data-ms-ind"));
      ind.classList.toggle("is-active", iNum === step);
      ind.classList.toggle("is-done", iNum < step);
      if (iNum === step) ind.setAttribute("aria-current", "step");
      else ind.removeAttribute("aria-current");
    });
    if (bar) bar.style.width = ((step / total) * 100) + "%";
    if (prevBtn) prevBtn.disabled = step === 1;
    if (nextBtn) nextBtn.hidden = step === total;
    if (submitBtn) submitBtn.hidden = step !== total;
    if (step === total) updateSummary();
    if (cue) cue.textContent = "Etapa " + step + " de " + total + ".";
  }

  function validateStep(n) {
    if (errBox) errBox.textContent = "";
    [nameIn, emailIn, teamIn].forEach(function (el) {
      if (el) el.removeAttribute("aria-invalid");
    });
    if (n === 1) {
      if (!nameIn || !nameIn.value.trim()) {
        if (nameIn) { nameIn.setAttribute("aria-invalid", "true"); nameIn.focus(); }
        if (errBox) errBox.textContent = "Informe seu nome completo para avançar.";
        return false;
      }
      var mail = emailIn ? emailIn.value.trim() : "";
      if (!mail || mail.indexOf("@") === -1 || mail.indexOf(".") === -1) {
        if (emailIn) { emailIn.setAttribute("aria-invalid", "true"); emailIn.focus(); }
        if (errBox) errBox.textContent = "Informe um e-mail válido para avançar.";
        return false;
      }
    }
    if (n === 2) {
      if (!teamIn || !teamIn.value.trim()) {
        if (teamIn) { teamIn.setAttribute("aria-invalid", "true"); teamIn.focus(); }
        if (errBox) errBox.textContent = "Informe o nome da equipe ou projeto.";
        return false;
      }
    }
    return true;
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      if (!validateStep(step)) return;
      if (step < total) {
        step += 1;
        render();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      if (errBox) errBox.textContent = "";
      if (step > 1) {
        step -= 1;
        render();
      }
    });
  }

  if (submitBtn) {
    submitBtn.addEventListener("click", function () {
      updateSummary();
      panes.forEach(function (p) { p.hidden = true; });
      if (actionsRow) actionsRow.hidden = true;
      if (doneBox) doneBox.hidden = false;
      inds.forEach(function (ind) {
        ind.classList.remove("is-active");
        ind.classList.add("is-done");
        ind.removeAttribute("aria-current");
      });
      if (bar) bar.style.width = "100%";
      if (cue) cue.textContent = "Cadastro multi-etapas confirmado com sucesso.";
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      step = 1;
      if (nameIn) nameIn.value = "";
      if (emailIn) emailIn.value = "";
      if (teamIn) teamIn.value = "";
      if (errBox) errBox.textContent = "";
      if (doneBox) doneBox.hidden = true;
      if (actionsRow) actionsRow.hidden = false;
      render();
    });
  }

  render();
})();

/* --- A2-05 · File Upload (Drag & Drop) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="file-upload"]');
  if (!root) return;

  var dropZone = root.querySelector("[data-fu-drop]");
  var fileInput = root.querySelector("[data-fu-input]");
  var listEl = root.querySelector("[data-fu-list]");
  var cue = root.querySelector("[data-fu-cue]");
  var simValid = root.querySelector("[data-fu-sim-valid]");
  var simInvalid = root.querySelector("[data-fu-sim-invalid]");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  var ALLOWED = ["pdf", "png", "jpg", "jpeg", "svg", "csv"];
  var MAX_BYTES = 5 * 1024 * 1024;
  var seq = 0;

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function extOf(name) {
    var parts = String(name || "").toLowerCase().split(".");
    return parts.length > 1 ? parts[parts.length - 1] : "";
  }

  function addEntry(name, size) {
    if (!listEl) return;
    seq += 1;
    var ext = extOf(name);
    var errMsg = "";
    if (ALLOWED.indexOf(ext) === -1) {
      errMsg = "Tipo não permitido (." + (ext || "?") + "). Aceitos: PDF, PNG, JPG, SVG, CSV.";
    } else if (size > MAX_BYTES) {
      errMsg = "Arquivo acima do limite de 5 MB (" + formatSize(size) + ").";
    }

    var li = document.createElement("li");
    li.className = "fu-item" + (errMsg ? " is-error" : "");
    li.setAttribute("data-fu-item", String(seq));

    var info = document.createElement("div");
    var title = document.createElement("div");
    title.className = "fu-item__name";
    title.textContent = name;
    var meta = document.createElement("div");
    meta.className = "fu-item__meta";
    meta.textContent = errMsg ? errMsg : (formatSize(size) + " · Enviando...");
    info.appendChild(title);
    info.appendChild(meta);

    var removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "fu-remove";
    removeBtn.textContent = "Remover";
    removeBtn.setAttribute("aria-label", "Remover " + name);
    removeBtn.addEventListener("click", function () {
      li.remove();
      if (cue) cue.textContent = "Arquivo removido: " + name + ".";
    });

    li.appendChild(info);
    li.appendChild(removeBtn);

    if (!errMsg) {
      var bar = document.createElement("div");
      bar.className = "fu-bar";
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", "100");
      bar.setAttribute("aria-valuenow", "0");
      var fill = document.createElement("div");
      fill.className = "fu-bar__fill";
      bar.appendChild(fill);
      li.appendChild(bar);

      if (reduced.matches) {
        fill.style.width = "100%";
        bar.setAttribute("aria-valuenow", "100");
        li.classList.add("is-done");
        meta.textContent = formatSize(size) + " · Concluído";
      } else {
        var pct = 0;
        var timer = setInterval(function () {
          pct = Math.min(100, pct + 25);
          fill.style.width = pct + "%";
          bar.setAttribute("aria-valuenow", String(pct));
          if (pct >= 100) {
            clearInterval(timer);
            li.classList.add("is-done");
            meta.textContent = formatSize(size) + " · Concluído";
          }
        }, 120);
      }
    }

    listEl.appendChild(li);
    if (cue) cue.textContent = errMsg ? ("Arquivo rejeitado: " + name + " — " + errMsg) : ("Arquivo adicionado: " + name + " (" + formatSize(size) + ").");
  }

  function handleFiles(fileList) {
    if (!fileList || !fileList.length) return;
    for (var i = 0; i < fileList.length; i++) {
      addEntry(fileList[i].name, fileList[i].size);
    }
  }

  if (dropZone) {
    ["dragenter", "dragover"].forEach(function (evName) {
      dropZone.addEventListener(evName, function (ev) {
        ev.preventDefault();
        dropZone.classList.add("is-over");
      });
    });
    ["dragleave", "drop"].forEach(function (evName) {
      dropZone.addEventListener(evName, function (ev) {
        ev.preventDefault();
        dropZone.classList.remove("is-over");
      });
    });
    dropZone.addEventListener("drop", function (ev) {
      if (ev.dataTransfer && ev.dataTransfer.files) {
        handleFiles(ev.dataTransfer.files);
      }
    });
  }

  if (fileInput) {
    fileInput.addEventListener("change", function () {
      handleFiles(fileInput.files);
      fileInput.value = "";
    });
  }

  if (simValid) {
    simValid.addEventListener("click", function () {
      addEntry("especificacao-produto.pdf", 428 * 1024);
    });
  }

  if (simInvalid) {
    simInvalid.addEventListener("click", function () {
      addEntry("backup-completo.exe", 7 * 1024 * 1024);
    });
  }
})();
