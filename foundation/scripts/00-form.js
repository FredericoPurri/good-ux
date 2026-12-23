/* ============================================================
   00 · Foundation · Controles do formulário e ciclo do configurador (00-form)
   Arquivos comuns do configurador Foundation: foundation/scripts/00-*.js e foundation/styles/00-*.css.
   Escopo: foundation/index.html · 100% file:// (sem módulos, sem fetch).

   O QUE FAZ
   - Cria os controles das etapas (cor com seletor + hexadecimal, número com valor visível,
     lista, texto, área de texto, escolha em botões) e os liga ao estado da foundation ativa.
   - Cada etapa F01–F07 registra sua montagem com AtelierFoundation.form.register(pattern, {...}).
   - Barra de foundations salvas: criar, renomear, duplicar, excluir (com confirmação) e trocar.
   - "Restaurar esta etapa" volta só os campos daquela etapa à paleta do Ateliê.
   - Mostra aviso visível quando o navegador não deixa salvar no localStorage.

   CUIDADOS
   - Nomes de foundations entram na tela por textContent.
   - Controles guardam o caminho do valor (ex.: "space.btnM") em data-fd-path, usado para redesenhar.
   ============================================================ */
(function () {
  "use strict";
  var F = window.AtelierFoundation;
  if (!F) return;

  var steps = {};
  var uid = 0;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "class") node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return node;
  }
  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }
  function set(obj, path, value) {
    var keys = path.split(".");
    var last = keys.pop();
    var o = keys.reduce(function (acc, k) { return acc[k]; }, obj);
    o[last] = value;
  }
  function nextId(prefix) { uid += 1; return prefix + "-" + uid; }

  var registry = []; /* { node, sync } */

  function unitText(unit) { return unit ? " " + unit : ""; }

  /* Número: controle deslizante + campo numérico, com unidade sempre visível. */
  function number(opts) {
    var id = nextId("fdn");
    var wrap = el("div", { class: "fdc-field" + (opts.wide ? " fdc-field--wide" : "") });
    var label = el("label", { "for": id, class: "fdc-label", text: opts.label });
    var out = el("output", { class: "fdc-value", "for": id });
    var head = el("div", { class: "fdc-field__head" }, [label, out]);
    var range = el("input", { type: "range", id: id, min: opts.min, max: opts.max, step: opts.step || 1, "data-fd-path": opts.path });
    var numIn = el("input", { type: "number", class: "fdc-num", min: opts.min, max: opts.max, step: opts.step || 1, "aria-label": opts.label + " (valor)", inputmode: "decimal" });
    var unit = el("span", { class: "fdc-unit", text: opts.unit || "" });
    var row = el("div", { class: "fdc-field__row" }, [range, numIn, unit]);
    wrap.appendChild(head);
    wrap.appendChild(row);
    if (opts.hint) wrap.appendChild(el("p", { class: "fdc-hint", text: opts.hint }));
    function show(v) {
      out.textContent = F.fmt(v, opts.digits == null ? 2 : opts.digits) + unitText(opts.unit);
      range.value = v;
      if (document.activeElement !== numIn) numIn.value = v;
    }
    function apply(raw) {
      var v = F.num(raw, get(F.data(), opts.path));
      v = Math.max(opts.min, Math.min(opts.max, v));
      set(F.data(), opts.path, v);
      F.commit("value");
    }
    range.addEventListener("input", function () { apply(range.value); });
    numIn.addEventListener("change", function () { apply(numIn.value); numIn.value = get(F.data(), opts.path); });
    registry.push({ node: wrap, sync: function () { show(get(F.data(), opts.path)); } });
    return wrap;
  }

  function select(opts) {
    var id = nextId("fds");
    var wrap = el("div", { class: "fdc-field" });
    wrap.appendChild(el("label", { "for": id, class: "fdc-label", text: opts.label }));
    var sel = el("select", { id: id, class: "fdc-select", "data-fd-path": opts.path });
    opts.options.forEach(function (o) {
      var val = typeof o === "object" ? o.value : o;
      var lab = typeof o === "object" ? o.label : o;
      sel.appendChild(el("option", { value: val, text: lab }));
    });
    wrap.appendChild(sel);
    if (opts.hint) wrap.appendChild(el("p", { class: "fdc-hint", text: opts.hint }));
    sel.addEventListener("change", function () {
      var v = sel.value;
      if (opts.numeric) v = F.num(v, 0);
      set(F.data(), opts.path, v);
      F.commit("value");
    });
    registry.push({ node: wrap, sync: function () {
      var v = String(get(F.data(), opts.path));
      if (!Array.prototype.some.call(sel.options, function (o) { return o.value === v; })) {
        sel.appendChild(el("option", { value: v, text: v }));
      }
      sel.value = v;
    } });
    return wrap;
  }

  function segmented(opts) {
    var wrap = el("div", { class: "fdc-field" });
    var labId = nextId("fdg");
    wrap.appendChild(el("span", { class: "fdc-label", id: labId, text: opts.label }));
    var group = el("div", { class: "fdc-seg", role: "group", "aria-labelledby": labId });
    var btns = opts.options.map(function (o) {
      var b = el("button", { type: "button", class: "fdc-seg__btn", "data-value": o.value, text: o.label, "aria-pressed": "false" });
      b.addEventListener("click", function () { set(F.data(), opts.path, o.value); F.commit("value"); });
      group.appendChild(b);
      return b;
    });
    wrap.appendChild(group);
    registry.push({ node: wrap, sync: function () {
      var v = String(get(F.data(), opts.path));
      btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-value") === v ? "true" : "false"); });
    } });
    return wrap;
  }

  function text(opts) {
    var id = nextId("fdt");
    var wrap = el("div", { class: "fdc-field" + (opts.wide ? " fdc-field--wide" : "") });
    wrap.appendChild(el("label", { "for": id, class: "fdc-label", text: opts.label }));
    var input;
    if (opts.multiline) {
      input = el("textarea", { id: id, class: "fdc-input fdc-input--area", rows: opts.rows || 4, maxlength: opts.max || 1200, "data-fd-path": opts.path });
    } else {
      input = el("input", { type: "text", id: id, class: "fdc-input", maxlength: opts.max || 120, "data-fd-path": opts.path });
    }
    if (opts.placeholder) input.setAttribute("placeholder", opts.placeholder);
    if (opts.list) input.setAttribute("list", opts.list);
    wrap.appendChild(input);
    if (opts.hint) wrap.appendChild(el("p", { class: "fdc-hint", text: opts.hint }));
    input.addEventListener("input", function () {
      var v = input.value;
      if (opts.clean) v = opts.clean(v) || v;
      set(F.data(), opts.path, opts.multiline ? input.value : v);
      F.commit("value");
    });
    registry.push({ node: wrap, sync: function () {
      if (document.activeElement !== input) input.value = get(F.data(), opts.path) || "";
    } });
    return wrap;
  }

  /* Fonte: lista curada + nome digitado. */
  function font(opts) {
    var listId = nextId("fdl");
    var field = text({ label: opts.label, path: opts.path, list: listId, max: 40, hint: "Escolha da lista ou digite o nome de outra fonte." });
    var dl = el("datalist", { id: listId });
    (F.FONTS[opts.kind] || []).forEach(function (f) { dl.appendChild(el("option", { value: f })); });
    field.appendChild(dl);
    var input = field.querySelector("input");
    input.addEventListener("change", function () {
      var clean = F.cleanFontName(input.value) || get(F.DEFAULTS, opts.path);
      input.value = clean;
      set(F.data(), opts.path, clean);
      F.commit("value");
    });
    return field;
  }

  function more(children, label) {
    var d = el("details", { class: "fdc-more" });
    d.appendChild(el("summary", { text: label || "Mais ajustes" }));
    var body = el("div", { class: "fdc-grid" });
    children.forEach(function (c) { body.appendChild(c); });
    d.appendChild(body);
    return d;
  }

  function grid(children) {
    var g = el("div", { class: "fdc-grid" });
    children.forEach(function (c) { g.appendChild(c); });
    return g;
  }

  function syncAll() {
    registry.forEach(function (r) { r.sync(); });
  }

  F.form = {
    el: el, get: get, set: set, number: number, select: select, segmented: segmented, text: text, font: font,
    more: more, grid: grid, syncAll: syncAll, registry: registry,
    register: function (pattern, def) { steps[pattern] = def; }
  };

  /* ---------- restauração por etapa ---------- */
  function restoreStep(pattern) {
    var def = steps[pattern];
    if (!def || !def.paths) return;
    var d = F.data();
    def.paths.forEach(function (p) { set(d, p, F.clone(get(F.DEFAULTS, p))); });
    if (def.afterRestore) def.afterRestore(d);
    F.commit("restore");
  }

  /* ---------- barra de foundations ---------- */
  function setupManager() {
    var box = document.querySelector("[data-fd-manager]");
    if (!box) return;
    var sel = box.querySelector("[data-fd-list]");
    var status = box.querySelector("[data-fd-save-status]");
    var warn = document.querySelector("[data-fd-storage-warning]");
    var panel = box.querySelector("[data-fd-name-panel]");
    var nameInput = box.querySelector("[data-fd-name-input]");
    var nameLabel = box.querySelector("[data-fd-name-label]");
    var confirmBox = box.querySelector("[data-fd-delete-confirm]");
    var confirmText = box.querySelector("[data-fd-delete-text]");
    var mode = null;

    function say(msg) { if (status) status.textContent = msg; }

    function fillList() {
      while (sel.firstChild) sel.removeChild(sel.firstChild);
      F.store.list.forEach(function (f) {
        var o = el("option", { value: f.id });
        o.textContent = f.name;
        sel.appendChild(o);
      });
      sel.value = F.store.activeId;
    }
    function closePanels() { panel.hidden = true; confirmBox.hidden = true; mode = null; }

    function uniqueName(base) {
      var name = base, i = 2;
      while (F.store.list.some(function (f) { return f.name === name; })) { name = base + " " + i; i += 1; }
      return name;
    }

    sel.addEventListener("change", function () {
      F.store.activeId = sel.value;
      closePanels();
      F.commit("switch");
      say("Foundation «" + F.active().name + "» aberta.");
    });
    box.querySelector("[data-fd-new]").addEventListener("click", function () {
      mode = "new"; confirmBox.hidden = true; panel.hidden = false;
      nameLabel.textContent = "Nome da nova foundation";
      nameInput.value = uniqueName("Nova foundation");
      nameInput.focus(); nameInput.select();
    });
    box.querySelector("[data-fd-rename]").addEventListener("click", function () {
      mode = "rename"; confirmBox.hidden = true; panel.hidden = false;
      nameLabel.textContent = "Novo nome";
      nameInput.value = F.active().name;
      nameInput.focus(); nameInput.select();
    });
    box.querySelector("[data-fd-duplicate]").addEventListener("click", function () {
      var copy = F.newFoundation(uniqueName(F.active().name + " (cópia)"), F.data());
      F.store.list.push(copy);
      F.store.activeId = copy.id;
      closePanels();
      F.commit("duplicate");
      say("Foundation duplicada como «" + copy.name + "».");
    });
    box.querySelector("[data-fd-delete]").addEventListener("click", function () {
      panel.hidden = true;
      confirmBox.hidden = false;
      confirmText.textContent = "";
      confirmText.appendChild(document.createTextNode("Excluir a foundation «"));
      var b = document.createElement("strong"); b.textContent = F.active().name;
      confirmText.appendChild(b);
      confirmText.appendChild(document.createTextNode("»? Não dá para desfazer."));
      confirmBox.querySelector("[data-fd-delete-yes]").focus();
    });
    confirmBox.querySelector("[data-fd-delete-no]").addEventListener("click", function () { closePanels(); say("Exclusão cancelada."); });
    confirmBox.querySelector("[data-fd-delete-yes]").addEventListener("click", function () {
      var gone = F.active();
      F.store.list = F.store.list.filter(function (f) { return f.id !== gone.id; });
      if (!F.store.list.length) F.store.list.push(F.newFoundation("Ateliê"));
      F.store.activeId = F.store.list[0].id;
      closePanels();
      F.commit("delete");
      say("Foundation «" + gone.name + "» excluída.");
    });
    function confirmName() {
      var name = nameInput.value.replace(/\s+/g, " ").trim().slice(0, 80);
      if (!name) { nameInput.focus(); say("Digite um nome."); return; }
      if (mode === "new") {
        var f = F.newFoundation(name);
        f.data.identity.project = name;
        f.data.identity.description = "";
        F.store.list.push(f);
        F.store.activeId = f.id;
        closePanels();
        F.commit("new");
        say("Foundation «" + name + "» criada com a paleta do Ateliê.");
      } else if (mode === "rename") {
        var cur = F.active();
        /* O nome do projeto acompanha enquanto for igual ao da foundation. */
        if (cur.data.identity.project === cur.name) cur.data.identity.project = name;
        cur.name = name;
        closePanels();
        F.commit("rename");
        say("Foundation renomeada para «" + name + "».");
      }
    }
    box.querySelector("[data-fd-name-ok]").addEventListener("click", confirmName);
    box.querySelector("[data-fd-name-cancel]").addEventListener("click", function () { closePanels(); });
    nameInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); confirmName(); }
      if (e.key === "Escape") { closePanels(); }
    });

    F.subscribe(function () {
      fillList();
      if (warn) warn.hidden = F.storageOk();
    });
    fillList();
    if (warn) warn.hidden = F.storageOk();
  }

  function boot() {
    /* monta as etapas */
    Object.keys(steps).forEach(function (pattern) {
      var root = document.querySelector('[data-pattern="' + pattern + '"]');
      if (!root) return;
      var mount = root.querySelector("[data-fd-step]");
      if (mount && steps[pattern].build) steps[pattern].build(mount, root);
      var reset = root.querySelector("[data-fd-reset]");
      if (reset) reset.addEventListener("click", function () {
        restoreStep(pattern);
        var st = root.querySelector("[data-fd-reset-status]");
        if (st) st.textContent = "Etapa restaurada para a paleta do Ateliê.";
      });
    });
    setupManager();
    if (F.preview) F.preview.mount();
    F.subscribe(function (reason) {
      syncAll();
      Object.keys(steps).forEach(function (p) { if (steps[p].refresh) steps[p].refresh(reason); });
      if (F.preview) F.preview.render();
    });
    syncAll();
    Object.keys(steps).forEach(function (p) { if (steps[p].refresh) steps[p].refresh("init"); });
    if (F.preview) F.preview.render();
  }

  if (document.readyState !== "complete") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
