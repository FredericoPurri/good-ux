/* ============================================================
   F05 · Superfícies, Bordas & Elevação (surface-appearance) — etapa 5 do configurador: Superfícies
   Não copiar: os raios e sombras iniciais são os do Ateliê; ajuste para o seu projeto.
   HTML: foundation/index.html#surface-appearance (trecho INÍCIO/FIM F05)
   CSS:  foundation/styles/F05-surface-appearance.css
   Escopo: [data-pattern="surface-appearance"] · 100% file:// (sem módulos, sem fetch)
   Comum: foundation/scripts/00-state.js, 00-kit.js, 00-form.js, 00-preview.js

   O QUE FAZ
   - Raio por família: controle (botão e campo), card, modal e pílula.
   - Espessura de borda e nível de elevação (sombra 0 a 4, valores do antigo palco F05).
   - Amostras de raio, borda e sombra na própria etapa, com os tokens da prévia.
   ============================================================ */
(function () {
  "use strict";
  var F = window.AtelierFoundation;
  if (!F || !F.form) return;
  var C = F.form, E = C.el;
  var samples = null;

  function renderSamples() {
    if (!samples) return;
    var d = F.data();
    var s = d.surface;
    F.preview && F.preview.applyTokens(samples, d, document.documentElement.classList.contains("is-dark") ? "dark" : "light");
    var map = { control: s.radiusControl, card: s.radiusCard, modal: s.radiusModal, pill: s.radiusPill };
    Object.keys(map).forEach(function (k) {
      var n = samples.querySelector('[data-f05-sample="' + k + '"]');
      if (n) n.style.borderRadius = Math.min(map[k], 60) + "px";
    });
    Array.prototype.forEach.call(samples.querySelectorAll("[data-f05-sample]"), function (n) {
      n.style.borderWidth = s.border + "px";
    });
    var card = samples.querySelector('[data-f05-sample="card"]');
    if (card) card.style.boxShadow = F.kit.shadowSet("light")[Math.max(0, Math.min(4, s.elevation))];
  }

  C.register("surface-appearance", {
    paths: ["surface"],
    build: function (mount) {
      mount.appendChild(C.grid([
        C.number({ label: "Raio de botões e campos", path: "surface.radiusControl", min: 0, max: 32, step: 1, unit: "px", digits: 0 }),
        C.number({ label: "Raio de cards", path: "surface.radiusCard", min: 0, max: 48, step: 1, unit: "px", digits: 0 }),
        C.number({ label: "Raio de modais", path: "surface.radiusModal", min: 0, max: 48, step: 1, unit: "px", digits: 0 }),
        C.number({ label: "Raio de pílulas e selos", path: "surface.radiusPill", min: 0, max: 999, step: 1, unit: "px", digits: 0 }),
        C.number({ label: "Espessura da borda", path: "surface.border", min: 0, max: 4, step: 1, unit: "px", digits: 0 }),
        C.segmented({ label: "Elevação (sombra)", path: "surface.elevation", options: [0, 1, 2, 3, 4].map(function (v) { return { value: v, label: String(v) }; }) })
      ]));
      samples = E("div", { class: "f05-samples fd-root" });
      [["control", "Botão / campo"], ["card", "Card"], ["modal", "Modal"], ["pill", "Pílula"]].forEach(function (r) {
        samples.appendChild(E("span", { class: "f05-sample", "data-f05-sample": r[0], text: r[1] }));
      });
      mount.appendChild(samples);
    },
    refresh: renderSamples
  });
})();
