/* ============================================================
   00 · Foundation · Tokens, CSS e marcação das peças (00-kit)
   Arquivos comuns do configurador Foundation: foundation/scripts/00-*.js e foundation/styles/00-*.css.
   Escopo: prévia do configurador e arquivo .md gerado · 100% file:// (sem módulos, sem fetch).

   O QUE FAZ
   - tokens(data): lista única de variáveis CSS (--fd-*) com valor no claro e no escuro.
     A prévia aplica essa lista no elemento da prévia; o .md escreve a mesma lista em :root e no modo escuro.
   - COMPONENT_CSS: regras das peças, escritas só com var(--fd-*). Entram iguais na prévia
     (dentro de @scope (.fd-root)) e no .md (como estão). Por isso prévia e arquivo mostram a mesma coisa.
   - MARKUP: HTML das peças, com o ID da referência do Ateliê de onde cada uma vem.
   - breakpoints: as peças respondem à largura do próprio contêiner (.fd-root), com os limites de F04.

   PEÇAS
   - Website: W1-01 cabeçalho, W1-06 hero, W2-06 cards, W3-01 conversão, W1-05 rodapé.
   - Application: A2-01 botões, A2-03 campos, A2-02 escolha, A2-10 tabela, A2-12 aviso, A1-13 modal.

   CUIDADOS
   - Todo seletor das peças começa por .fd- para não vazar para a casca do Ateliê.
   - Texto do usuário nunca entra no CSS; nome e descrição do projeto entram na marcação por textContent.
   ============================================================ */
(function () {
  "use strict";
  var F = window.AtelierFoundation;
  if (!F) return;

  var DENSITY = {
    compacta: { label: "Compacta", factor: 0.75 },
    padrao: { label: "Padrão", factor: 1 },
    ampla: { label: "Ampla", factor: 1.35 }
  };

  function px(n) { return (Math.round(n * 100) / 100) + "px"; }
  function plain(n) { return String(Math.round(n * 1000) / 1000); }

  function shadowSet(mode) {
    if (mode === "dark") {
      return [
        "none",
        "0 1px 2px rgba(0, 0, 0, 0.5)",
        "0 4px 10px rgba(0, 0, 0, 0.5), 0 1px 2px rgba(0, 0, 0, 0.4)",
        "0 12px 26px rgba(0, 0, 0, 0.55), 0 3px 6px rgba(0, 0, 0, 0.4)",
        "0 26px 50px rgba(0, 0, 0, 0.65), 0 6px 12px rgba(0, 0, 0, 0.45)"
      ];
    }
    return [
      "none",
      "0 1px 2px rgba(28, 23, 20, 0.08)",
      "0 4px 10px rgba(28, 23, 20, 0.08), 0 1px 2px rgba(28, 23, 20, 0.06)",
      "0 12px 26px rgba(28, 23, 20, 0.12), 0 3px 6px rgba(28, 23, 20, 0.06)",
      "0 26px 50px rgba(28, 23, 20, 0.18), 0 6px 12px rgba(28, 23, 20, 0.08)"
    ];
  }

  var COLOR_VAR = {
    primary: "--fd-primary", secondary: "--fd-secondary", tertiary: "--fd-tertiary",
    bg: "--fd-bg", surface: "--fd-surface", surface2: "--fd-surface-2",
    text: "--fd-text", textSoft: "--fd-text-soft", line: "--fd-line",
    success: "--fd-success", warning: "--fd-warning", error: "--fd-error", info: "--fd-info",
    onPrimary: "--fd-on-primary", onSecondary: "--fd-on-secondary", onTertiary: "--fd-on-tertiary"
  };

  function densityFactor(d) { return (DENSITY[d.identity.density] || DENSITY.padrao).factor; }

  /* Escala tipográfica: base × razão^passo. */
  function typeScale(d) {
    var b = d.type.base, r = d.type.ratio;
    return {
      xs: b / r, sm: b / Math.sqrt(r), base: b,
      h6: b, h5: b * r, h4: b * Math.pow(r, 2), h3: b * Math.pow(r, 3), h2: b * Math.pow(r, 4), h1: b * Math.pow(r, 5),
      display: b * Math.pow(r, 6)
    };
  }
  function spaceScale(d) {
    var out = [];
    for (var i = 1; i <= d.space.scaleSteps; i += 1) out.push(d.space.unit * i * densityFactor(d));
    return out;
  }

  /* Devolve [{ name, light, dark, group }]. */
  function tokens(d) {
    var t = [];
    function add(group, name, light, dark) { t.push({ group: group, name: name, light: light, dark: dark == null ? light : dark }); }
    F.COLOR_ROLES.forEach(function (r) {
      add("Cor", COLOR_VAR[r.key], d.colors.light[r.key], d.colors.dark[r.key]);
    });
    var ty = d.type, ts = typeScale(d);
    add("Tipografia", "--fd-font-heading", F.fontStack(ty.fontHeading, "heading"));
    add("Tipografia", "--fd-font-body", F.fontStack(ty.fontBody, "body"));
    add("Tipografia", "--fd-font-mono", F.fontStack(ty.fontMono, "mono"));
    add("Tipografia", "--fd-size-xs", px(ts.xs));
    add("Tipografia", "--fd-size-sm", px(ts.sm));
    add("Tipografia", "--fd-size-base", px(ts.base));
    add("Tipografia", "--fd-size-h6", px(ts.h6));
    add("Tipografia", "--fd-size-h5", px(ts.h5));
    add("Tipografia", "--fd-size-h4", px(ts.h4));
    add("Tipografia", "--fd-size-h3", px(ts.h3));
    add("Tipografia", "--fd-size-h2", px(ts.h2));
    add("Tipografia", "--fd-size-h1", px(ts.h1));
    add("Tipografia", "--fd-size-display", px(ts.display));
    add("Tipografia", "--fd-weight-heading", plain(ty.weightHeading));
    add("Tipografia", "--fd-weight-body", plain(ty.weightBody));
    add("Tipografia", "--fd-weight-strong", plain(ty.weightStrong));
    add("Tipografia", "--fd-leading-heading", plain(ty.lhHeading));
    add("Tipografia", "--fd-leading-body", plain(ty.lhBody));
    add("Tipografia", "--fd-tracking-heading", plain(ty.trackingHeading) + "em");
    add("Tipografia", "--fd-tracking-label", plain(ty.trackingLabel) + "em");
    add("Tipografia", "--fd-case-label", ty.labelCase);
    add("Tipografia", "--fd-case-button", ty.buttonCase);

    var sp = d.space, k = densityFactor(d);
    add("Espaçamento", "--fd-space-unit", px(sp.unit));
    spaceScale(d).forEach(function (v, i) { add("Espaçamento", "--fd-space-" + (i + 1), px(v)); });
    add("Espaçamento", "--fd-density", plain(k));
    add("Espaçamento", "--fd-btn-h-sm", px(sp.btnS));
    add("Espaçamento", "--fd-btn-h-md", px(sp.btnM));
    add("Espaçamento", "--fd-btn-h-lg", px(sp.btnL));
    add("Espaçamento", "--fd-field-h-sm", px(sp.fieldS));
    add("Espaçamento", "--fd-field-h-md", px(sp.fieldM));
    add("Espaçamento", "--fd-field-h-lg", px(sp.fieldL));
    add("Espaçamento", "--fd-pad-card", px(sp.padCard * k));
    add("Espaçamento", "--fd-pad-section", px(sp.padSection * k));
    add("Espaçamento", "--fd-touch-min", px(sp.touch));

    var g = d.grid;
    add("Grid", "--fd-container", px(g.container));
    add("Grid", "--fd-columns", plain(g.columns));
    add("Grid", "--fd-gutter", px(g.gutter));
    add("Grid", "--fd-margin", px(g.margin));
    add("Grid", "--fd-bp-sm", px(g.bpSm));
    add("Grid", "--fd-bp-md", px(g.bpMd));
    add("Grid", "--fd-bp-lg", px(g.bpLg));

    var s = d.surface, e = Math.max(0, Math.min(4, Math.round(s.elevation)));
    var sl = shadowSet("light"), sd = shadowSet("dark");
    add("Superfícies", "--fd-radius-control", px(s.radiusControl));
    add("Superfícies", "--fd-radius-card", px(s.radiusCard));
    add("Superfícies", "--fd-radius-modal", px(s.radiusModal));
    add("Superfícies", "--fd-radius-pill", px(s.radiusPill));
    add("Superfícies", "--fd-border-width", px(s.border));
    for (var lv = 0; lv <= 4; lv += 1) add("Superfícies", "--fd-shadow-" + lv, sl[lv], sd[lv]);
    add("Superfícies", "--fd-shadow-card", sl[e], sd[e]);
    add("Superfícies", "--fd-shadow-modal", sl[Math.min(4, e + 2)], sd[Math.min(4, e + 2)]);

    var tc = d.tech;
    add("Técnico", "--fd-duration-fast", plain(tc.durFast) + "ms");
    add("Técnico", "--fd-duration-base", plain(tc.durBase) + "ms");
    add("Técnico", "--fd-duration-slow", plain(tc.durSlow) + "ms");
    add("Técnico", "--fd-ease", tc.ease);
    add("Técnico", "--fd-z-base", plain(tc.zBase));
    add("Técnico", "--fd-z-sticky", plain(tc.zSticky));
    add("Técnico", "--fd-z-dropdown", plain(tc.zDropdown));
    add("Técnico", "--fd-z-overlay", plain(tc.zOverlay));
    add("Técnico", "--fd-z-modal", plain(tc.zModal));
    add("Técnico", "--fd-z-toast", plain(tc.zToast));
    add("Técnico", "--fd-icon-size", px(tc.iconSize));
    add("Técnico", "--fd-icon-stroke", plain(tc.iconStroke));
    add("Técnico", "--fd-focus-width", px(tc.focusWidth));
    add("Técnico", "--fd-focus-offset", px(tc.focusOffset));
    return t;
  }

  function tokenMap(d, mode) {
    var m = {};
    tokens(d).forEach(function (t) { m[t.name] = mode === "dark" ? t.dark : t.light; });
    return m;
  }

  /* CSS das peças. Os limites @container são preenchidos com os breakpoints da foundation. */
  function componentCss(d) {
    var md = px(d.grid.bpMd), lg = px(d.grid.bpLg);
    return [
      "/* Foundation · peças. Todas as medidas e cores vêm das variáveis --fd-*. */",
      ".fd-root {",
      "  container: fd / inline-size;",
      "  position: relative;",
      "  isolation: isolate;",
      "  background: var(--fd-bg);",
      "  color: var(--fd-text);",
      "  font-family: var(--fd-font-body);",
      "  font-size: var(--fd-size-base);",
      "  font-weight: var(--fd-weight-body);",
      "  line-height: var(--fd-leading-body);",
      "  -webkit-text-size-adjust: 100%;",
      "}",
      ".fd-root *, .fd-root *::before, .fd-root *::after { box-sizing: border-box; }",
      ".fd-root h1, .fd-root h2, .fd-root h3, .fd-root h4 {",
      "  margin: 0;",
      "  font-family: var(--fd-font-heading);",
      "  font-weight: var(--fd-weight-heading);",
      "  line-height: var(--fd-leading-heading);",
      "  letter-spacing: var(--fd-tracking-heading);",
      "  color: var(--fd-text);",
      "}",
      ".fd-root p { margin: 0; }",
      "/* Botões e campos herdam fonte e cor da peça, sem depender do estilo padrão do navegador nem da página hospedeira. :where() mantém peso zero: a cor e o tamanho de cada peça vencem. */",
      ":where(.fd-root button, .fd-root input, .fd-root select, .fd-root textarea) { font: inherit; color: inherit; }",
      ".fd-root svg { display: block; }",
      ".fd-root :focus-visible {",
      "  outline: var(--fd-focus-width) solid var(--fd-primary);",
      "  outline-offset: var(--fd-focus-offset);",
      "}",
      ".fd-container {",
      "  width: 100%;",
      "  max-width: var(--fd-container);",
      "  margin-inline: auto;",
      "  padding-inline: var(--fd-margin);",
      "}",
      ".fd-icon {",
      "  width: var(--fd-icon-size);",
      "  height: var(--fd-icon-size);",
      "  flex: none;",
      "  fill: none;",
      "  stroke: currentColor;",
      "  stroke-width: var(--fd-icon-stroke);",
      "  stroke-linecap: round;",
      "  stroke-linejoin: round;",
      "}",
      ".fd-label {",
      "  font-size: var(--fd-size-xs);",
      "  font-weight: var(--fd-weight-strong);",
      "  letter-spacing: var(--fd-tracking-label);",
      "  text-transform: var(--fd-case-label);",
      "  color: var(--fd-text-soft);",
      "}",
      "",
      "/* Botões · A2-01 */",
      ".fd-btn {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  gap: var(--fd-space-2);",
      "  min-height: max(var(--fd-btn-h-md), var(--fd-touch-min));",
      "  padding: 0 var(--fd-space-5);",
      "  border: var(--fd-border-width) solid transparent;",
      "  border-radius: var(--fd-radius-control);",
      "  background: transparent;",
      "  color: var(--fd-text);",
      "  font-family: var(--fd-font-body);",
      "  font-size: var(--fd-size-base);",
      "  font-weight: var(--fd-weight-strong);",
      "  line-height: 1.2;",
      "  text-transform: var(--fd-case-button);",
      "  text-decoration: none;",
      "  cursor: pointer;",
      "  transition: background-color var(--fd-duration-fast) var(--fd-ease), color var(--fd-duration-fast) var(--fd-ease), border-color var(--fd-duration-fast) var(--fd-ease), transform var(--fd-duration-fast) var(--fd-ease);",
      "}",
      ".fd-btn:active:not(:disabled) { transform: scale(0.98); }",
      ".fd-btn--sm { min-height: max(var(--fd-btn-h-sm), var(--fd-touch-min)); padding: 0 var(--fd-space-3); font-size: var(--fd-size-sm); }",
      ".fd-btn--lg { min-height: max(var(--fd-btn-h-lg), var(--fd-touch-min)); padding: 0 var(--fd-space-6); }",
      ".fd-btn--primary { background: var(--fd-primary); color: var(--fd-on-primary); }",
      ".fd-btn--primary:hover:not(:disabled) { background: color-mix(in srgb, var(--fd-primary) 86%, var(--fd-text)); }",
      ".fd-btn--secondary { background: var(--fd-secondary); color: var(--fd-on-secondary); }",
      ".fd-btn--secondary:hover:not(:disabled) { background: color-mix(in srgb, var(--fd-secondary) 86%, var(--fd-text)); }",
      ".fd-btn--tertiary { background: transparent; color: var(--fd-tertiary); border-color: var(--fd-tertiary); }",
      ".fd-btn--tertiary:hover:not(:disabled) { background: color-mix(in srgb, var(--fd-tertiary) 12%, transparent); }",
      ".fd-btn:disabled, .fd-btn[aria-disabled=\"true\"] { opacity: 0.5; cursor: not-allowed; }",
      "",
      "/* Campos · A2-03 */",
      ".fd-field { display: grid; gap: var(--fd-space-1); min-width: 0; }",
      ".fd-field > label { font-size: var(--fd-size-sm); font-weight: var(--fd-weight-strong); color: var(--fd-text); }",
      ".fd-input {",
      "  width: 100%;",
      "  min-height: max(var(--fd-field-h-md), var(--fd-touch-min));",
      "  padding: 0 var(--fd-space-3);",
      "  border: var(--fd-border-width) solid var(--fd-line);",
      "  border-radius: var(--fd-radius-control);",
      "  background: var(--fd-surface);",
      "  color: var(--fd-text);",
      "  font: inherit;",
      "  transition: border-color var(--fd-duration-fast) var(--fd-ease), box-shadow var(--fd-duration-fast) var(--fd-ease);",
      "}",
      ".fd-input::placeholder { color: var(--fd-text-soft); }",
      ".fd-input:hover:not(:disabled) { border-color: var(--fd-text-soft); }",
      ".fd-input:focus { border-color: var(--fd-primary); }",
      ".fd-input:disabled { opacity: 0.55; cursor: not-allowed; background: var(--fd-surface-2); }",
      ".fd-input--sm { min-height: max(var(--fd-field-h-sm), var(--fd-touch-min)); }",
      ".fd-input--lg { min-height: max(var(--fd-field-h-lg), var(--fd-touch-min)); }",
      ".fd-field--error .fd-input { border-color: var(--fd-error); }",
      ".fd-hint { font-size: var(--fd-size-sm); color: var(--fd-text-soft); }",
      ".fd-error { font-size: var(--fd-size-sm); color: var(--fd-error); font-weight: var(--fd-weight-strong); }",
      "",
      "/* Escolha · A2-02 */",
      ".fd-choice { display: inline-flex; align-items: center; gap: var(--fd-space-2); min-height: var(--fd-touch-min); cursor: pointer; }",
      ".fd-choice input { width: 20px; height: 20px; margin: 0; accent-color: var(--fd-primary); }",
      ".fd-choice:has(input:disabled) { opacity: 0.55; cursor: not-allowed; }",
      "",
      "/* Card · W2-06 */",
      ".fd-card {",
      "  display: grid;",
      "  align-content: start;",
      "  gap: var(--fd-space-3);",
      "  padding: var(--fd-pad-card);",
      "  border: var(--fd-border-width) solid var(--fd-line);",
      "  border-radius: var(--fd-radius-card);",
      "  background: var(--fd-surface);",
      "  box-shadow: var(--fd-shadow-card);",
      "  transition: box-shadow var(--fd-duration-base) var(--fd-ease), transform var(--fd-duration-base) var(--fd-ease);",
      "}",
      ".fd-card:hover { box-shadow: var(--fd-shadow-modal); transform: translateY(-2px); }",
      ".fd-card h3 { font-size: var(--fd-size-h4); }",
      ".fd-card p { color: var(--fd-text-soft); }",
      ".fd-card__tag { justify-self: start; padding: 2px var(--fd-space-3); border-radius: var(--fd-radius-pill); background: var(--fd-tertiary); color: var(--fd-on-tertiary); font-size: var(--fd-size-xs); font-weight: var(--fd-weight-strong); letter-spacing: var(--fd-tracking-label); text-transform: var(--fd-case-label); }",
      "",
      "/* Cabeçalho · W1-01 */",
      ".fd-header { position: sticky; top: 0; z-index: var(--fd-z-sticky); background: var(--fd-surface); border-bottom: var(--fd-border-width) solid var(--fd-line); }",
      ".fd-header__inner { display: flex; align-items: center; justify-content: space-between; gap: var(--fd-gutter); min-height: 64px; }",
      ".fd-brand { font-family: var(--fd-font-heading); font-weight: var(--fd-weight-heading); font-size: var(--fd-size-h4); color: var(--fd-text); text-decoration: none; }",
      ".fd-nav { display: flex; gap: var(--fd-space-5); }",
      ".fd-nav a { color: var(--fd-text-soft); text-decoration: none; font-weight: var(--fd-weight-strong); transition: color var(--fd-duration-fast) var(--fd-ease); }",
      ".fd-nav a:hover, .fd-nav a[aria-current=\"page\"] { color: var(--fd-primary); }",
      ".fd-header__menu { display: none; }",
      "",
      "/* Hero · W1-06 */",
      ".fd-hero { padding-block: var(--fd-pad-section); }",
      ".fd-hero__inner { display: grid; grid-template-columns: repeat(var(--fd-columns), minmax(0, 1fr)); gap: var(--fd-gutter); align-items: center; }",
      ".fd-hero__copy { grid-column: span 7; display: grid; gap: var(--fd-space-4); justify-items: start; }",
      ".fd-hero h1 { font-size: var(--fd-size-display); }",
      ".fd-hero__text { max-width: 56ch; font-size: var(--fd-size-h6); color: var(--fd-text-soft); }",
      ".fd-hero__actions { display: flex; flex-wrap: wrap; gap: var(--fd-space-3); }",
      ".fd-hero__art { grid-column: span 5; aspect-ratio: 4 / 3; border-radius: var(--fd-radius-card); background: linear-gradient(140deg, var(--fd-primary), var(--fd-secondary)); }",
      "",
      "/* Seções e grade · W2-06 */",
      ".fd-section { padding-block: var(--fd-pad-section); }",
      ".fd-section--soft { background: var(--fd-surface-2); }",
      ".fd-section__title { font-size: var(--fd-size-h2); margin-bottom: var(--fd-space-5); }",
      ".fd-grid { display: grid; grid-template-columns: repeat(var(--fd-columns), minmax(0, 1fr)); gap: var(--fd-gutter); }",
      ".fd-grid > * { grid-column: span 4; }",
      "",
      "/* Conversão · W3-01 */",
      ".fd-cta { padding-block: var(--fd-pad-section); background: var(--fd-secondary); color: var(--fd-on-secondary); }",
      ".fd-cta__inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--fd-gutter); }",
      ".fd-cta h2 { color: var(--fd-on-secondary); font-size: var(--fd-size-h2); }",
      ".fd-cta p { max-width: 52ch; }",
      "",
      "/* Rodapé · W1-05 */",
      ".fd-footer { padding-block: var(--fd-space-6); background: var(--fd-surface-2); border-top: var(--fd-border-width) solid var(--fd-line); color: var(--fd-text-soft); }",
      ".fd-footer__inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--fd-gutter); }",
      ".fd-footer a { color: var(--fd-text-soft); }",
      ".fd-footer a:hover { color: var(--fd-primary); }",
      "",
      "/* Tabela · A2-10 */",
      ".fd-table-wrap { overflow-x: auto; border: var(--fd-border-width) solid var(--fd-line); border-radius: var(--fd-radius-card); background: var(--fd-surface); }",
      ".fd-table { width: 100%; border-collapse: collapse; font-size: var(--fd-size-sm); }",
      ".fd-table th, .fd-table td { padding: var(--fd-space-3) var(--fd-space-4); text-align: left; border-bottom: var(--fd-border-width) solid var(--fd-line); }",
      ".fd-table th { background: var(--fd-surface-2); font-weight: var(--fd-weight-strong); letter-spacing: var(--fd-tracking-label); text-transform: var(--fd-case-label); font-size: var(--fd-size-xs); color: var(--fd-text-soft); }",
      ".fd-table tbody tr:hover { background: var(--fd-surface-2); }",
      ".fd-table tr:last-child td { border-bottom: 0; }",
      ".fd-badge { display: inline-block; padding: 2px var(--fd-space-2); border-radius: var(--fd-radius-pill); font-size: var(--fd-size-xs); font-weight: var(--fd-weight-strong); border: var(--fd-border-width) solid currentColor; }",
      ".fd-badge--success { color: var(--fd-success); }",
      ".fd-badge--warning { color: var(--fd-warning); }",
      ".fd-badge--error { color: var(--fd-error); }",
      "",
      "/* Aviso · A2-12 */",
      ".fd-alert { display: flex; gap: var(--fd-space-3); align-items: flex-start; padding: var(--fd-space-3) var(--fd-space-4); border: var(--fd-border-width) solid currentColor; border-left-width: calc(var(--fd-border-width) + 3px); border-radius: var(--fd-radius-control); background: var(--fd-surface); }",
      ".fd-alert strong { display: block; }",
      ".fd-alert p { color: var(--fd-text); }",
      ".fd-alert--info { color: var(--fd-info); }",
      ".fd-alert--success { color: var(--fd-success); }",
      ".fd-alert--warning { color: var(--fd-warning); }",
      ".fd-alert--error { color: var(--fd-error); }",
      "",
      "/* Modal · A1-13 (o <dialog> é casca transparente; a largura mora no cartão) */",
      ".fd-modal-layer { position: absolute; inset: 0; z-index: var(--fd-z-modal); display: grid; place-items: center; padding: var(--fd-margin); background: color-mix(in srgb, var(--fd-text) 45%, transparent); }",
      ".fd-modal-layer[hidden] { display: none; }",
      ".fd-modal { width: min(100%, 440px); display: grid; gap: var(--fd-space-4); padding: var(--fd-pad-card); border: var(--fd-border-width) solid var(--fd-line); border-radius: var(--fd-radius-modal); background: var(--fd-surface); color: var(--fd-text); box-shadow: var(--fd-shadow-modal); }",
      ".fd-modal h3 { font-size: var(--fd-size-h4); }",
      ".fd-modal__actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--fd-space-2); }",
      "",
      "/* Movimento reduzido: pelo sistema, ou sempre quando a foundation pede (classe fd-no-motion no .fd-root) */",
      ".fd-root.fd-no-motion *, .fd-root.fd-no-motion *::before, .fd-root.fd-no-motion *::after { transition: none !important; animation: none !important; }",
      "",      "/* Movimento reduzido */",
      "@media (prefers-reduced-motion: reduce) {",
      "  .fd-root *, .fd-root *::before, .fd-root *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }",
      "}",
      "",
      "/* Tablet: abaixo do breakpoint médio (" + md + ") */",
      "@container fd (max-width: " + md + ") {",
      "  .fd-hero__copy, .fd-hero__art { grid-column: 1 / -1; }",
      "  .fd-grid > * { grid-column: span 6; }",
      "}",
      "/* Celular: abaixo do breakpoint pequeno, ou no próprio breakpoint pequeno (" + px(d.grid.bpSm) + ") */",
      "@container fd (max-width: " + px(Math.max(d.grid.bpSm, 0)) + ") {",
      "  .fd-grid > * { grid-column: 1 / -1; }",
      "  .fd-nav { display: none; }",
      "  .fd-header__menu { display: inline-flex; }",
      "  .fd-hero h1 { font-size: var(--fd-size-h2); }",
      "}",
      ""
    ].join("\n") + (lg ? "" : "");
  }

  /* Versão para a prévia: o mesmo CSS, cercado em @scope para não alcançar a casca. */
  function scopedCss(d) {
    var css = componentCss(d);
    /* @container e @media precisam ficar fora do bloco de escopo? Não: @scope aceita regras aninhadas,
       mas @container dentro de @scope funciona nos navegadores atuais. Para segurança, separe. */
    var parts = css.split(/\n(?=\/\* (?:Tablet|Celular|Movimento))/);
    var base = parts.shift();
    var out = "@scope (.fd-root) {\n" + base + "\n}\n";
    parts.forEach(function (p) {
      var i = p.indexOf("{");
      var head = p.slice(0, i + 1);
      var body = p.slice(i + 1, p.lastIndexOf("}"));
      out += head + "\n@scope (.fd-root) {\n" + body + "\n}\n}\n";
    });
    /* Dentro de @scope (.fd-root), o próprio elemento raiz só é alcançado por :scope. */
    return out.replace(/@scope \(\.fd-root\)/g, "@@SCOPE@@").replace(/\.fd-root/g, ":scope").replace(/@@SCOPE@@/g, "@scope (.fd-root)");
  }

  var ICON_MENU = '<svg class="fd-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>';
  var ICON_INFO = '<svg class="fd-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5M12 8h.01"></path></svg>';

  var MARKUP = {
    website:
      '<div class="fd-piece" data-piece="W1-01"><span class="fd-piece__id" aria-hidden="true">W1-01 · Cabeçalho</span>' +
      '<header class="fd-header"><div class="fd-container fd-header__inner">' +
      '<a class="fd-brand" href="#" data-fd-project>Ateliê</a>' +
      '<nav class="fd-nav" aria-label="Menu do site de exemplo"><a href="#" aria-current="page">Início</a><a href="#">Serviços</a><a href="#">Sobre</a><a href="#">Contato</a></nav>' +
      '<button type="button" class="fd-btn fd-btn--tertiary fd-btn--sm fd-header__menu" aria-label="Abrir menu">' + ICON_MENU + '</button>' +
      '</div></header></div>' +
      '<div class="fd-piece" data-piece="W1-06"><span class="fd-piece__id" aria-hidden="true">W1-06 · Hero</span>' +
      '<section class="fd-hero"><div class="fd-container fd-hero__inner"><div class="fd-hero__copy">' +
      '<p class="fd-label">Coleção nova</p><h1>Peças feitas com cuidado</h1>' +
      '<p class="fd-hero__text" data-fd-description>Um título forte, um texto de apoio e duas ações: a estrutura do hero editorial.</p>' +
      '<div class="fd-hero__actions"><button type="button" class="fd-btn fd-btn--primary fd-btn--lg">Começar agora</button><button type="button" class="fd-btn fd-btn--tertiary fd-btn--lg">Ver coleção</button></div>' +
      '</div><div class="fd-hero__art" aria-hidden="true"></div></div></section></div>' +
      '<div class="fd-piece" data-piece="W2-06"><span class="fd-piece__id" aria-hidden="true">W2-06 · Cards</span>' +
      '<section class="fd-section fd-section--soft"><div class="fd-container"><h2 class="fd-section__title">Destaques</h2><div class="fd-grid">' +
      '<article class="fd-card"><span class="fd-card__tag">Novo</span><h3>Primeiro card</h3><p>Texto curto de apoio dentro do card.</p><button type="button" class="fd-btn fd-btn--tertiary fd-btn--sm">Saiba mais</button></article>' +
      '<article class="fd-card"><span class="fd-card__tag">Popular</span><h3>Segundo card</h3><p>Mesmo espaçamento, mesma borda, mesmo raio.</p><button type="button" class="fd-btn fd-btn--tertiary fd-btn--sm">Saiba mais</button></article>' +
      '<article class="fd-card"><span class="fd-card__tag">Oferta</span><h3>Terceiro card</h3><p>A grade usa as colunas e o espaço entre elas.</p><button type="button" class="fd-btn fd-btn--tertiary fd-btn--sm">Saiba mais</button></article>' +
      '</div></div></section></div>' +
      '<div class="fd-piece" data-piece="W3-01"><span class="fd-piece__id" aria-hidden="true">W3-01 · Conversão</span>' +
      '<section class="fd-cta"><div class="fd-container fd-cta__inner"><div><h2>Pronto para começar?</h2><p>Uma faixa de conversão com a cor secundária.</p></div><button type="button" class="fd-btn fd-btn--primary fd-btn--lg">Falar com a gente</button></div></section></div>' +
      '<div class="fd-piece" data-piece="W1-05"><span class="fd-piece__id" aria-hidden="true">W1-05 · Rodapé</span>' +
      '<footer class="fd-footer"><div class="fd-container fd-footer__inner"><span data-fd-project>Ateliê</span><nav aria-label="Links do rodapé de exemplo"><a href="#">Privacidade</a> · <a href="#">Termos</a></nav><span>© 2026</span></div></footer></div>',
    application:
      '<div class="fd-app">' +
      '<div class="fd-piece" data-piece="A2-01"><span class="fd-piece__id" aria-hidden="true">A2-01 · Botões</span>' +
      '<section class="fd-app__block"><h3>Botões</h3><div class="fd-row">' +
      '<button type="button" class="fd-btn fd-btn--primary">Primário</button><button type="button" class="fd-btn fd-btn--secondary">Secundário</button><button type="button" class="fd-btn fd-btn--tertiary">Terciário</button><button type="button" class="fd-btn fd-btn--primary" disabled>Desabilitado</button></div>' +
      '<div class="fd-row"><button type="button" class="fd-btn fd-btn--primary fd-btn--sm">Pequeno</button><button type="button" class="fd-btn fd-btn--primary">Médio</button><button type="button" class="fd-btn fd-btn--primary fd-btn--lg">Grande</button></div></section></div>' +
      '<div class="fd-piece" data-piece="A2-03"><span class="fd-piece__id" aria-hidden="true">A2-03 · Campos</span>' +
      '<section class="fd-app__block"><h3>Campos</h3><div class="fd-form-grid">' +
      '<div class="fd-field"><label>Nome</label><input class="fd-input" type="text" placeholder="Seu nome"><span class="fd-hint">Como aparece no crachá.</span></div>' +
      '<div class="fd-field fd-field--error"><label>E-mail</label><input class="fd-input" type="email" value="nome@" aria-invalid="true"><span class="fd-error">Digite um e-mail válido.</span></div>' +
      '<div class="fd-field"><label>Telefone</label><input class="fd-input" type="tel" value="(31) 99999-0000" disabled></div>' +
      '</div></section></div>' +
      '<div class="fd-piece" data-piece="A2-02"><span class="fd-piece__id" aria-hidden="true">A2-02 · Escolha</span>' +
      '<section class="fd-app__block"><h3>Escolha</h3><div class="fd-row">' +
      '<label class="fd-choice"><input type="checkbox" checked> Receber novidades</label><label class="fd-choice"><input type="checkbox"> Lembrar de mim</label>' +
      '<label class="fd-choice"><input type="radio" name="fd-prev-r" checked> Entrega</label><label class="fd-choice"><input type="radio" name="fd-prev-r"> Retirada</label></div></section></div>' +
      '<div class="fd-piece" data-piece="A2-10"><span class="fd-piece__id" aria-hidden="true">A2-10 · Tabela</span>' +
      '<section class="fd-app__block"><h3>Tabela</h3><div class="fd-table-wrap"><table class="fd-table"><thead><tr><th>Pedido</th><th>Cliente</th><th>Status</th></tr></thead><tbody>' +
      '<tr><td>#1042</td><td>Marina</td><td><span class="fd-badge fd-badge--success">Concluído</span></td></tr>' +
      '<tr><td>#1043</td><td>Léo</td><td><span class="fd-badge fd-badge--warning">Aguardando</span></td></tr>' +
      '<tr><td>#1044</td><td>Cris</td><td><span class="fd-badge fd-badge--error">Cancelado</span></td></tr>' +
      '</tbody></table></div></section></div>' +
      '<div class="fd-piece" data-piece="A2-12"><span class="fd-piece__id" aria-hidden="true">A2-12 · Aviso</span>' +
      '<section class="fd-app__block"><h3>Avisos</h3><div class="fd-stack">' +
      '<div class="fd-alert fd-alert--info" role="note">' + ICON_INFO + '<div><strong>Informação</strong><p>O pedido foi recebido.</p></div></div>' +
      '<div class="fd-alert fd-alert--success" role="note">' + ICON_INFO + '<div><strong>Sucesso</strong><p>Alterações salvas.</p></div></div>' +
      '<div class="fd-alert fd-alert--warning" role="note">' + ICON_INFO + '<div><strong>Aviso</strong><p>Confira o endereço antes de enviar.</p></div></div>' +
      '</div></section></div>' +
      '<div class="fd-piece" data-piece="A1-13"><span class="fd-piece__id" aria-hidden="true">A1-13 · Modal</span>' +
      '<section class="fd-app__block"><h3>Modal</h3><button type="button" class="fd-btn fd-btn--secondary" data-fd-modal-open>Abrir modal</button>' +
      '<div class="fd-modal-stage"><div class="fd-modal" role="dialog" aria-modal="false" aria-labelledby="fd-modal-title"><h3 id="fd-modal-title">Excluir pedido?</h3><p>Esta ação não pode ser desfeita.</p><div class="fd-modal__actions"><button type="button" class="fd-btn fd-btn--tertiary">Cancelar</button><button type="button" class="fd-btn fd-btn--primary">Excluir</button></div></div></div>' +
      '</section></div>' +
      '</div>'
  };

  /* Regras só da prévia e da página de teste: etiquetas de ID e organização dos blocos de Application.
     Também entram no .md, na seção de marcação, para a página montada ficar igual. */
  var LAYOUT_CSS = [
    ".fd-piece { position: relative; }",
    ".fd-piece__id { position: absolute; z-index: 2; top: 6px; right: 6px; padding: 1px 6px; border-radius: 4px; background: rgba(0,0,0,0.62); color: #fff; font: 500 11px/1.5 ui-monospace, monospace; letter-spacing: 0; text-transform: none; pointer-events: none; }",
    ".fd-app { display: grid; gap: var(--fd-gutter); padding: var(--fd-pad-card); }",
    ".fd-app__block { display: grid; gap: var(--fd-space-3); }",
    ".fd-app__block h3 { font-size: var(--fd-size-h5); }",
    ".fd-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--fd-space-3); }",
    ".fd-stack { display: grid; gap: var(--fd-space-2); }",
    ".fd-form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--fd-space-4); }",
    ".fd-modal-stage { display: grid; place-items: center; padding: var(--fd-space-6); border-radius: var(--fd-radius-card); background: color-mix(in srgb, var(--fd-text) 18%, var(--fd-bg)); }",
    ""
  ].join("\n");

  F.kit = {
    DENSITY: DENSITY, COLOR_VAR: COLOR_VAR, tokens: tokens, tokenMap: tokenMap,
    componentCss: componentCss, scopedCss: scopedCss, layoutCss: LAYOUT_CSS, markup: MARKUP,
    typeScale: typeScale, spaceScale: spaceScale, shadowSet: shadowSet, densityFactor: densityFactor, px: px
  };
})();
