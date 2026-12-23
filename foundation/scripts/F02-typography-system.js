/* ============================================================
   F02 · Sistema Tipográfico (typography-system) — etapa 2 do configurador: Tipografia
   Não copiar: as fontes iniciais (Fraunces, Outfit, Cascadia Code) são as do Ateliê; use as do seu projeto.
   HTML: foundation/index.html#typography-system (trecho INÍCIO/FIM F02)
   CSS:  foundation/styles/F02-typography-system.css
   Escopo: [data-pattern="typography-system"] · 100% file:// (sem módulos, sem fetch)
   Comum: foundation/scripts/00-state.js, 00-kit.js, 00-form.js, 00-preview.js

   O QUE FAZ
   - Fonte de título, de texto e mono (lista curada ou nome digitado), tamanho base e razão da escala.
   - Em "Mais ajustes": pesos, altura de linha, espaço entre letras e caixa de rótulos e botões.
   - Mostra a escala calculada (base × razão^passo) com os tamanhos em px.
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
    var ts = F.kit.typeScale(F.data());
    [["Display", "display"], ["H1", "h1"], ["H2", "h2"], ["H3", "h3"], ["H4", "h4"], ["H5", "h5"], ["Texto", "base"], ["Pequeno", "sm"]].forEach(function (r) {
      var li = E("li", { class: "f02-scale__item" });
      var sample = E("span", { class: "f02-scale__sample", text: r[0] });
      sample.style.fontSize = Math.min(ts[r[1]], 44) + "px";
      li.appendChild(sample);
      li.appendChild(E("span", { class: "f02-scale__size", text: F.fmt(ts[r[1]], 1) + " px" }));
      scaleBox.appendChild(li);
    });
  }

  C.register("typography-system", {
    paths: ["type"],
    build: function (mount) {
      mount.appendChild(C.grid([
        C.font({ label: "Fonte dos títulos", path: "type.fontHeading", kind: "heading" }),
        C.font({ label: "Fonte do texto", path: "type.fontBody", kind: "body" }),
        C.font({ label: "Fonte mono (código)", path: "type.fontMono", kind: "mono" }),
        C.number({ label: "Tamanho base do texto", path: "type.base", min: 12, max: 22, step: 1, unit: "px", digits: 0 }),
        C.select({ label: "Razão da escala", path: "type.ratio", numeric: true, options: [
          { value: 1.125, label: "1,125 · segunda maior" }, { value: 1.2, label: "1,200 · terça menor" },
          { value: 1.25, label: "1,250 · terça maior" }, { value: 1.333, label: "1,333 · quarta justa" },
          { value: 1.414, label: "1,414 · quarta aumentada" }, { value: 1.5, label: "1,500 · quinta justa" }
        ] })
      ]));
      var scale = E("div", { class: "f02-scale" });
      scale.appendChild(E("h3", { class: "fdc-subtitle", text: "Escala calculada" }));
      scaleBox = E("ul", { class: "f02-scale__list" });
      scale.appendChild(scaleBox);
      mount.appendChild(scale);
      mount.appendChild(C.more([
        C.number({ label: "Peso dos títulos", path: "type.weightHeading", min: 300, max: 800, step: 10, digits: 0 }),
        C.number({ label: "Peso do texto", path: "type.weightBody", min: 300, max: 700, step: 10, digits: 0 }),
        C.number({ label: "Peso de destaque (botões, rótulos)", path: "type.weightStrong", min: 400, max: 800, step: 10, digits: 0 }),
        C.number({ label: "Altura de linha dos títulos", path: "type.lhHeading", min: 0.9, max: 1.6, step: 0.05 }),
        C.number({ label: "Altura de linha do texto", path: "type.lhBody", min: 1.2, max: 2, step: 0.05 }),
        C.number({ label: "Espaço entre letras dos títulos", path: "type.trackingHeading", min: -0.05, max: 0.1, step: 0.005, unit: "em", digits: 3 }),
        C.number({ label: "Espaço entre letras dos rótulos", path: "type.trackingLabel", min: 0, max: 0.3, step: 0.01, unit: "em" }),
        C.segmented({ label: "Caixa dos rótulos", path: "type.labelCase", options: [{ value: "uppercase", label: "MAIÚSCULAS" }, { value: "none", label: "Como escrito" }] }),
        C.segmented({ label: "Caixa dos botões", path: "type.buttonCase", options: [{ value: "none", label: "Como escrito" }, { value: "uppercase", label: "MAIÚSCULAS" }] })
      ]));
    },
    refresh: renderScale
  });
})();
