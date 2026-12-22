<div align="center">

# Índice Mestre para Agentes — Atelier

**Ponto de entrada canônico** para agentes de desenvolvimento e humanos que leem, auditam ou extraem referências do **Atelier** (`FredericoPurri/good-ux`).

**80 referências vivas** · **29 Website** · **44 Application** · **7 Foundation** · 12 páginas HTML abertas por `file://`

[Visão geral](../README.md) · [Mapa das páginas](#3-mapa-das-12-páginas-html) · [Website](#4-website--29-referências) · [Application](#5-application--44-referências-31-gestos-originais--13-componentes-funcionais) · [Foundation](#6-foundation--7-referências-foundationindexhtml) · [Modelo de ficha](_MODELO-COMPONENTE.md)

</div>

[![Capa do Atelier com a busca global pelas 80 referências e os cartões dos segmentos Website, Application e Foundation](assets/hub.webp)](../index.html)

Cada referência tem documentação técnica própria e um **REPRODUCTION CONTRACT** (perguntas `1.` a `10.`). Para achar uma referência, use o mapa das páginas ou vá direto ao segmento:

| Segmento | Onde está o mapa | Referências | Página ao vivo |
|---|---|---|---|
| **Website** | [§ 4 · Website](#4-website--29-referências) | 29 | [`website/index.html`](../website/index.html) |
| **Application** | [§ 5 · Application](#5-application--44-referências-31-gestos-originais--13-componentes-funcionais) | 44 (31 gestos originais + 13 componentes) | [`application/index.html`](../application/index.html) |
| **Foundation** | [§ 6 · Foundation](#6-foundation--7-referências-foundationindexhtml) | 7 | [`foundation/index.html`](../foundation/index.html) |


## 1. Princípios de Arquitetura

1. **100% `file://` sem build:** todo arquivo abre direto no navegador sem servidor local, sem bundler, sem ES Modules (`type="module"`) e sem `fetch()`/`XHR`.
2. **Carregamento clássico via `<script defer>`:** o catálogo offline vive em `data/catalog-registry.js` + `data/catalog-*.js` + `data/catalog-loader.js`, carregados antes de `scripts/00-shell.js`.
3. **Independência total dos componentes:** cada referência vive cercada em `[data-pattern="<id>"]`, usa CSS custom properties locais com fallback e não depende de utilitários compartilhados nem da casca (`styles/00-base.css` e `scripts/00-shell.js`).
4. **31 gestos originais intocados:** os 62 arquivos `styles/01..31-*.css` e `scripts/01..31-*.js` permanecem preservados sem alterações em `application/index.html`.
5. **Documentação contratual:** toda documentação de componente em `docs/<segmento>/<categoria>/<id>.md` segue obrigatoriamente [_MODELO-COMPONENTE.md](_MODELO-COMPONENTE.md), incluindo o **REPRODUCTION CONTRACT** com as 10 perguntas numeradas.

## 2. Como Consultar o Catálogo em Runtime

Com as tags `<script defer>` de `data/` carregadas, os seguintes objetos globais ficam disponíveis imediatamente:

- `window.ATELIER_CATALOG`: `{ version, segments, items }` (80 itens)
- `window.registerAtelierItems(items)`: registra itens no catálogo deduplicando por `segment:id`
- `window.searchAtelierCatalog(query, segmentFilter)`: busca síncrona por nome, número, ID, segmento, categoria, resumo e tags
- `window.getSegmentCounts()`: retorna `{ all, bySegment, byCategory }`
- `window.getAtelierItem(id, segmentId)`: retorna o metadado de uma referência
- `window.resolveAtelierUrl(root, relativeHref)`: resolve links relativos usando `document.body.dataset.root` (`.` na raiz, `..` nas subpastas)

## 3. Mapa das 12 Páginas HTML

| Segmento | Página HTML | Papel | Referências |
|---|---|---|---|
| Hub Geral | `index.html` | Entrada principal, busca global (80 itens) e cartões dos 3 segmentos | 80 (índice global) |
| Website | `website/index.html` | Hub do segmento Website com filtro por categoria e texto | 29 (índice Website) |
| Website | `website/navegacao.html` | Estrutura & Navegação | 5 |
| Website | `website/hero.html` | Seções Hero | 3 |
| Website | `website/banners.html` | Banners & Faixas | 2 |
| Website | `website/galerias.html` | Carousels & Galerias | 4 |
| Website | `website/conteudo.html` | Apresentação de Conteúdo | 7 |
| Website | `website/conversao.html` | Conversão & Comunicação | 4 |
| Website | `website/visuais.html` | Visuais Complementares | 4 |
| Application | `application/index.html` | 31 gestos originais preservados (`styles/01..31` + `scripts/01..31`) | 31 |
| Application | `application/componentes.html` | 13 componentes funcionais adicionais | 13 |
| Foundation | `foundation/index.html` | 7 sistemas de design vivos (cores, tipografia, espaço, layouts, superfícies, técnico, identidade) | 7 |

## 4. WEBSITE — 29 Referências

### Navegação (`navegacao` · `website/navegacao.html` · 5)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| W1-01 | `site-header` | Website Header & Navigation Bar | `website/navegacao.html#site-header` | `website/styles/w1-navegacao.css` | `website/scripts/w1-navegacao.js` | [website/navegacao/site-header.md](website/navegacao/site-header.md) |
| W1-02 | `mega-menu` | Mega Menu & Navigation Variations | `website/navegacao.html#mega-menu` | `website/styles/w1-navegacao.css` | `website/scripts/w1-navegacao.js` | [website/navegacao/mega-menu.md](website/navegacao/mega-menu.md) |
| W1-03 | `floating-nav` | Floating Navigation | `website/navegacao.html#floating-nav` | `website/styles/w1-navegacao.css` | `website/scripts/w1-navegacao.js` | [website/navegacao/floating-nav.md](website/navegacao/floating-nav.md) |
| W1-04 | `announcement-bar` | Announcement Bar | `website/navegacao.html#announcement-bar` | `website/styles/w1-navegacao.css` | `website/scripts/w1-navegacao.js` | [website/navegacao/announcement-bar.md](website/navegacao/announcement-bar.md) |
| W1-05 | `site-footer` | Website Footer | `website/navegacao.html#site-footer` | `website/styles/w1-navegacao.css` | `website/scripts/w1-navegacao.js` | [website/navegacao/site-footer.md](website/navegacao/site-footer.md) |

### Hero (`hero` · `website/hero.html` · 3)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| W1-06 | `hero-editorial` | Hero Sections (Editorial, Imagem & Fullscreen) | `website/hero.html#hero-editorial` | `website/styles/w1-hero.css` | `website/scripts/w1-hero.js` | [website/hero/hero-editorial.md](website/hero/hero-editorial.md) |
| W1-07 | `hero-split` | Split Hero & Product Showcase Hero | `website/hero.html#hero-split` | `website/styles/w1-hero.css` | `website/scripts/w1-hero.js` | [website/hero/hero-split.md](website/hero/hero-split.md) |
| W1-08 | `hero-motion` | Video Hero & Animated Hero | `website/hero.html#hero-motion` | `website/styles/w1-hero.css` | `website/scripts/w1-hero.js` | [website/hero/hero-motion.md](website/hero/hero-motion.md) |

### Banners (`banners` · `website/banners.html` · 2)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| W1-09 | `banner-promo` | Promotional & Announcement Banners | `website/banners.html#banner-promo` | `website/styles/w1-banners.css` | `website/scripts/w1-banners.js` | [website/banners/banner-promo.md](website/banners/banner-promo.md) |
| W1-10 | `banner-cta` | CTA, Full-width, Image & Split Banners | `website/banners.html#banner-cta` | `website/styles/w1-banners.css` | `website/scripts/w1-banners.js` | [website/banners/banner-cta.md](website/banners/banner-cta.md) |

### Galerias & Carousels (`galerias` · `website/galerias.html` · 4)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| W2-01 | `carousel-showcase` | Image, Product, Content & Testimonial Carousels | `website/galerias.html#carousel-showcase` | `website/styles/w2-galerias.css` | `website/scripts/w2-galerias.js` | [website/galerias/carousel-showcase.md](website/galerias/carousel-showcase.md) |
| W2-02 | `fullscreen-slider` | Fullscreen Slider | `website/galerias.html#fullscreen-slider` | `website/styles/w2-galerias.css` | `website/scripts/w2-galerias.js` | [website/galerias/fullscreen-slider.md](website/galerias/fullscreen-slider.md) |
| W2-03 | `image-gallery` | Image Galleries & Masonry Galleries | `website/galerias.html#image-gallery` | `website/styles/w2-galerias.css` | `website/scripts/w2-galerias.js` | [website/galerias/image-gallery.md](website/galerias/image-gallery.md) |
| W2-04 | `before-after` | Before and After Gallery | `website/galerias.html#before-after` | `website/styles/w2-galerias.css` | `website/scripts/w2-galerias.js` | [website/galerias/before-after.md](website/galerias/before-after.md) |

### Apresentação de Conteúdo (`conteudo` · `website/conteudo.html` · 7)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| W2-05 | `feature-benefits` | Feature, Benefits & Alternating Image/Text Sections | `website/conteudo.html#feature-benefits` | `website/styles/w2-conteudo.css` | `website/scripts/w2-conteudo.js` | [website/conteudo/feature-benefits.md](website/conteudo/feature-benefits.md) |
| W2-06 | `editorial-showcases` | Editorial, Product & Service Showcases | `website/conteudo.html#editorial-showcases` | `website/styles/w2-conteudo.css` | `website/scripts/w2-conteudo.js` | [website/conteudo/editorial-showcases.md](website/conteudo/editorial-showcases.md) |
| W2-07 | `team-stats-logos` | Team, Statistics, Logo Wall & Client Showcases | `website/conteudo.html#team-stats-logos` | `website/styles/w2-conteudo.css` | `website/scripts/w2-conteudo.js` | [website/conteudo/team-stats-logos.md](website/conteudo/team-stats-logos.md) |
| W2-08 | `testimonials-cases` | Testimonials & Case Studies | `website/conteudo.html#testimonials-cases` | `website/styles/w2-conteudo.css` | `website/scripts/w2-conteudo.js` | [website/conteudo/testimonials-cases.md](website/conteudo/testimonials-cases.md) |
| W2-09 | `timeline-section` | Timeline Section | `website/conteudo.html#timeline-section` | `website/styles/w2-conteudo.css` | `website/scripts/w2-conteudo.js` | [website/conteudo/timeline-section.md](website/conteudo/timeline-section.md) |
| W2-10 | `pricing-comparison` | Pricing & Comparison Sections | `website/conteudo.html#pricing-comparison` | `website/styles/w2-conteudo.css` | `website/scripts/w2-conteudo.js` | [website/conteudo/pricing-comparison.md](website/conteudo/pricing-comparison.md) |
| W2-11 | `faq-section` | FAQ Section | `website/conteudo.html#faq-section` | `website/styles/w2-conteudo.css` | `website/scripts/w2-conteudo.js` | [website/conteudo/faq-section.md](website/conteudo/faq-section.md) |

### Conversão & Comunicação (`conversao` · `website/conversao.html` · 4)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| W3-01 | `cta-section` | CTA Section | `website/conversao.html#cta-section` | `website/styles/w3-conversao.css` | `website/scripts/w3-conversao.js` | [website/conversao/cta-section.md](website/conversao/cta-section.md) |
| W3-02 | `newsletter-capture` | Newsletter Capture | `website/conversao.html#newsletter-capture` | `website/styles/w3-conversao.css` | `website/scripts/w3-conversao.js` | [website/conversao/newsletter-capture.md](website/conversao/newsletter-capture.md) |
| W3-03 | `contact-section` | Contact Section | `website/conversao.html#contact-section` | `website/styles/w3-conversao.css` | `website/scripts/w3-conversao.js` | [website/conversao/contact-section.md](website/conversao/contact-section.md) |
| W3-04 | `trust-social-proof` | Trust & Social Proof | `website/conversao.html#trust-social-proof` | `website/styles/w3-conversao.css` | `website/scripts/w3-conversao.js` | [website/conversao/trust-social-proof.md](website/conversao/trust-social-proof.md) |

### Visuais Complementares (`visuais` · `website/visuais.html` · 4)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| W3-05 | `background-patterns` | Background Patterns | `website/visuais.html#background-patterns` | `website/styles/w3-visuais.css` | `website/scripts/w3-visuais.js` | [website/visuais/background-patterns.md](website/visuais/background-patterns.md) |
| W3-06 | `image-masks` | Image Masks & Transitions | `website/visuais.html#image-masks` | `website/styles/w3-visuais.css` | `website/scripts/w3-visuais.js` | [website/visuais/image-masks.md](website/visuais/image-masks.md) |
| W3-07 | `scroll-parallax` | Scroll Reveals & Parallax | `website/visuais.html#scroll-parallax` | `website/styles/w3-visuais.css` | `website/scripts/w3-visuais.js` | [website/visuais/scroll-parallax.md](website/visuais/scroll-parallax.md) |
| W3-08 | `floating-animated-bg` | Floating & Animated BG | `website/visuais.html#floating-animated-bg` | `website/styles/w3-visuais.css` | `website/scripts/w3-visuais.js` | [website/visuais/floating-animated-bg.md](website/visuais/floating-animated-bg.md) |

## 5. APPLICATION — 44 Referências (31 Gestos Originais + 13 Componentes Funcionais)

### Controles (`controles` · 9)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| 01 | `toggle-squash` | Toggle squash | `application/index.html#toggle-squash` | `styles/01-toggle-squash.css` | `scripts/01-toggle-squash.js` | [application/controles/toggle-squash.md](application/controles/toggle-squash.md) |
| 02 | `hold-to-confirm` | Hold to confirm | `application/index.html#hold-to-confirm` | `styles/02-hold-to-confirm.css` | `scripts/02-hold-to-confirm.js` | [application/controles/hold-to-confirm.md](application/controles/hold-to-confirm.md) |
| 03 | `magnetic-button` | Magnetic button | `application/index.html#magnetic-button` | `styles/03-magnetic-button.css` | `scripts/03-magnetic-button.js` | [application/controles/magnetic-button.md](application/controles/magnetic-button.md) |
| 04 | `tap-pill-glide` | Tap pill glide | `application/index.html#tap-pill-glide` | `styles/04-tap-pill-glide.css` | `scripts/04-tap-pill-glide.js` | [application/controles/tap-pill-glide.md](application/controles/tap-pill-glide.md) |
| 06 | `button-to-progress` | Button to progress | `application/index.html#button-to-progress` | `styles/06-button-to-progress.css` | `scripts/06-button-to-progress.js` | [application/controles/button-to-progress.md](application/controles/button-to-progress.md) |
| 10 | `liquid-heart` | Liquid heart | `application/index.html#liquid-heart` | `styles/10-liquid-heart.css` | `scripts/10-liquid-heart.js` | [application/controles/liquid-heart.md](application/controles/liquid-heart.md) |
| 19 | `dark-wipe` | Dark mode wipe | `application/index.html#dark-wipe` | `styles/19-dark-wipe.css` | `scripts/19-dark-wipe.js` | [application/controles/dark-wipe.md](application/controles/dark-wipe.md) |
| A2-01 | `buttons-groups` | Buttons & Button Groups | `application/componentes.html#buttons-groups` | `application/styles/a2-controles-forms.css` | `application/scripts/a2-controles-forms.js` | [application/controles/buttons-groups.md](application/controles/buttons-groups.md) |
| A2-02 | `choice-controls` | Checkboxes, Radio Buttons & Range Slider | `application/componentes.html#choice-controls` | `application/styles/a2-controles-forms.css` | `application/scripts/a2-controles-forms.js` | [application/controles/choice-controls.md](application/controles/choice-controls.md) |

### Formulários (`formularios` · 8)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| 08 | `search-expand` | Search expand | `application/index.html#search-expand` | `styles/08-search-expand.css` | `scripts/08-search-expand.js` | [application/formularios/search-expand.md](application/formularios/search-expand.md) |
| 12 | `date-range` | Date range | `application/index.html#date-range` | `styles/12-date-range.css` | `scripts/12-date-range.js` | [application/formularios/date-range.md](application/formularios/date-range.md) |
| 14 | `dropdown` | Dropdown | `application/index.html#dropdown` | `styles/14-dropdown.css` | `scripts/14-dropdown.js` | [application/formularios/dropdown.md](application/formularios/dropdown.md) |
| 16 | `select-modes` | Select modes | `application/index.html#select-modes` | `styles/16-select-modes.css` | `scripts/16-select-modes.js` | [application/formularios/select-modes.md](application/formularios/select-modes.md) |
| 18 | `input-shake` | Input shake | `application/index.html#input-shake` | `styles/18-input-shake.css` | `scripts/18-input-shake.js` | [application/formularios/input-shake.md](application/formularios/input-shake.md) |
| A2-03 | `form-inputs-masks` | Text Inputs, Textarea, Masks & Validation States | `application/componentes.html#form-inputs-masks` | `application/styles/a2-controles-forms.css` | `application/scripts/a2-controles-forms.js` | [application/formularios/form-inputs-masks.md](application/formularios/form-inputs-masks.md) |
| A2-04 | `multi-step-form` | Multi-step Form Wizard | `application/componentes.html#multi-step-form` | `application/styles/a2-controles-forms.css` | `application/scripts/a2-controles-forms.js` | [application/formularios/multi-step-form.md](application/formularios/multi-step-form.md) |
| A2-05 | `file-upload` | File Upload (Drag & Drop) | `application/componentes.html#file-upload` | `application/styles/a2-controles-forms.css` | `application/scripts/a2-controles-forms.js` | [application/formularios/file-upload.md](application/formularios/file-upload.md) |

### Navegação (`navegacao` · 8)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| 17 | `sidebar-collapse` | Sidebar collapse | `application/index.html#sidebar-collapse` | `styles/17-sidebar-collapse.css` | `scripts/17-sidebar-collapse.js` | [application/navegacao/sidebar-collapse.md](application/navegacao/sidebar-collapse.md) |
| 27 | `nested-accordion` | Nested accordion | `application/index.html#nested-accordion` | `styles/27-nested-accordion.css` | `scripts/27-nested-accordion.js` | [application/navegacao/nested-accordion.md](application/navegacao/nested-accordion.md) |
| 29 | `breadcrumb-morph` | Breadcrumb morph | `application/index.html#breadcrumb-morph` | `styles/29-breadcrumb-morph.css` | `scripts/29-breadcrumb-morph.js` | [application/navegacao/breadcrumb-morph.md](application/navegacao/breadcrumb-morph.md) |
| 30 | `offcanvas` | Offcanvas drawer | `application/index.html#offcanvas` | `styles/30-offcanvas.css` | `scripts/30-offcanvas.js` | [application/navegacao/offcanvas.md](application/navegacao/offcanvas.md) |
| 31 | `scrollspy` | Scrollspy navigation | `application/index.html#scrollspy` | `styles/31-scrollspy.css` | `scripts/31-scrollspy.js` | [application/navegacao/scrollspy.md](application/navegacao/scrollspy.md) |
| A2-06 | `tabs-aria` | Tabs ARIA | `application/componentes.html#tabs-aria` | `application/styles/a2-nav-overlays.css` | `application/scripts/a2-nav-overlays.js` | [application/navegacao/tabs-aria.md](application/navegacao/tabs-aria.md) |
| A2-07 | `pagination-bar` | Pagination | `application/componentes.html#pagination-bar` | `application/styles/a2-nav-overlays.css` | `application/scripts/a2-nav-overlays.js` | [application/navegacao/pagination-bar.md](application/navegacao/pagination-bar.md) |
| A2-08 | `command-menu` | Command Menu (Ctrl/Cmd+K) | `application/componentes.html#command-menu` | `application/styles/a2-nav-overlays.css` | `application/scripts/a2-nav-overlays.js` | [application/navegacao/command-menu.md](application/navegacao/command-menu.md) |

### Sobreposições (`sobreposicoes` · 3)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| 07 | `origin-aware-menu` | Origin aware menu | `application/index.html#origin-aware-menu` | `styles/07-origin-aware-menu.css` | `scripts/07-origin-aware-menu.js` | [application/sobreposicoes/origin-aware-menu.md](application/sobreposicoes/origin-aware-menu.md) |
| 13 | `modal-open` | Modal open | `application/index.html#modal-open` | `styles/13-modal-open.css` | `scripts/13-modal-open.js` | [application/sobreposicoes/modal-open.md](application/sobreposicoes/modal-open.md) |
| A2-09 | `popovers-tooltips` | Popovers, Tooltips & Contextual Dialog | `application/componentes.html#popovers-tooltips` | `application/styles/a2-nav-overlays.css` | `application/scripts/a2-nav-overlays.js` | [application/sobreposicoes/popovers-tooltips.md](application/sobreposicoes/popovers-tooltips.md) |

### Dados (`dados` · 7)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| 11 | `charts` | Charts | `application/index.html#charts` | `styles/11-charts.css` | `scripts/11-charts.js` | [application/dados/charts.md](application/dados/charts.md) |
| 20 | `number-odometer` | Number odometer | `application/index.html#number-odometer` | `styles/20-number-odometer.css` | `scripts/20-number-odometer.js` | [application/dados/number-odometer.md](application/dados/number-odometer.md) |
| 21 | `text-decode` | Text decode | `application/index.html#text-decode` | `styles/21-text-decode.css` | `scripts/21-text-decode.js` | [application/dados/text-decode.md](application/dados/text-decode.md) |
| 25 | `carousel-depth` | Carousel depth | `application/index.html#carousel-depth` | `styles/25-carousel-depth.css` | `scripts/25-carousel-depth.js` | [application/dados/carousel-depth.md](application/dados/carousel-depth.md) |
| 28 | `hover-reveal` | Hover reveal | `application/index.html#hover-reveal` | `styles/28-hover-reveal.css` | `scripts/28-hover-reveal.js` | [application/dados/hover-reveal.md](application/dados/hover-reveal.md) |
| A2-10 | `data-table` | Data Table, Badges, Status & Empty States | `application/componentes.html#data-table` | `application/styles/a2-dados-feedback.css` | `application/scripts/a2-dados-feedback.js` | [application/dados/data-table.md](application/dados/data-table.md) |
| A2-11 | `kpi-progress-cards` | Statistics Cards & Progress Indicators | `application/componentes.html#kpi-progress-cards` | `application/styles/a2-dados-feedback.css` | `application/scripts/a2-dados-feedback.js` | [application/dados/kpi-progress-cards.md](application/dados/kpi-progress-cards.md) |

### Feedback (`feedback` · 4)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| 05 | `skeleton-handoff` | Skeleton handoff | `application/index.html#skeleton-handoff` | `styles/05-skeleton-handoff.css` | `scripts/05-skeleton-handoff.js` | [application/feedback/skeleton-handoff.md](application/feedback/skeleton-handoff.md) |
| 15 | `loading-screen` | Loading screen | `application/index.html#loading-screen` | `styles/15-loading-screen.css` | `scripts/15-loading-screen.js` | [application/feedback/loading-screen.md](application/feedback/loading-screen.md) |
| 24 | `checkmark-draw` | Checkmark draw | `application/index.html#checkmark-draw` | `styles/24-checkmark-draw.css` | `scripts/24-checkmark-draw.js` | [application/feedback/checkmark-draw.md](application/feedback/checkmark-draw.md) |
| A2-12 | `toasts-notifications` | Toast Messages, Notifications & Inline Alerts | `application/componentes.html#toasts-notifications` | `application/styles/a2-dados-feedback.css` | `application/scripts/a2-dados-feedback.js` | [application/feedback/toasts-notifications.md](application/feedback/toasts-notifications.md) |

### Interações (`interacoes` · 5)

| Nº | ID (`data-pattern`) | Nome | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|
| 09 | `velocity-tilt` | Velocity tilt | `application/index.html#velocity-tilt` | `styles/09-velocity-tilt.css` | `scripts/09-velocity-tilt.js` | [application/interacoes/velocity-tilt.md](application/interacoes/velocity-tilt.md) |
| 22 | `drag-lift` | Drag lift | `application/index.html#drag-lift` | `styles/22-drag-lift.css` | `scripts/22-drag-lift.js` | [application/interacoes/drag-lift.md](application/interacoes/drag-lift.md) |
| 23 | `swipe-actions` | Swipe actions | `application/index.html#swipe-actions` | `styles/23-swipe-actions.css` | `scripts/23-swipe-actions.js` | [application/interacoes/swipe-actions.md](application/interacoes/swipe-actions.md) |
| 26 | `delete-collapse` | Delete collapse | `application/index.html#delete-collapse` | `styles/26-delete-collapse.css` | `scripts/26-delete-collapse.js` | [application/interacoes/delete-collapse.md](application/interacoes/delete-collapse.md) |
| A2-13 | `resizable-panels` | Resizable Panels & Keyboard Shortcuts | `application/componentes.html#resizable-panels` | `application/styles/a2-dados-feedback.css` | `application/scripts/a2-dados-feedback.js` | [application/interacoes/resizable-panels.md](application/interacoes/resizable-panels.md) |

## 6. FOUNDATION — 7 Referências (`foundation/index.html`)

| Nº | ID (`data-pattern`) | Nome | Categoria | Página ao vivo | CSS | JS | Documentação |
|---|---|---|---|---|---|---|---|
| F01 | `color-palettes` | Paletas & Escalas | `cores` | `foundation/index.html#color-palettes` | `foundation/styles/f1-foundation.css` | `foundation/scripts/f1-foundation.js` | [foundation/cores/color-palettes.md](foundation/cores/color-palettes.md) |
| F02 | `typography-system` | Sistema Tipográfico | `tipografia` | `foundation/index.html#typography-system` | `foundation/styles/f1-foundation.css` | `foundation/scripts/f1-foundation.js` | [foundation/tipografia/typography-system.md](foundation/tipografia/typography-system.md) |
| F03 | `spacing-dimensions` | Espaçamento & Dimensões | `espacamento` | `foundation/index.html#spacing-dimensions` | `foundation/styles/f1-foundation.css` | `foundation/scripts/f1-foundation.js` | [foundation/espacamento/spacing-dimensions.md](foundation/espacamento/spacing-dimensions.md) |
| F04 | `layout-systems` | Grids, Flex & Containers | `layouts` | `foundation/index.html#layout-systems` | `foundation/styles/f1-foundation.css` | `foundation/scripts/f1-foundation.js` | [foundation/layouts/layout-systems.md](foundation/layouts/layout-systems.md) |
| F05 | `surface-appearance` | Superfícies, Bordas & Elevação | `aparencia` | `foundation/index.html#surface-appearance` | `foundation/styles/f1-foundation.css` | `foundation/scripts/f1-foundation.js` | [foundation/aparencia/surface-appearance.md](foundation/aparencia/surface-appearance.md) |
| F06 | `technical-systems` | Tokens, Z-index, Motion & Acessibilidade | `tecnico` | `foundation/index.html#technical-systems` | `foundation/styles/f1-foundation.css` | `foundation/scripts/f1-foundation.js` | [foundation/tecnico/technical-systems.md](foundation/tecnico/technical-systems.md) |
| F07 | `visual-identity` | Hierarquia, Ritmo & Troca de Marca | `identidade` | `foundation/index.html#visual-identity` | `foundation/styles/f1-foundation.css` | `foundation/scripts/f1-foundation.js` | [foundation/identidade/visual-identity.md](foundation/identidade/visual-identity.md) |

## 7. Convenções da Casca Reutilizável (`styles/00-base.css` + `scripts/00-shell.js`)

- **Raiz relativa:** declarar `<body data-root=".." data-segment="<segmento>">` em subpastas (e `data-root="."` na raiz).
- **Filtro por categoria:** usar `data-category="<id>"` em cada `<section class="pattern">` e nos `<li>` do trilho, mais chips `[data-cat-filter="<id>"]`.
- **Tabs de variação:** usar `[data-variant-tabs]` com `button[role="tab"][data-variant-target="<v>"]` alternando `[data-variant-panel="<v>"]` dentro de `.pattern__stage`.
- **Contrato na ficha:** incluir `<details class="contract"><summary>Contrato de reprodução</summary><div class="contract__body">...</div></details>` em `<aside class="notes">` e chips `.related-chips` / `.related-chip`.
- **Visualização focada:** incluir `<button type="button" class="pattern__focus-btn" data-pattern-focus aria-pressed="false">Focar</button>` em `<header class="pattern__head">` e o banner `[data-focus-banner]` no topo do `<main>`.
