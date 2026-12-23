/* ============================================================
   F03 · Espaçamento & Dimensões (spacing-dimensions) — etapa 3 do configurador: Espaçamento
   Não copiar: a escala inicial (base 4 px, densidade padrão) é a do Ateliê; ajuste para o seu projeto.
   HTML: foundation/index.html#spacing-dimensions (trecho INÍCIO/FIM F03)
   CSS:  foundation/styles/F03-spacing-dimensions.css
   Escopo: [data-pattern="spacing-dimensions"] · 100% file:// (sem módulos, sem fetch)
   Comum: foundation/scripts/00-state.js, 00-kit.js, 00-form.js, 00-preview.js

   O QUE FAZ
   - Unidade base e quantidade de passos da escala; altura de botão e de campo (P, M, G).
   - Padding de card e de seção; área mínima de toque.
   - Mostra a escala resultante em barras, já multiplicada pela densidade escolhida em F07.
   ============================================================ */
(function () {
  "use strict";
  var F = window.AtelierFoundation;
  if (!F || !F.form) return;
  var C = F.form, E = C.el;
  var scaleBox = null;

  function renderScale() {
    if (!scaleBox) return;
    while (scaleBox.firstChild) scaleBox.removeChild(scaleBox.firstChild);
    F.kit.spaceScale(F.data()).forEach(function (v, i) {
      var li = E("li", { class: "f03-scale__item" });
      var bar = E("span", { class: "f03-scale__bar", "aria-hidden": "true" });
      bar.style.width = Math.min(v, 160) + "px";
      li.appendChild(E("code", { text: "space-" + (i + 1) }));
      li.appendChild(bar);
      li.appendChild(E("span", { text: F.fmt(v, 1) + " px" }));
      scaleBox.appendChild(li);
    });
  }

  C.register("spacing-dimensions", {
    paths: ["space"],
    build: function (mount) {
      mount.appendChild(C.grid([
        C.segmented({ label: "Unidade base", path: "space.unit", options: [{ value: 4, label: "4 px" }, { value: 8, label: "8 px" }] }),
        C.number({ label: "Passos da escala", path: "space.scaleSteps", min: 4, max: 12, step: 1, digits: 0 }),
        C.number({ label: "Padding do card", path: "space.padCard", min: 8, max: 64, step: 2, unit: "px", digits: 0 }),
        C.number({ label: "Padding vertical da seção", path: "space.padSection", min: 16, max: 160, step: 4, unit: "px", digits: 0 })
      ]));
      var scale = E("div", { class: "f03-scale" });
      scale.appendChild(E("h3", { class: "fdc-subtitle", text: "Escala de espaçamento" }));
      scaleBox = E("ul", { class: "f03-scale__list" });
      scale.appendChild(scaleBox);
      mount.appendChild(scale);
      mount.appendChild(C.more([
        C.number({ label: "Altura do botão pequeno", path: "space.btnS", min: 24, max: 64, step: 2, unit: "px", digits: 0 }),
        C.number({ label: "Altura do botão médio", path: "space.btnM", min: 28, max: 72, step: 2, unit: "px", digits: 0 }),
        C.number({ label: "Altura do botão grande", path: "space.btnL", min: 32, max: 80, step: 2, unit: "px", digits: 0 }),
        C.number({ label: "Altura do campo pequeno", path: "space.fieldS", min: 24, max: 64, step: 2, unit: "px", digits: 0 }),
        C.number({ label: "Altura do campo médio", path: "space.fieldM", min: 28, max: 72, step: 2, unit: "px", digits: 0 }),
        C.number({ label: "Altura do campo grande", path: "space.fieldL", min: 32, max: 80, step: 2, unit: "px", digits: 0 }),
        C.number({ label: "Área mínima de toque", path: "space.touch", min: 24, max: 64, step: 2, unit: "px", digits: 0, hint: "Botões e campos nunca ficam menores que este valor." })
      ], "Mais ajustes: altura de botões e campos e área de toque"));
    },
    refresh: renderScale
  });
})();
