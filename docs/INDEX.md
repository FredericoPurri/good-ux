<div align="center">

# Índice Mestre para Agentes — Atelier

**Ponto de entrada canônico** para agentes de desenvolvimento e humanos que leem, auditam ou extraem referências do **Atelier** (`FredericoPurri/good-ux`).

**81 referências vivas** · **29 Website** · **45 Application** · **7 Foundation** · 11 páginas HTML abertas por `file://`

[Visão geral](../README.md) · [Mapa das páginas](#3-mapa-das-11-páginas-html) · [Website](#4-website--29-referências) · [Application](#5-application--45-referências-31-gestos-originais--14-componentes-funcionais) · [Foundation](#6-foundation--7-referências-foundationindexhtml)

</div>

[![Capa do Atelier com a busca global pelas 81 referências e os cartões dos segmentos Website, Application e Foundation](assets/hub.webp)](../index.html)

Cada referência tem um **ID** (por exemplo `W2-06`) que aparece no título dela e no nome dos seus arquivos CSS e JS. Não há ficha separada: a documentação de cada item está nos **comentários bem explicados** do CSS e do JS desse item (o que faz, estrutura HTML, comportamento, estados, acessibilidade e cuidados). Ao lado de cada título há o botão **Copiar ID**, que copia o ID e o título juntos para colar no pedido a um agente. Esse botão é o item **A2-14 · Copiar ID**, e o próprio Ateliê o usa ao lado de todos os títulos.

**Para um agente:** busque o ID no diretório do repositório (por exemplo `rg -il "w2-06" .` ou pelo nome do arquivo). A busca encontra o CSS e o JS do item, que dizem em quais página e âncora está o HTML dele. As tabelas abaixo levam de cada ID aos arquivos e à página ao vivo.

| Segmento | Onde está o mapa | Referências | Página ao vivo |
|---|---|---|---|
| **Website** | [§ 4 · Website](#4-website--29-referências) | 29 | [`website/index.html`](../website/index.html) |
| **Application** | [§ 5 · Application](#5-application--45-referências-31-gestos-originais--14-componentes-funcionais) | 45 (31 gestos originais + 14 componentes) | [`application/index.html`](../application/index.html) |
| **Foundation** | [§ 6 · Foundation](#6-foundation--7-referências-foundationindexhtml) | 7 | [`foundation/index.html`](../foundation/index.html) |


## 1. Princípios de Arquitetura

1. **100% `file://` sem build:** todo arquivo abre direto no navegador sem servidor local, sem bundler, sem ES Modules (`type="module"`) e sem `fetch()`/`XHR`.
2. **Carregamento clássico via `<script defer>`:** o catálogo offline vive em `data/catalog-registry.js` + `data/catalog-*.js` + `data/catalog-loader.js`, carregados antes de `scripts/00-shell.js`.
3. **Independência total dos componentes:** cada referência vive cercada em `[data-pattern="<id>"]`, usa CSS custom properties locais com fallback e não depende de utilitários compartilhados nem da casca (`styles/00-base.css` e `scripts/00-shell.js`).
4. **Um CSS e um JS por item:** cada item tem arquivos próprios com o ID no nome. Application: `styles/A1-NN-<slug>.css` e `scripts/A1-NN-<slug>.js` (A1-01 a A1-31, os 31 gestos) e `styles/A2-NN-<slug>.css` e `scripts/A2-NN-<slug>.js` (A2-01 a A2-14, os 14 componentes). Website: `website/styles/<ID>-<slug>.css` e `website/scripts/<ID>-<slug>.js`. Foundation: `foundation/styles/f0N-<slug>.css` e `foundation/scripts/f0N-<slug>.js` (nomes em minúsculas; a busca sem diferenciar maiúsculas encontra o ID).
5. **Documentação nos comentários:** a explicação para replicar cada item fica nos comentários do CSS e do JS dele, sempre com o ID. O HTML do item fica na `<section>` dele na página ao vivo, marcada com o ID em comentário; os comentários do CSS e do JS indicam essa página e âncora.

## 2. Como Consultar o Catálogo em Runtime

Com as tags `<script defer>` de `data/` carregadas, os seguintes objetos globais ficam disponíveis imediatamente:

- `window.ATELIER_CATALOG`: `{ version, segments, items }` (81 itens)
- `window.registerAtelierItems(items)`: registra itens no catálogo deduplicando por `segment:id`
- `window.searchAtelierCatalog(query, segmentFilter)`: busca síncrona por nome, número, ID, segmento, categoria, resumo e tags
- `window.getSegmentCounts()`: retorna `{ all, bySegment, byCategory }`
- `window.getAtelierItem(id, segmentId)`: retorna o metadado de uma referência
- `window.resolveAtelierUrl(root, relativeHref)`: resolve links relativos usando `document.body.dataset.root` (`.` na raiz, `..` nas subpastas)

## 3. Mapa das 11 Páginas HTML

| Segmento | Página HTML | Papel | Referências |
|---|---|---|---|
| Hub Geral | `index.html` | Entrada principal, busca global (81 itens) e cartões dos 3 segmentos | 81 (índice global) |
| Website | `website/index.html` | Hub do segmento Website com filtro por categoria e texto | 29 (índice Website) |
| Website | `website/navegacao.html` | Estrutura & Navegação | 5 |
| Website | `website/hero.html` | Seções Hero | 3 |
| Website | `website/banners.html` | Banners & Faixas | 2 |
| Website | `website/galerias.html` | Carousels & Galerias | 4 |
| Website | `website/conteudo.html` | Apresentação de Conteúdo | 7 |
| Website | `website/conversao.html` | Conversão & Comunicação | 4 |
| Website | `website/visuais.html` | Visuais Complementares | 4 |
| Application | `application/index.html` | 45 referências juntas: 31 gestos (A1-01 a A1-31, `styles/A1-*` + `scripts/A1-*`) e 14 componentes (A2-01 a A2-14, `styles/A2-*` + `scripts/A2-*`) | 45 |
| Foundation | `foundation/index.html` | Configurador: as 7 referências são etapas de um formulário (cores, tipografia, espaço, layouts, superfícies, técnico, identidade) que gera um `.md` | 7 |

## 4. WEBSITE — 29 Referências

### Navegação (`navegacao` · `website/navegacao.html` · 5)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| W1-01 | `site-header` | Website Header & Navigation Bar | `website/navegacao.html#site-header` | `website/styles/W1-01-site-header.css` | `website/scripts/W1-01-site-header.js` |
| W1-02 | `mega-menu` | Mega Menu & Navigation Variations | `website/navegacao.html#mega-menu` | `website/styles/W1-02-mega-menu.css` | `website/scripts/W1-02-mega-menu.js` |
| W1-03 | `floating-nav` | Floating Navigation | `website/navegacao.html#floating-nav` | `website/styles/W1-03-floating-nav.css` | `website/scripts/W1-03-floating-nav.js` |
| W1-04 | `announcement-bar` | Announcement Bar | `website/navegacao.html#announcement-bar` | `website/styles/W1-04-announcement-bar.css` | `website/scripts/W1-04-announcement-bar.js` |
| W1-05 | `site-footer` | Website Footer | `website/navegacao.html#site-footer` | `website/styles/W1-05-site-footer.css` | `website/scripts/W1-05-site-footer.js` |

### Hero (`hero` · `website/hero.html` · 3)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| W1-06 | `hero-editorial` | Hero Sections (Editorial, Imagem & Fullscreen) | `website/hero.html#hero-editorial` | `website/styles/W1-06-hero-editorial.css` | `website/scripts/W1-06-hero-editorial.js` |
| W1-07 | `hero-split` | Split Hero & Product Showcase Hero | `website/hero.html#hero-split` | `website/styles/W1-07-hero-split.css` | `website/scripts/W1-07-hero-split.js` |
| W1-08 | `hero-motion` | Video Hero & Animated Hero | `website/hero.html#hero-motion` | `website/styles/W1-08-hero-motion.css` | `website/scripts/W1-08-hero-motion.js` |

### Banners (`banners` · `website/banners.html` · 2)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| W1-09 | `banner-promo` | Promotional & Announcement Banners | `website/banners.html#banner-promo` | `website/styles/W1-09-banner-promo.css` | `website/scripts/W1-09-banner-promo.js` |
| W1-10 | `banner-cta` | CTA, Full-width, Image & Split Banners | `website/banners.html#banner-cta` | `website/styles/W1-10-banner-cta.css` | `website/scripts/W1-10-banner-cta.js` |

### Galerias & Carousels (`galerias` · `website/galerias.html` · 4)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| W2-01 | `carousel-showcase` | Image, Product, Content & Testimonial Carousels | `website/galerias.html#carousel-showcase` | `website/styles/W2-01-carousel-showcase.css` | `website/scripts/W2-01-carousel-showcase.js` |
| W2-02 | `fullscreen-slider` | Fullscreen Slider | `website/galerias.html#fullscreen-slider` | `website/styles/W2-02-fullscreen-slider.css` | `website/scripts/W2-02-fullscreen-slider.js` |
| W2-03 | `image-gallery` | Image Galleries & Masonry Galleries | `website/galerias.html#image-gallery` | `website/styles/W2-03-image-gallery.css` | `website/scripts/W2-03-image-gallery.js` |
| W2-04 | `before-after` | Before and After Gallery | `website/galerias.html#before-after` | `website/styles/W2-04-before-after.css` | `website/scripts/W2-04-before-after.js` |

### Apresentação de Conteúdo (`conteudo` · `website/conteudo.html` · 7)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| W2-05 | `feature-benefits` | Feature, Benefits & Alternating Image/Text Sections | `website/conteudo.html#feature-benefits` | `website/styles/W2-05-feature-benefits.css` | `website/scripts/W2-05-feature-benefits.js` |
| W2-06 | `editorial-showcases` | Editorial, Product & Service Showcases | `website/conteudo.html#editorial-showcases` | `website/styles/W2-06-editorial-showcases.css` | `website/scripts/W2-06-editorial-showcases.js` |
| W2-07 | `team-stats-logos` | Team, Statistics, Logo Wall & Client Showcases | `website/conteudo.html#team-stats-logos` | `website/styles/W2-07-team-stats-logos.css` | `website/scripts/W2-07-team-stats-logos.js` |
| W2-08 | `testimonials-cases` | Testimonials & Case Studies | `website/conteudo.html#testimonials-cases` | `website/styles/W2-08-testimonials-cases.css` | `website/scripts/W2-08-testimonials-cases.js` |
| W2-09 | `timeline-section` | Timeline Section | `website/conteudo.html#timeline-section` | `website/styles/W2-09-timeline-section.css` | `website/scripts/W2-09-timeline-section.js` |
| W2-10 | `pricing-comparison` | Pricing & Comparison Sections | `website/conteudo.html#pricing-comparison` | `website/styles/W2-10-pricing-comparison.css` | `website/scripts/W2-10-pricing-comparison.js` |
| W2-11 | `faq-section` | FAQ Section | `website/conteudo.html#faq-section` | `website/styles/W2-11-faq-section.css` | `website/scripts/W2-11-faq-section.js` |

### Conversão & Comunicação (`conversao` · `website/conversao.html` · 4)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| W3-01 | `cta-section` | CTA Section | `website/conversao.html#cta-section` | `website/styles/W3-01-cta-section.css` | `website/scripts/W3-01-cta-section.js` |
| W3-02 | `newsletter-capture` | Newsletter Capture | `website/conversao.html#newsletter-capture` | `website/styles/W3-02-newsletter-capture.css` | `website/scripts/W3-02-newsletter-capture.js` |
| W3-03 | `contact-section` | Contact Section | `website/conversao.html#contact-section` | `website/styles/W3-03-contact-section.css` | `website/scripts/W3-03-contact-section.js` |
| W3-04 | `trust-social-proof` | Trust & Social Proof | `website/conversao.html#trust-social-proof` | `website/styles/W3-04-trust-social-proof.css` | `website/scripts/W3-04-trust-social-proof.js` |

### Visuais Complementares (`visuais` · `website/visuais.html` · 4)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| W3-05 | `background-patterns` | Background Patterns | `website/visuais.html#background-patterns` | `website/styles/W3-05-background-patterns.css` | `website/scripts/W3-05-background-patterns.js` |
| W3-06 | `image-masks` | Image Masks & Transitions | `website/visuais.html#image-masks` | `website/styles/W3-06-image-masks.css` | `website/scripts/W3-06-image-masks.js` |
| W3-07 | `scroll-parallax` | Scroll Reveals & Parallax | `website/visuais.html#scroll-parallax` | `website/styles/W3-07-scroll-parallax.css` | `website/scripts/W3-07-scroll-parallax.js` |
| W3-08 | `floating-animated-bg` | Floating & Animated BG | `website/visuais.html#floating-animated-bg` | `website/styles/W3-08-floating-animated-bg.css` | `website/scripts/W3-08-floating-animated-bg.js` |

## 5. APPLICATION — 45 Referências (31 Gestos Originais + 14 Componentes Funcionais)

### Controles (`controles` · 9)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| A1-01 | `toggle-squash` | Toggle squash | `application/index.html#toggle-squash` | `styles/A1-01-toggle-squash.css` | `scripts/A1-01-toggle-squash.js` |
| A1-02 | `hold-to-confirm` | Hold to confirm | `application/index.html#hold-to-confirm` | `styles/A1-02-hold-to-confirm.css` | `scripts/A1-02-hold-to-confirm.js` |
| A1-03 | `magnetic-button` | Magnetic button | `application/index.html#magnetic-button` | `styles/A1-03-magnetic-button.css` | `scripts/A1-03-magnetic-button.js` |
| A1-04 | `tap-pill-glide` | Tap pill glide | `application/index.html#tap-pill-glide` | `styles/A1-04-tap-pill-glide.css` | `scripts/A1-04-tap-pill-glide.js` |
| A1-06 | `button-to-progress` | Button to progress | `application/index.html#button-to-progress` | `styles/A1-06-button-to-progress.css` | `scripts/A1-06-button-to-progress.js` |
| A1-10 | `liquid-heart` | Liquid heart | `application/index.html#liquid-heart` | `styles/A1-10-liquid-heart.css` | `scripts/A1-10-liquid-heart.js` |
| A1-19 | `dark-wipe` | Dark mode wipe | `application/index.html#dark-wipe` | `styles/A1-19-dark-wipe.css` | `scripts/A1-19-dark-wipe.js` |
| A2-01 | `buttons-groups` | Buttons & Button Groups | `application/index.html#buttons-groups` | `styles/A2-01-buttons-groups.css` | `scripts/A2-01-buttons-groups.js` |
| A2-02 | `choice-controls` | Checkboxes, Radio Buttons & Range Slider | `application/index.html#choice-controls` | `styles/A2-02-choice-controls.css` | `scripts/A2-02-choice-controls.js` |

### Formulários (`formularios` · 8)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| A1-08 | `search-expand` | Search expand | `application/index.html#search-expand` | `styles/A1-08-search-expand.css` | `scripts/A1-08-search-expand.js` |
| A1-12 | `date-range` | Date range | `application/index.html#date-range` | `styles/A1-12-date-range.css` | `scripts/A1-12-date-range.js` |
| A1-14 | `dropdown` | Dropdown | `application/index.html#dropdown` | `styles/A1-14-dropdown.css` | `scripts/A1-14-dropdown.js` |
| A1-16 | `select-modes` | Select modes | `application/index.html#select-modes` | `styles/A1-16-select-modes.css` | `scripts/A1-16-select-modes.js` |
| A1-18 | `input-shake` | Input shake | `application/index.html#input-shake` | `styles/A1-18-input-shake.css` | `scripts/A1-18-input-shake.js` |
| A2-03 | `form-inputs-masks` | Text Inputs, Textarea, Masks & Validation States | `application/index.html#form-inputs-masks` | `styles/A2-03-form-inputs-masks.css` | `scripts/A2-03-form-inputs-masks.js` |
| A2-04 | `multi-step-form` | Multi-step Form Wizard | `application/index.html#multi-step-form` | `styles/A2-04-multi-step-form.css` | `scripts/A2-04-multi-step-form.js` |
| A2-05 | `file-upload` | File Upload (Drag & Drop) | `application/index.html#file-upload` | `styles/A2-05-file-upload.css` | `scripts/A2-05-file-upload.js` |

### Navegação (`navegacao` · 8)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| A1-17 | `sidebar-collapse` | Sidebar collapse | `application/index.html#sidebar-collapse` | `styles/A1-17-sidebar-collapse.css` | `scripts/A1-17-sidebar-collapse.js` |
| A1-27 | `nested-accordion` | Nested accordion | `application/index.html#nested-accordion` | `styles/A1-27-nested-accordion.css` | `scripts/A1-27-nested-accordion.js` |
| A1-29 | `breadcrumb-morph` | Breadcrumb morph | `application/index.html#breadcrumb-morph` | `styles/A1-29-breadcrumb-morph.css` | `scripts/A1-29-breadcrumb-morph.js` |
| A1-30 | `offcanvas` | Offcanvas drawer | `application/index.html#offcanvas` | `styles/A1-30-offcanvas.css` | `scripts/A1-30-offcanvas.js` |
| A1-31 | `scrollspy` | Scrollspy navigation | `application/index.html#scrollspy` | `styles/A1-31-scrollspy.css` | `scripts/A1-31-scrollspy.js` |
| A2-06 | `tabs-aria` | Tabs ARIA | `application/index.html#tabs-aria` | `styles/A2-06-tabs-aria.css` | `scripts/A2-06-tabs-aria.js` |
| A2-07 | `pagination-bar` | Pagination | `application/index.html#pagination-bar` | `styles/A2-07-pagination-bar.css` | `scripts/A2-07-pagination-bar.js` |
| A2-08 | `command-menu` | Command Menu (Ctrl/Cmd+K) | `application/index.html#command-menu` | `styles/A2-08-command-menu.css` | `scripts/A2-08-command-menu.js` |

### Sobreposições (`sobreposicoes` · 3)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| A1-07 | `origin-aware-menu` | Origin aware menu | `application/index.html#origin-aware-menu` | `styles/A1-07-origin-aware-menu.css` | `scripts/A1-07-origin-aware-menu.js` |
| A1-13 | `modal-open` | Modal open | `application/index.html#modal-open` | `styles/A1-13-modal-open.css` | `scripts/A1-13-modal-open.js` |
| A2-09 | `popovers-tooltips` | Popovers, Tooltips & Contextual Dialog | `application/index.html#popovers-tooltips` | `styles/A2-09-popovers-tooltips.css` | `scripts/A2-09-popovers-tooltips.js` |

### Dados (`dados` · 7)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| A1-11 | `charts` | Charts | `application/index.html#charts` | `styles/A1-11-charts.css` | `scripts/A1-11-charts.js` |
| A1-20 | `number-odometer` | Number odometer | `application/index.html#number-odometer` | `styles/A1-20-number-odometer.css` | `scripts/A1-20-number-odometer.js` |
| A1-21 | `text-decode` | Text decode | `application/index.html#text-decode` | `styles/A1-21-text-decode.css` | `scripts/A1-21-text-decode.js` |
| A1-25 | `carousel-depth` | Carousel depth | `application/index.html#carousel-depth` | `styles/A1-25-carousel-depth.css` | `scripts/A1-25-carousel-depth.js` |
| A1-28 | `hover-reveal` | Hover reveal | `application/index.html#hover-reveal` | `styles/A1-28-hover-reveal.css` | `scripts/A1-28-hover-reveal.js` |
| A2-10 | `data-table` | Data Table, Badges, Status & Empty States | `application/index.html#data-table` | `styles/A2-10-data-table.css` | `scripts/A2-10-data-table.js` |
| A2-11 | `kpi-progress-cards` | Statistics Cards & Progress Indicators | `application/index.html#kpi-progress-cards` | `styles/A2-11-kpi-progress-cards.css` | `scripts/A2-11-kpi-progress-cards.js` |

### Feedback (`feedback` · 5)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| A1-05 | `skeleton-handoff` | Skeleton handoff | `application/index.html#skeleton-handoff` | `styles/A1-05-skeleton-handoff.css` | `scripts/A1-05-skeleton-handoff.js` |
| A1-15 | `loading-screen` | Loading screen | `application/index.html#loading-screen` | `styles/A1-15-loading-screen.css` | `scripts/A1-15-loading-screen.js` |
| A1-24 | `checkmark-draw` | Checkmark draw | `application/index.html#checkmark-draw` | `styles/A1-24-checkmark-draw.css` | `scripts/A1-24-checkmark-draw.js` |
| A2-12 | `toasts-notifications` | Toast Messages, Notifications & Inline Alerts | `application/index.html#toasts-notifications` | `styles/A2-12-toasts-notifications.css` | `scripts/A2-12-toasts-notifications.js` |
| A2-14 | `copy-id` | Copiar ID | `application/index.html#copy-id` | `styles/A2-14-copy-id.css` | `scripts/A2-14-copy-id.js` |

### Interações (`interacoes` · 5)

| ID | `data-pattern` | Nome | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|
| A1-09 | `velocity-tilt` | Velocity tilt | `application/index.html#velocity-tilt` | `styles/A1-09-velocity-tilt.css` | `scripts/A1-09-velocity-tilt.js` |
| A1-22 | `drag-lift` | Drag lift | `application/index.html#drag-lift` | `styles/A1-22-drag-lift.css` | `scripts/A1-22-drag-lift.js` |
| A1-23 | `swipe-actions` | Swipe actions | `application/index.html#swipe-actions` | `styles/A1-23-swipe-actions.css` | `scripts/A1-23-swipe-actions.js` |
| A1-26 | `delete-collapse` | Delete collapse | `application/index.html#delete-collapse` | `styles/A1-26-delete-collapse.css` | `scripts/A1-26-delete-collapse.js` |
| A2-13 | `resizable-panels` | Resizable Panels & Keyboard Shortcuts | `application/index.html#resizable-panels` | `styles/A2-13-resizable-panels.css` | `scripts/A2-13-resizable-panels.js` |

## 6. FOUNDATION — 7 Referências (`foundation/index.html`)

O Foundation é um configurador: cada referência abaixo é uma etapa do formulário. O estado, os tokens, a prévia, o formulário e o arquivo gerado ficam nos arquivos comuns `foundation/scripts/00-state.js`, `00-kit.js`, `00-preview.js`, `00-form.js`, `00-export.js` e `foundation/styles/00-configurator.css`.

O botão flutuante **Copiar foundation**, abaixo do botão de subir, copia a foundation aberta em Markdown, já com a apresentação para colar no prompt do agente. É o mesmo texto dos botões da etapa F07.

| ID | `data-pattern` | Nome | Categoria | Página ao vivo | CSS | JS |
|---|---|---|---|---|---|---|
| F01 | `color-palettes` | Paletas & Escalas | `cores` | `foundation/index.html#color-palettes` | `foundation/styles/F01-color-palettes.css` | `foundation/scripts/F01-color-palettes.js` |
| F02 | `typography-system` | Sistema Tipográfico | `tipografia` | `foundation/index.html#typography-system` | `foundation/styles/F02-typography-system.css` | `foundation/scripts/F02-typography-system.js` |
| F03 | `spacing-dimensions` | Espaçamento & Dimensões | `espacamento` | `foundation/index.html#spacing-dimensions` | `foundation/styles/F03-spacing-dimensions.css` | `foundation/scripts/F03-spacing-dimensions.js` |
| F04 | `layout-systems` | Grids, Flex & Containers | `layouts` | `foundation/index.html#layout-systems` | `foundation/styles/F04-layout-systems.css` | `foundation/scripts/F04-layout-systems.js` |
| F05 | `surface-appearance` | Superfícies, Bordas & Elevação | `aparencia` | `foundation/index.html#surface-appearance` | `foundation/styles/F05-surface-appearance.css` | `foundation/scripts/F05-surface-appearance.js` |
| F06 | `technical-systems` | Tokens, Z-index, Motion & Acessibilidade | `tecnico` | `foundation/index.html#technical-systems` | `foundation/styles/F06-technical-systems.css` | `foundation/scripts/F06-technical-systems.js` |
| F07 | `visual-identity` | Hierarquia, Ritmo & Troca de Marca | `identidade` | `foundation/index.html#visual-identity` | `foundation/styles/F07-visual-identity.css` | `foundation/scripts/F07-visual-identity.js` |

## 7. Convenções da Casca Reutilizável (`styles/00-base.css` + `scripts/00-shell.js`)

- **Raiz relativa:** declarar `<body data-root=".." data-segment="<segmento>">` em subpastas (e `data-root="."` na raiz).
- **Filtro por categoria:** usar `data-category="<id>"` em cada `<section class="pattern">` e nos `<li>` do trilho, mais chips `[data-cat-filter="<id>"]`.
- **Tabs de variação:** usar `[data-variant-tabs]` com `button[role="tab"][data-variant-target="<v>"]` alternando `[data-variant-panel="<v>"]` dentro de `.pattern__stage`.
- **Notas ao lado do palco:** `<aside class="notes">` com chips `.related-chips` / `.related-chip` que apontam para itens relacionados pelo ID.
- **Visualização focada:** incluir `<button type="button" class="pattern__focus-btn" data-pattern-focus aria-pressed="false">Focar</button>` em `<header class="pattern__head">` e o banner `[data-focus-banner]` no topo do `<main>`.
