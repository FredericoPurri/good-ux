/* ============================================================
   F01 · Paletas & Escalas (color-palettes) — etapa 1 do configurador: Cores
   Não copiar: a paleta inicial é a do Ateliê; a foundation gerada usa os valores que você escolher aqui.
   HTML: foundation/index.html#color-palettes (trecho INÍCIO/FIM F01)
   CSS:  foundation/styles/F01-color-palettes.css
   Escopo: [data-pattern="color-palettes"] · 100% file:// (sem módulos, sem fetch)
   Comum: foundation/scripts/00-state.js, 00-kit.js, 00-form.js, 00-preview.js

   O QUE FAZ
   - Um campo por papel de cor, com valor no claro e no escuro: seletor de cor + hexadecimal validado.
   - O escuro é sugerido a partir do claro. O escuro inicial do Ateliê vale até você mudar o claro daquele
     papel. O escuro editado à mão não é sobrescrito; "Voltar à sugestão" destrava e recalcula.
   - Contraste WCAG dos pares principais nos dois modos, com aviso quando algum reprova.

   ESTADOS
   - Hexadecimal inválido: mensagem abaixo do campo, aria-invalid="true", último valor válido mantido.
   - Escuro mudado à mão: selo discreto "ajustado à mão". O escuro inicial do Ateliê fica travado sem selo.
     "Voltar à sugestão" aparece enquanto o escuro está travado.
   - Contraste: "passa" ou "reprova", sempre com texto, não só cor.
   ============================================================ */
(function () {
  "use strict";
  var F = window.AtelierFoundation;
  if (!F || !F.form) return;
  var E = F.form.el;

  var ESSENTIAL = ["primary", "secondary", "tertiary", "bg", "surface", "text"];
  var rows = [];
  var contrastBox = null;

  function roleInfo(key) {
    for (var i = 0; i < F.COLOR_ROLES.length; i += 1) if (F.COLOR_ROLES[i].key === key) return F.COLOR_ROLES[i];
  }

  function colorInput(role, mode, labelText) {
    var id = "fd-c-" + mode + "-" + role;
    var wrap = E("div", { class: "f01-color" });
    var pick = E("input", { type: "color", id: id + "-pick", class: "f01-color__pick", "aria-label": "Seletor: " + labelText });
    var hex = E("input", { type: "text", id: id, class: "f01-color__hex", spellcheck: "false", maxlength: "7", autocomplete: "off", "aria-describedby": id + "-err" });
    var err = E("p", { class: "f01-err", id: id + "-err", hidden: "" , text: "Use hexadecimal #rgb ou #rrggbb." });
    var lab = E("label", { class: "f01-color__mode", "for": id, text: mode === "light" ? "Claro" : "Escuro" });
    wrap.appendChild(lab);
    wrap.appendChild(E("div", { class: "f01-color__inputs" }, [pick, hex]));
    wrap.appendChild(err);

    function current() { return F.data().colors[mode][role]; }
    function showError(on) {
      err.hidden = !on;
      hex.setAttribute("aria-invalid", on ? "true" : "false");
    }
    pick.addEventListener("input", function () {
      F.data().colors[mode][role] = pick.value.toLowerCase();
      if (mode === "dark") { F.data().colors.darkLocked[role] = true; manual(role, true); }
      else lightChanged(role);
      showError(false);
      F.commit("color");
    });
    hex.addEventListener("input", function () {
      var v = F.normalizeHex(hex.value);
      if (!v) {
        if (hex.value.trim().length >= 4) showError(true);
        return;
      }
      showError(false);
      F.data().colors[mode][role] = v;
      if (mode === "dark") { F.data().colors.darkLocked[role] = true; manual(role, true); }
      else lightChanged(role);
      F.commit("color");
    });
    hex.addEventListener("blur", function () {
      var v = F.normalizeHex(hex.value);
      if (v) { hex.value = v; showError(false); }
      else { showError(true); }
    });
    return {
      node: wrap,
      sync: function () {
        var v = current();
        pick.value = v;
        if (document.activeElement !== hex || F.normalizeHex(hex.value) === v) {
          if (document.activeElement !== hex) { hex.value = v; showError(false); }
          else if (F.normalizeHex(hex.value)) hex.value = v;
        }
      }
    };
  }

  /* Mudou o claro: o escuro do mesmo papel volta a seguir a sugestão, salvo se foi ajustado à mão. */
  function lightChanged(role) {
    var c = F.data().colors;
    if (!(c.darkManual && c.darkManual[role])) c.darkLocked[role] = false;
    F.refreshDarkSuggestion(F.data());
  }

  function manual(role, on) {
    var m = F.data().colors.darkManual;
    if (!m || typeof m !== "object") { m = {}; F.data().colors.darkManual = m; }
    if (on) m[role] = true; else delete m[role];
  }

  function colorRow(role) {
    var info = roleInfo(role);
    var row = E("div", { class: "f01-row", "data-role": role });
    var head = E("div", { class: "f01-row__head" }, [
      E("strong", { class: "f01-row__name", text: info.label }),
      E("span", { class: "f01-row__use", text: info.use })
    ]);
    var light = colorInput(role, "light", info.label + ", modo claro");
    var dark = colorInput(role, "dark", info.label + ", modo escuro");
    var badge = E("span", { class: "f01-badge" });
    var back = E("button", { type: "button", class: "f01-link-btn", text: "Voltar à sugestão" });
    back.addEventListener("click", function () {
      var d = F.data();
      d.colors.darkLocked[role] = false;
      manual(role, false);
      d.colors.dark[role] = F.suggestDark(role, d.colors.light[role], d.colors.dark);
      F.refreshDarkSuggestion(d);
      F.commit("color");
    });
    var darkWrap = E("div", { class: "f01-dark" }, [dark.node, E("div", { class: "f01-dark__meta" }, [badge, back])]);
    row.appendChild(head);
    row.appendChild(E("div", { class: "f01-row__modes" }, [light.node, darkWrap]));
    rows.push({
      sync: function () {
        light.sync(); dark.sync();
        var c = F.data().colors;
        var locked = !!c.darkLocked[role];
        var isManual = !!(c.darkManual && c.darkManual[role]);
        badge.hidden = !isManual;
        badge.textContent = "ajustado à mão";
        badge.classList.toggle("is-manual", isManual);
        back.hidden = !locked;
      }
    });
    return row;
  }

  function ratioText(v) { return F.fmt(Math.floor(v * 100) / 100, 2) + ":1"; }

  function renderContrast() {
    if (!contrastBox) return;
    while (contrastBox.firstChild) contrastBox.removeChild(contrastBox.firstChild);
    var fails = 0;
    ["light", "dark"].forEach(function (mode) {
      var col = E("div", { class: "f01-contrast__col" });
      col.appendChild(E("h4", { class: "f01-contrast__mode", text: mode === "light" ? "Modo claro" : "Modo escuro" }));
      var ul = E("ul", { class: "f01-contrast__list" });
      F.contrastReport(F.data().colors, mode).forEach(function (c) {
        var li = E("li", { class: "f01-contrast__item" + (c.pass ? "" : " is-fail") });
        var sw = E("span", { class: "f01-contrast__sample", "aria-hidden": "true", text: "Aa" });
        sw.style.color = F.data().colors[mode][c.fg];
        sw.style.background = F.data().colors[mode][c.bg];
        li.appendChild(sw);
        li.appendChild(E("span", { class: "f01-contrast__label", text: c.label }));
        li.appendChild(E("span", { class: "f01-contrast__ratio", text: ratioText(c.ratio) }));
        var state = c.min < 3 ? "informativo" : c.pass ? "passa" : "reprova";
        if (!c.pass && c.min >= 4.5) fails += 1;
        li.appendChild(E("span", { class: "f01-contrast__state" + (state === "reprova" ? " is-fail" : ""), text: state }));
        ul.appendChild(li);
      });
      col.appendChild(ul);
      contrastBox.appendChild(col);
    });
    var summary = document.querySelector("[data-f01-contrast-summary]");
    if (summary) {
      summary.textContent = fails
        ? "Atenção: " + fails + (fails === 1 ? " par de texto reprova" : " pares de texto reprovam") + " no contraste mínimo de 4,5:1. O arquivo final registra isso."
        : "Todos os pares de texto passam em 4,5:1 nos dois modos.";
      summary.classList.toggle("is-fail", fails > 0);
    }
  }

  F.form.register("color-palettes", {
    paths: ["colors"],
    build: function (mount) {
      var main = E("div", { class: "f01-rows" });
      var extra = [];
      F.COLOR_ROLES.forEach(function (r) {
        if (ESSENTIAL.indexOf(r.key) !== -1) main.appendChild(colorRow(r.key));
        else extra.push(colorRow(r.key));
      });
      mount.appendChild(main);
      mount.appendChild(F.form.more(extra, "Mais ajustes: superfícies, textos, linhas, estados e texto sobre as cores"));
      var box = E("section", { class: "f01-contrast", "aria-labelledby": "f01-contrast-title" });
      box.appendChild(E("h3", { class: "f01-contrast__title", id: "f01-contrast-title", text: "Contraste WCAG" }));
      box.appendChild(E("p", { class: "f01-contrast__summary", "data-f01-contrast-summary": "", role: "status" }));
      contrastBox = E("div", { class: "f01-contrast__grid" });
      box.appendChild(contrastBox);
      mount.appendChild(box);
    },
    refresh: function () {
      rows.forEach(function (r) { r.sync(); });
      renderContrast();
    }
  });
})();
