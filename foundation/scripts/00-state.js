/* ============================================================
   00 · Foundation · Estado, padrões do Ateliê, cores e salvamento (00-state)
   Arquivos comuns do configurador Foundation: foundation/scripts/00-*.js e foundation/styles/00-*.css.
   Escopo: só a página foundation/index.html · 100% file:// (sem módulos, sem fetch).

   O QUE FAZ
   - Guarda a paleta inicial do Ateliê (DEFAULTS), lida de styles/00-base.css (:root e html.is-dark)
     e dos itens F01–F07. Linhas translúcidas viram o hexadecimal equivalente sobre o fundo.
   - Mantém a lista de foundations salvas com nome (localStorage "atelier-foundations", com try/catch),
     a foundation ativa e avisa quem desenha quando algo muda (subscribe).
   - Funções de cor: validar hexadecimal, luminância, contraste WCAG 2.x e sugestão do modo escuro.
   - Trata texto do usuário antes de ir para CSS (nome de fonte) e para nome de arquivo.

   MODELO DE UMA FOUNDATION
   - colors.light / colors.dark: papéis de cor em #rrggbb. colors.darkLocked[papel] = true quando o
     escuro foi editado à mão ou ainda é o da paleta inicial (este destrava quando o claro do papel muda).
     colors.darkManual[papel] = true só quando alguém mudou o escuro à mão (mostra o selo discreto).
   - Demais grupos: type, space, grid, surface, tech, identity.

   CUIDADOS
   - Se o navegador bloquear o localStorage, o configurador continua funcionando em memória e
     marca storageOk = false, para a página mostrar o aviso.
   ============================================================ */
(function () {
  "use strict";

  var STORAGE_KEY = "atelier-foundations";

  var COLOR_ROLES = [
    { key: "primary", label: "Primária", use: "Ação principal, links e destaques." },
    { key: "secondary", label: "Secundária", use: "Ação secundária e blocos de apoio." },
    { key: "tertiary", label: "Terciária", use: "Terceiro destaque: detalhes, selos e gráficos." },
    { key: "bg", label: "Fundo da página", use: "Fundo geral atrás de tudo." },
    { key: "surface", label: "Superfície", use: "Cartões, campos, cabeçalho e modal." },
    { key: "surface2", label: "Superfície suave", use: "Faixas alternadas, cabeçalho de tabela e rodapé." },
    { key: "text", label: "Texto", use: "Texto principal e títulos." },
    { key: "textSoft", label: "Texto suave", use: "Texto de apoio, legendas e descrições." },
    { key: "line", label: "Linha e borda", use: "Bordas, divisórias e contorno de campos." },
    { key: "success", label: "Sucesso", use: "Confirmações e estados concluídos." },
    { key: "warning", label: "Aviso", use: "Alertas que pedem atenção." },
    { key: "error", label: "Erro", use: "Erros, campos inválidos e ações destrutivas." },
    { key: "info", label: "Informação", use: "Mensagens informativas e dicas." },
    { key: "onPrimary", label: "Texto sobre primária", use: "Texto e ícone em cima da cor primária." },
    { key: "onSecondary", label: "Texto sobre secundária", use: "Texto e ícone em cima da cor secundária." },
    { key: "onTertiary", label: "Texto sobre terciária", use: "Texto e ícone em cima da cor terciária." }
  ];

  /* Paleta inicial do Ateliê. Fontes: styles/00-base.css (:root / html.is-dark),
     F01 (semânticas --pv-*, superfície 2), F02 (razão 1.25, altura 1.55, tracking −0.02em),
     F03 (base 4 px, densidade padrão), F04 (390/768/1200, 4/8/12 colunas),
     F05 (elevação 0–4), F06 (z-index 0..500, 120/240/480 ms, curva .2,.7,.2,1, ícone 24/1.75, foco 2/3, toque 44). */
  var DEFAULTS = {
    colors: {
      light: {
        primary: "#c24b32", secondary: "#1e4a42", tertiary: "#9a3824",
        bg: "#f3eee6", surface: "#fffcf7", surface2: "#f6f1e9",
        text: "#1c1714", textSoft: "#5e564e", line: "#d9d4cd",
        success: "#1f6b45", warning: "#7a5410", error: "#9d2f22", info: "#1f4f78",
        onPrimary: "#ffffff", onSecondary: "#fffcf7", onTertiary: "#ffffff"
      },
      dark: {
        primary: "#e08a74", secondary: "#8fc7b6", tertiary: "#f0b2a2",
        bg: "#161311", surface: "#2a2420", surface2: "#332c27",
        text: "#f4efe8", textSoft: "#c9c0b6", line: "#35322f",
        success: "#8fd3ab", warning: "#ecc27a", error: "#f0a193", info: "#9cc3e6",
        onPrimary: "#1c1714", onSecondary: "#161311", onTertiary: "#1c1714"
      },
      /* O escuro inicial é o escuro real do Ateliê: fica travado até alguém mudar o claro do papel ou pedir a sugestão. */
      darkLocked: {
        primary: true, secondary: true, tertiary: true, bg: true, surface: true, surface2: true,
        text: true, textSoft: true, line: true, success: true, warning: true, error: true, info: true,
        onPrimary: true, onSecondary: true, onTertiary: true
      },
      /* darkManual[papel] = true só quando o escuro foi mudado à mão nesta foundation (ou numa cópia dela).
         O escuro inicial do Ateliê fica travado, mas não é "manual": o selo só aparece no ajuste à mão. */
      darkManual: {}
    },
    type: {
      fontHeading: "Fraunces", fontBody: "Outfit", fontMono: "Cascadia Code",
      base: 16, ratio: 1.25,
      weightHeading: 560, weightBody: 400, weightStrong: 600,
      lhHeading: 1.1, lhBody: 1.45,
      trackingHeading: -0.02, trackingLabel: 0.12,
      labelCase: "uppercase", buttonCase: "none"
    },
    space: {
      unit: 4, scaleSteps: 8,
      btnS: 36, btnM: 44, btnL: 52,
      fieldS: 36, fieldM: 44, fieldL: 52,
      padCard: 24, padSection: 64, touch: 44
    },
    grid: {
      container: 1200, columns: 12, gutter: 24, margin: 24,
      bpSm: 390, bpMd: 768, bpLg: 1200
    },
    surface: {
      radiusControl: 12, radiusCard: 16, radiusModal: 18, radiusPill: 999,
      border: 1, elevation: 2
    },
    tech: {
      durFast: 120, durBase: 240, durSlow: 480,
      ease: "cubic-bezier(0.2, 0.7, 0.2, 1)",
      zBase: 0, zSticky: 100, zDropdown: 200, zOverlay: 300, zModal: 400, zToast: 500,
      iconSize: 24, iconStroke: 1.75,
      focusWidth: 2, focusOffset: 3,
      reducedMotion: "respeitar"
    },
    identity: {
      project: "Ateliê", description: "Paleta do próprio Ateliê, ponto de partida para um projeto novo.",
      tone: "Editorial, quente e sóbrio", density: "padrao",
      dos: "", donts: ""
    }
  };

  var EASES = [
    { value: "cubic-bezier(0.2, 0.7, 0.2, 1)", label: "Padrão · suave" },
    { value: "cubic-bezier(0, 0, 0.2, 1)", label: "Entrada · desacelera" },
    { value: "cubic-bezier(0.4, 0, 1, 1)", label: "Saída · acelera" },
    { value: "cubic-bezier(0.34, 1.56, 0.64, 1)", label: "Mola · passa e volta" },
    { value: "linear", label: "Linear · velocidade constante" }
  ];

  var FONTS = {
    heading: ["Fraunces", "Playfair Display", "Lora", "Merriweather", "Georgia", "DM Serif Display", "Outfit", "Inter", "Montserrat", "Poppins"],
    body: ["Outfit", "Inter", "Roboto", "Open Sans", "Lato", "Nunito Sans", "Source Sans 3", "Segoe UI", "system-ui", "Georgia"],
    mono: ["Cascadia Code", "JetBrains Mono", "Fira Code", "Roboto Mono", "Source Code Pro", "Consolas", "ui-monospace"]
  };
  var SYSTEM_FONTS = ["georgia", "segoe ui", "system-ui", "consolas", "ui-monospace", "palatino", "arial", "helvetica", "times new roman", "verdana", "courier new", "monospace", "serif", "sans-serif"];
  var SERIF_FONTS = ["fraunces", "playfair display", "lora", "merriweather", "georgia", "dm serif display", "palatino", "times new roman", "serif"];
  var MONO_FONTS = ["cascadia code", "jetbrains mono", "fira code", "roboto mono", "source code pro", "consolas", "ui-monospace", "courier new", "monospace"];

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* ---------- cores ---------- */
  function normalizeHex(value) {
    var v = String(value || "").trim().toLowerCase();
    if (v.charAt(0) !== "#") v = "#" + v;
    if (/^#[0-9a-f]{3}$/.test(v)) v = "#" + v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
    return /^#[0-9a-f]{6}$/.test(v) ? v : null;
  }
  function hexToRgb(hex) {
    var h = normalizeHex(hex) || "#000000";
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }
  function rgbToHex(rgb) {
    return "#" + rgb.map(function (c) {
      var n = Math.max(0, Math.min(255, Math.round(c)));
      return (n < 16 ? "0" : "") + n.toString(16);
    }).join("");
  }
  function luminance(hex) {
    var c = hexToRgb(hex).map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    var la = luminance(a), lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }
  function rgbToHsl(hex) {
    var rgb = hexToRgb(hex).map(function (v) { return v / 255; });
    var max = Math.max.apply(null, rgb), min = Math.min.apply(null, rgb);
    var h = 0, s = 0, l = (max + min) / 2, d = max - min;
    if (d) {
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rgb[0]) h = (rgb[1] - rgb[2]) / d + (rgb[1] < rgb[2] ? 6 : 0);
      else if (max === rgb[1]) h = (rgb[2] - rgb[0]) / d + 2;
      else h = (rgb[0] - rgb[1]) / d + 4;
      h /= 6;
    }
    return [h, s, l];
  }
  function hue2rgb(p, q, t) {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  }
  function hslToHex(h, s, l) {
    var r, g, b;
    if (s === 0) { r = g = b = l; } else {
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      var p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3); g = hue2rgb(p, q, h); b = hue2rgb(p, q, h - 1 / 3);
    }
    return rgbToHex([r * 255, g * 255, b * 255]);
  }
  function withL(hex, l, satFactor) {
    var hsl = rgbToHsl(hex);
    return hslToHex(hsl[0], Math.min(1, hsl[1] * (satFactor || 1)), Math.max(0, Math.min(1, l)));
  }

  /* Sugestão do modo escuro a partir de uma cor clara, por papel. */
  function suggestDark(role, lightHex, dark) {
    var l = rgbToHsl(lightHex)[2];
    switch (role) {
      case "bg": return withL(lightHex, 0.08, 0.6);
      case "surface": return withL(lightHex, 0.14, 0.5);
      case "surface2": return withL(lightHex, 0.18, 0.5);
      case "text": return withL(lightHex, 0.93, 0.5);
      case "textSoft": return withL(lightHex, 0.76, 0.4);
      case "line": return withL(lightHex, 0.24, 0.4);
      case "primary": case "secondary": case "tertiary":
      case "success": case "warning": case "error": case "info":
        return withL(lightHex, Math.max(0.64, 1 - l * 0.55), 0.9);
      case "onPrimary": case "onSecondary": case "onTertiary": {
        var base = role === "onPrimary" ? dark.primary : role === "onSecondary" ? dark.secondary : dark.tertiary;
        var a = contrast(lightHex, base);
        var b = contrast(dark.bg, base);
        return a >= b ? lightHex : dark.bg;
      }
      default: return lightHex;
    }
  }

  /* Pares de contraste conferidos. min 4.5 = texto normal; 3 = elemento de interface. */
  var CONTRAST_PAIRS = [
    { fg: "text", bg: "bg", label: "Texto sobre o fundo", min: 4.5 },
    { fg: "text", bg: "surface", label: "Texto sobre superfície", min: 4.5 },
    { fg: "textSoft", bg: "bg", label: "Texto suave sobre o fundo", min: 4.5 },
    { fg: "textSoft", bg: "surface", label: "Texto suave sobre superfície", min: 4.5 },
    { fg: "onPrimary", bg: "primary", label: "Texto sobre primária", min: 4.5 },
    { fg: "onSecondary", bg: "secondary", label: "Texto sobre secundária", min: 4.5 },
    { fg: "onTertiary", bg: "tertiary", label: "Texto sobre terciária", min: 4.5 },
    { fg: "primary", bg: "bg", label: "Primária como texto/link no fundo", min: 4.5 },
    { fg: "success", bg: "surface", label: "Sucesso sobre superfície", min: 4.5 },
    { fg: "warning", bg: "surface", label: "Aviso sobre superfície", min: 4.5 },
    { fg: "error", bg: "surface", label: "Erro sobre superfície", min: 4.5 },
    { fg: "info", bg: "surface", label: "Informação sobre superfície", min: 4.5 },
    { fg: "line", bg: "surface", label: "Linha sobre superfície (borda de campo)", min: 1.2 }
  ];
  function contrastReport(colors, mode) {
    var c = colors[mode];
    return CONTRAST_PAIRS.map(function (p) {
      var ratio = contrast(c[p.fg], c[p.bg]);
      return { fg: p.fg, bg: p.bg, label: p.label, min: p.min, ratio: ratio, pass: ratio >= p.min, mode: mode };
    });
  }

  /* ---------- texto do usuário ---------- */
  function cleanFontName(value) {
    var v = String(value || "").replace(/[^A-Za-z0-9 \-]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
    return v;
  }
  function fontStack(name, kind) {
    var n = cleanFontName(name);
    var low = n.toLowerCase();
    var generic = kind === "mono" || MONO_FONTS.indexOf(low) !== -1 ? "monospace" : SERIF_FONTS.indexOf(low) !== -1 ? "serif" : "sans-serif";
    var fallback = generic === "monospace" ? 'Consolas, "Courier New", monospace' : generic === "serif" ? 'Georgia, "Times New Roman", serif' : '"Segoe UI", system-ui, sans-serif';
    if (!n) return fallback;
    var quoted = /\s/.test(n) ? '"' + n + '"' : n;
    if (low === generic) return fallback;
    return quoted + ", " + fallback;
  }
  function isSystemFont(name) { return SYSTEM_FONTS.indexOf(cleanFontName(name).toLowerCase()) !== -1; }
  function slug(value) {
    var v = String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
    return v || "foundation";
  }
  function num(value, fallback) {
    var n = typeof value === "number" ? value : parseFloat(String(value).replace(",", "."));
    return isFinite(n) ? n : fallback;
  }
  function fmt(n, digits) {
    var d = digits == null ? 2 : digits;
    var s = (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toString();
    return s.replace(".", ",");
  }

  /* ---------- armazenamento ---------- */
  var store = { list: [], activeId: null };
  var storageOk = true;
  var seq = 0;
  function uid() { seq += 1; return "f" + Date.now().toString(36) + seq.toString(36); }

  function newFoundation(name, from) {
    var data = from ? clone(from) : clone(DEFAULTS);
    return { id: uid(), name: name, data: data, updated: Date.now() };
  }

  function sanitizeFoundation(f) {
    if (!f || typeof f !== "object" || !f.data) return null;
    var data = clone(DEFAULTS);
    mergeInto(data, f.data);
    return { id: String(f.id || uid()), name: String(f.name || "Foundation").slice(0, 80), data: data, updated: num(f.updated, Date.now()) };
  }
  function mergeInto(target, src) {
    Object.keys(target).forEach(function (k) {
      if (!(k in src)) return;
      if (target[k] && typeof target[k] === "object" && !Array.isArray(target[k])) {
        if (src[k] && typeof src[k] === "object") mergeInto(target[k], src[k]);
      } else if (typeof src[k] === typeof target[k]) {
        target[k] = src[k];
      }
    });
    /* cores sempre em hexadecimal válido (só no objeto da foundation, não nos grupos internos) */
    if (!(target.colors && target.colors.light && target.colors.dark)) return;
    ["light", "dark"].forEach(function (m) {
      COLOR_ROLES.forEach(function (r) {
        var v = normalizeHex(target.colors[m][r.key]);
        target.colors[m][r.key] = v || DEFAULTS.colors[m][r.key];
      });
    });
  }

  function load() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        var list = Array.isArray(parsed.list) ? parsed.list.map(sanitizeFoundation).filter(Boolean) : [];
        if (list.length) {
          store.list = list;
          store.activeId = list.some(function (f) { return f.id === parsed.activeId; }) ? parsed.activeId : list[0].id;
          return;
        }
      }
    } catch (err) {
      storageOk = false;
    }
    var first = newFoundation("Ateliê");
    store.list = [first];
    store.activeId = first.id;
    save();
  }
  function save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      /* confere a escrita: alguns navegadores aceitam setItem e descartam em file:// */
      if (window.localStorage.getItem(STORAGE_KEY) == null) storageOk = false;
    } catch (err) {
      storageOk = false;
    }
    return storageOk;
  }

  var listeners = [];
  function subscribe(fn) { listeners.push(fn); }
  function emit(reason) {
    listeners.forEach(function (fn) { fn(reason || "change"); });
  }
  function active() {
    for (var i = 0; i < store.list.length; i += 1) if (store.list[i].id === store.activeId) return store.list[i];
    return store.list[0];
  }
  function data() { return active().data; }

  function commit(reason) {
    active().updated = Date.now();
    save();
    emit(reason);
  }

  /* Atualiza o escuro sugerido dos papéis não travados. */
  function refreshDarkSuggestion(d) {
    COLOR_ROLES.forEach(function (r) {
      if (!d.colors.darkLocked[r.key]) d.colors.dark[r.key] = suggestDark(r.key, d.colors.light[r.key], d.colors.dark);
    });
  }

  var api = {
    DEFAULTS: DEFAULTS, COLOR_ROLES: COLOR_ROLES, CONTRAST_PAIRS: CONTRAST_PAIRS, EASES: EASES, FONTS: FONTS,
    clone: clone, normalizeHex: normalizeHex, contrast: contrast, luminance: luminance,
    suggestDark: suggestDark, contrastReport: contrastReport,
    cleanFontName: cleanFontName, fontStack: fontStack, isSystemFont: isSystemFont, slug: slug, num: num, fmt: fmt,
    store: store, active: active, data: data, commit: commit, subscribe: subscribe, emit: emit,
    newFoundation: newFoundation, refreshDarkSuggestion: refreshDarkSuggestion,
    storageOk: function () { return storageOk; },
    load: load
  };
  window.AtelierFoundation = api;
  load();
})();
