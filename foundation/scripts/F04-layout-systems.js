/* ============================================================
   F04 · Grids, Flex & Containers (layout-systems) — etapa 4 do configurador: Grids
   Não copiar: os breakpoints iniciais (390, 768, 1200) são os do Ateliê; ajuste para o seu projeto.
   HTML: foundation/index.html#layout-systems (trecho INÍCIO/FIM F04)
   CSS:  foundation/styles/F04-layout-systems.css
   Escopo: [data-pattern="layout-systems"] · 100% file:// (sem módulos, sem fetch)
   Comum: foundation/scripts/00-state.js, 00-kit.js, 00-form.js, 00-preview.js

   O QUE FAZ
   - Largura máxima do container, colunas, espaço entre colunas e margem lateral.
   - Breakpoints pequeno, médio e grande, que decidem quando a prévia empilha hero e cards.
   - Desenha a grade de colunas com o espaço entre elas.
   ============================================================ */
(function () {
  "use strict";
  var F = window.AtelierFoundation;
  if (!F || !F.form) return;
  var C = F.form, E = C.el;
  var gridBox = null;

  function renderGrid() {
    if (!gridBox) return;
    var g = F.data().grid;
    while (gridBox.firstChild) gridBox.removeChild(gridBox.firstChild);
    gridBox.style.gap = Math.max(1, Math.min(g.gutter / 2, 20)) + "px";
    gridBox.style.padding = "8px " + Math.min(g.margin, 48) + "px";
    for (var i = 0; i < g.columns; i += 1) gridBox.appendChild(E("span", { class: "f04-grid__col" }));
    var info = document.querySelector("[data-f04-info]");
    if (info) info.textContent = g.columns + " colunas · espaço " + g.gutter + " px · margem " + g.margin + " px · container até " + g.container + " px";
  }

  C.register("layout-systems", {
    paths: ["grid"],
    build: function (mount) {
      mount.appendChild(C.grid([
        C.number({ label: "Largura máxima do container", path: "grid.container", min: 720, max: 1920, step: 20, unit: "px", digits: 0 }),
        C.number({ label: "Colunas", path: "grid.columns", min: 2, max: 16, step: 1, digits: 0 }),
        C.number({ label: "Espaço entre colunas", path: "grid.gutter", min: 0, max: 64, step: 2, unit: "px", digits: 0 }),
        C.number({ label: "Margem lateral", path: "grid.margin", min: 0, max: 96, step: 2, unit: "px", digits: 0 })
      ]));
      var demo = E("div", { class: "f04-grid" });
      demo.appendChild(E("h3", { class: "fdc-subtitle", text: "Grade" }));
      demo.appendChild(E("p", { class: "fdc-hint", "data-f04-info": "" }));
      gridBox = E("div", { class: "f04-grid__box", "aria-hidden": "true" });
      demo.appendChild(gridBox);
      mount.appendChild(demo);
      mount.appendChild(C.more([
        C.number({ label: "Breakpoint pequeno (celular)", path: "grid.bpSm", min: 320, max: 600, step: 10, unit: "px", digits: 0 }),
        C.number({ label: "Breakpoint médio (tablet)", path: "grid.bpMd", min: 600, max: 1100, step: 8, unit: "px", digits: 0 }),
        C.number({ label: "Breakpoint grande (desktop)", path: "grid.bpLg", min: 960, max: 1920, step: 20, unit: "px", digits: 0 })
      ], "Mais ajustes: breakpoints"));
    },
    refresh: renderGrid
  });
})();
