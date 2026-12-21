/* ============================================================
   ATELIER · Catalog — Website · Onda W3 (Conversão e Visuais)
   8 referências (W3-01 .. W3-08) registradas em window.ATELIER_CATALOG.
   100% file:// offline — zero dependências remotas.
   ============================================================ */
(function () {
  "use strict";
  if (typeof window.registerAtelierItems !== "function") return;

  window.registerAtelierItems([
    {
      id: "cta-section",
      number: "W3-01",
      name: "CTA Section",
      segment: "website",
      category: "conversao",
      categoryLabel: "Conversão e Comunicação",
      summary: "Seções de chamada para ação e oferta com 3 variações: centrado de alto contraste, cartão promocional e layout dividido com garantias.",
      href: "website/conversao.html#cta-section",
      doc: "docs/website/conversao/cta-section.md",
      docPath: "docs/website/conversao/cta-section.md",
      tags: ["cta", "conversão", "oferta", "promocional", "botão", "garantias", "website"],
      variations: ["Centrado de alto contraste", "Cartão promocional", "Dividido com garantias"],
      related: ["banner-cta", "banner-promo", "trust-social-proof", "newsletter-capture"],
      status: "ready"
    },
    {
      id: "newsletter-capture",
      number: "W3-02",
      name: "Newsletter Capture",
      segment: "website",
      category: "conversao",
      categoryLabel: "Conversão e Comunicação",
      summary: "Captura de newsletter e geração de leads com validação em tempo real, aria-invalid, consentimento opcional e feedback sem reload.",
      href: "website/conversao.html#newsletter-capture",
      doc: "docs/website/conversao/newsletter-capture.md",
      docPath: "docs/website/conversao/newsletter-capture.md",
      tags: ["newsletter", "lead", "formulário", "validação", "e-mail", "conversão", "website"],
      variations: ["Newsletter direta", "Lead-gen multi-campo"],
      related: ["cta-section", "contact-section", "site-footer", "banner-promo"],
      status: "ready"
    },
    {
      id: "contact-section",
      number: "W3-03",
      name: "Contact Section",
      segment: "website",
      category: "conversao",
      categoryLabel: "Conversão e Comunicação",
      summary: "Seção de contato em 2 colunas com canais, horários, mapa ilustrativo SVG offline, formulário validado, contador de caracteres e envio simulado.",
      href: "website/conversao.html#contact-section",
      doc: "docs/website/conversao/contact-section.md",
      docPath: "docs/website/conversao/contact-section.md",
      tags: ["contato", "formulário", "canais", "mapa svg", "contador", "atendimento", "website"],
      variations: ["Contato completo 2 colunas", "Atendimento rápido por canal"],
      related: ["newsletter-capture", "site-footer", "trust-social-proof", "cta-section"],
      status: "ready"
    },
    {
      id: "trust-social-proof",
      number: "W3-04",
      name: "Trust & Social Proof",
      segment: "website",
      category: "conversao",
      categoryLabel: "Conversão e Comunicação",
      summary: "Indicadores de confiança (garantia, segurança, nota média com estrelas SVG acessíveis, métricas) e prova social com avatares SVG, depoimento e atividade recente.",
      href: "website/conversao.html#trust-social-proof",
      doc: "docs/website/conversao/trust-social-proof.md",
      docPath: "docs/website/conversao/trust-social-proof.md",
      tags: ["confiança", "selos", "estrelas", "depoimento", "prova social", "métricas", "website"],
      variations: ["Faixa de selos e métricas", "Prova social com depoimento e atividade"],
      related: ["cta-section", "hero-editorial", "hero-split", "contact-section"],
      status: "ready"
    },
    {
      id: "background-patterns",
      number: "W3-05",
      name: "Background Patterns",
      segment: "website",
      category: "visuais",
      categoryLabel: "Elementos Visuais Complementares",
      summary: "Padrões geométricos CSS puros (grade, pontos, diagonais), formas decorativas/blobs SVG inline e gradientes mesh com controle deslizante de intensidade.",
      href: "website/visuais.html#background-patterns",
      doc: "docs/website/visuais/background-patterns.md",
      docPath: "docs/website/visuais/background-patterns.md",
      tags: ["background", "padrão", "geométrico", "blob", "svg", "gradiente", "mesh", "visuais"],
      variations: ["Padrões geométricos CSS", "Blobs decorativos SVG", "Gradiente mesh ajustável"],
      related: ["image-masks", "floating-animated-bg", "hero-editorial", "surface-appearance"],
      status: "ready"
    },
    {
      id: "image-masks",
      number: "W3-06",
      name: "Image Masks & Transitions",
      segment: "website",
      category: "visuais",
      categoryLabel: "Elementos Visuais Complementares",
      summary: "Máscaras CSS (clip-path orgânica, diagonal e arco editorial sobre ilustração SVG offline) e transições entre seções (onda SVG, corte diagonal, cartão sobreposto).",
      href: "website/visuais.html#image-masks",
      doc: "docs/website/visuais/image-masks.md",
      docPath: "docs/website/visuais/image-masks.md",
      tags: ["máscara", "clip-path", "onda svg", "transição", "divisor", "recorte", "visuais"],
      variations: ["Máscaras de imagem", "Transições entre seções"],
      related: ["background-patterns", "hero-split", "scroll-parallax", "cta-section"],
      status: "ready"
    },
    {
      id: "scroll-parallax",
      number: "W3-07",
      name: "Scroll Reveals & Parallax",
      segment: "website",
      category: "visuais",
      categoryLabel: "Elementos Visuais Complementares",
      summary: "Palco rolável interno com revelação progressiva via IntersectionObserver (fade-up, stagger, barra de progresso), parallax suave em camadas e botão Reiniciar.",
      href: "website/visuais.html#scroll-parallax",
      doc: "docs/website/visuais/scroll-parallax.md",
      docPath: "docs/website/visuais/scroll-parallax.md",
      tags: ["scroll", "reveal", "intersectionobserver", "parallax", "progresso", "stagger", "visuais"],
      variations: ["Revelação progressiva e stagger", "Parallax suave em camadas"],
      related: ["floating-animated-bg", "hero-motion", "image-masks", "background-patterns"],
      status: "ready"
    },
    {
      id: "floating-animated-bg",
      number: "W3-08",
      name: "Floating & Animated BG",
      segment: "website",
      category: "visuais",
      categoryLabel: "Elementos Visuais Complementares",
      summary: "Elementos flutuantes sutis e fundo animado em canvas/CSS offline (aurora suave) com controle Pausar/Reproduzir obrigatório e respeito a prefers-reduced-motion.",
      href: "website/visuais.html#floating-animated-bg",
      doc: "docs/website/visuais/floating-animated-bg.md",
      docPath: "docs/website/visuais/floating-animated-bg.md",
      tags: ["flutuante", "animado", "aurora", "canvas", "pausar", "reduced-motion", "visuais"],
      variations: ["Aurora em canvas offline", "Elementos flutuantes CSS"],
      related: ["background-patterns", "scroll-parallax", "hero-motion", "cta-section"],
      status: "ready"
    }
  ]);
})();
