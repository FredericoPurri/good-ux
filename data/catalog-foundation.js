/* ============================================================
   ATELIER · Catalog — Foundation (Sprint F1)
   Sete referências do sistema de design vivo.
   Categorias: cores, tipografia, espacamento, layouts,
   aparencia, tecnico, identidade.
   ============================================================ */
(function () {
  "use strict";
  if (typeof window.registerAtelierItems !== "function") return;

  window.registerAtelierItems([
    {
      id: "color-palettes",
      number: "F01",
      name: "Paletas & Escalas",
      title: "Paletas & Escalas",
      segment: "foundation",
      category: "cores",
      categoryLabel: "Cores",
      summary: "Primária, secundária e neutra de 50 a 950, semânticas, superfícies, gradientes e contraste WCAG ao vivo.",
      tags: ["cores", "paleta", "escala", "tokens", "semanticas", "gradiente", "contraste", "wcag", "aa", "aaa", "tema", "claro", "escuro"],
      css: "foundation/styles/f1-foundation.css",
      js: "foundation/scripts/f1-foundation.js",
      href: "foundation/index.html#color-palettes",
      docPath: "docs/foundation/cores/color-palettes.md",
      doc: "docs/foundation/cores/color-palettes.md",
      status: "ready",
      related: ["surface-appearance", "visual-identity"]
    },
    {
      id: "typography-system",
      number: "F02",
      name: "Sistema Tipográfico",
      title: "Sistema Tipográfico",
      segment: "foundation",
      category: "tipografia",
      categoryLabel: "Tipografia",
      summary: "Pareamento display, corpo e mono, hierarquia H1–H6 e escala modular fluida com clamp() em viewport simulada.",
      tags: ["tipografia", "fonte", "pareamento", "hierarquia", "escala modular", "clamp", "peso", "line-height", "letter-spacing", "responsivo"],
      css: "foundation/styles/f1-foundation.css",
      js: "foundation/scripts/f1-foundation.js",
      href: "foundation/index.html#typography-system",
      docPath: "docs/foundation/tipografia/typography-system.md",
      doc: "docs/foundation/tipografia/typography-system.md",
      status: "ready",
      related: ["spacing-dimensions", "visual-identity"]
    },
    {
      id: "spacing-dimensions",
      number: "F03",
      name: "Espaçamento & Dimensões",
      title: "Espaçamento & Dimensões",
      segment: "foundation",
      category: "espacamento",
      categoryLabel: "Espaçamento",
      summary: "Escala de 4/8 px, padding, margin, gap, min-width e max-width, com densidade compacta, padrão ou ampla e medidas reais.",
      tags: ["espacamento", "spacing", "escala", "padding", "margin", "gap", "densidade", "compacto", "amplo", "dimensoes", "max-width"],
      css: "foundation/styles/f1-foundation.css",
      js: "foundation/scripts/f1-foundation.js",
      href: "foundation/index.html#spacing-dimensions",
      docPath: "docs/foundation/espacamento/spacing-dimensions.md",
      doc: "docs/foundation/espacamento/spacing-dimensions.md",
      status: "ready",
      related: ["layout-systems", "typography-system"]
    },
    {
      id: "layout-systems",
      number: "F04",
      name: "Grids, Flex & Containers",
      title: "Grids, Flex & Containers",
      segment: "foundation",
      category: "layouts",
      categoryLabel: "Layouts",
      summary: "Container, grade de 12 colunas, flex e auto-fit com breakpoints simulados e sobreposição de colunas.",
      tags: ["layout", "grid", "grade", "flex", "container", "colunas", "auto-fit", "minmax", "breakpoint", "responsivo", "alinhamento"],
      css: "foundation/styles/f1-foundation.css",
      js: "foundation/scripts/f1-foundation.js",
      href: "foundation/index.html#layout-systems",
      docPath: "docs/foundation/layouts/layout-systems.md",
      doc: "docs/foundation/layouts/layout-systems.md",
      status: "ready",
      related: ["spacing-dimensions", "technical-systems"]
    },
    {
      id: "surface-appearance",
      number: "F05",
      name: "Superfícies, Bordas & Elevação",
      title: "Superfícies, Bordas & Elevação",
      segment: "foundation",
      category: "aparencia",
      categoryLabel: "Aparência",
      summary: "Bordas, raios, elevação de 0 a 4, estilos de superfície, fundos, opacidade, divisórias e contorno de foco.",
      tags: ["superficie", "borda", "raio", "radius", "sombra", "elevacao", "elevation", "opacidade", "divisoria", "foco", "vidro"],
      css: "foundation/styles/f1-foundation.css",
      js: "foundation/scripts/f1-foundation.js",
      href: "foundation/index.html#surface-appearance",
      docPath: "docs/foundation/aparencia/surface-appearance.md",
      doc: "docs/foundation/aparencia/surface-appearance.md",
      status: "ready",
      related: ["color-palettes", "technical-systems"]
    },
    {
      id: "technical-systems",
      number: "F06",
      name: "Tokens, Z-index, Motion & Acessibilidade",
      title: "Tokens, Z-index, Motion & Acessibilidade",
      segment: "foundation",
      category: "tecnico",
      categoryLabel: "Técnico",
      summary: "Camadas de tokens, pilha de z-index, durações e curvas com movimento reduzido, ícones e mínimos de acessibilidade.",
      tags: ["tokens", "variaveis", "z-index", "camadas", "motion", "movimento", "easing", "duracao", "reduced motion", "icones", "acessibilidade", "toque"],
      css: "foundation/styles/f1-foundation.css",
      js: "foundation/scripts/f1-foundation.js",
      href: "foundation/index.html#technical-systems",
      docPath: "docs/foundation/tecnico/technical-systems.md",
      doc: "docs/foundation/tecnico/technical-systems.md",
      status: "ready",
      related: ["surface-appearance", "layout-systems"]
    },
    {
      id: "visual-identity",
      number: "F07",
      name: "Hierarquia, Ritmo & Troca de Marca",
      title: "Hierarquia, Ritmo & Troca de Marca",
      segment: "foundation",
      category: "identidade",
      categoryLabel: "Identidade",
      summary: "Hierarquia, densidade, respiro e ritmo, com troca ao vivo entre Editorial, SaaS Frio e Marca Quente só por tokens.",
      tags: ["identidade", "marca", "branding", "tema", "tokens", "hierarquia", "ritmo", "densidade", "respiro", "consistencia", "editorial", "saas"],
      css: "foundation/styles/f1-foundation.css",
      js: "foundation/scripts/f1-foundation.js",
      href: "foundation/index.html#visual-identity",
      docPath: "docs/foundation/identidade/visual-identity.md",
      doc: "docs/foundation/identidade/visual-identity.md",
      status: "ready",
      related: ["color-palettes", "typography-system"]
    }
  ]);
})();

