/* ============================================================
   ATELIER · Catalog — Foundation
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
      css: "foundation/styles/F01-color-palettes.css",
      js: "foundation/scripts/F01-color-palettes.js",
      href: "foundation/index.html#color-palettes",
      docPath: "foundation/scripts/F01-color-palettes.js",
      doc: "foundation/styles/F01-color-palettes.css",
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
      css: "foundation/styles/F02-typography-system.css",
      js: "foundation/scripts/F02-typography-system.js",
      href: "foundation/index.html#typography-system",
      docPath: "foundation/scripts/F02-typography-system.js",
      doc: "foundation/styles/F02-typography-system.css",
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
      css: "foundation/styles/F03-spacing-dimensions.css",
      js: "foundation/scripts/F03-spacing-dimensions.js",
      href: "foundation/index.html#spacing-dimensions",
      docPath: "foundation/scripts/F03-spacing-dimensions.js",
      doc: "foundation/styles/F03-spacing-dimensions.css",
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
      css: "foundation/styles/F04-layout-systems.css",
      js: "foundation/scripts/F04-layout-systems.js",
      href: "foundation/index.html#layout-systems",
      docPath: "foundation/scripts/F04-layout-systems.js",
      doc: "foundation/styles/F04-layout-systems.css",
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
      css: "foundation/styles/F05-surface-appearance.css",
      js: "foundation/scripts/F05-surface-appearance.js",
      href: "foundation/index.html#surface-appearance",
      docPath: "foundation/scripts/F05-surface-appearance.js",
      doc: "foundation/styles/F05-surface-appearance.css",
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
      css: "foundation/styles/F06-technical-systems.css",
      js: "foundation/scripts/F06-technical-systems.js",
      href: "foundation/index.html#technical-systems",
      docPath: "foundation/scripts/F06-technical-systems.js",
      doc: "foundation/styles/F06-technical-systems.css",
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
      css: "foundation/styles/F07-visual-identity.css",
      js: "foundation/scripts/F07-visual-identity.js",
      href: "foundation/index.html#visual-identity",
      docPath: "foundation/scripts/F07-visual-identity.js",
      doc: "foundation/styles/F07-visual-identity.css",
      status: "ready",
      related: ["color-palettes", "typography-system"]
    }
  ]);
})();

