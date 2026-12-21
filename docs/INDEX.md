# Índice Mestre para Agentes — Atelier

Este é o ponto de entrada canônico para agentes de desenvolvimento que leem, auditam ou extraem referências do **Atelier** (`FredericoPurri/good-ux`).

## 1. Princípios de Arquitetura

1. **100% `file://` sem build:** todo arquivo abre direto no navegador sem servidor local, sem bundler, sem ES Modules (`type="module"`) e sem `fetch()`/`XHR`.
2. **Carregamento clássico via `<script defer>`:** o catálogo offline vive em `data/catalog-registry.js` + `data/catalog-*.js` + `data/catalog-loader.js`, carregados antes de `scripts/00-shell.js`.
3. **Independência total dos componentes:** cada referência vive cercada em `[data-pattern="<id>"]`, usa CSS custom properties locais com fallback e não depende de utilitários compartilhados nem da capa (`styles/00-base.css` e `scripts/00-shell.js`).
4. **31 gestos originais intocados:** `styles/01..31-*.css` e `scripts/01..31-*.js` permanecem preservados sem alterações em `application/index.html`.
5. **Documentação contratual:** toda documentação de componente em `docs/<segmento>/<categoria>/<id>.md` segue obrigatoriamente `docs/_MODELO-COMPONENTE.md`, incluindo o **REPRODUCTION CONTRACT** com as 10 perguntas numeradas.

## 2. Como Consultar o Catálogo em Runtime

Com as tags `<script defer>` de `data/` carregadas, os seguintes objetos globais ficam disponíveis imediatamente:

- `window.ATELIER_CATALOG`: `{ version, segments, items }`
- `window.registerAtelierItems(items)`: registra itens no catálogo deduplicando por `segment:id`
- `window.searchAtelierCatalog(query, segmentFilter)`: busca síncrona por nome, número, ID, segmento, categoria, resumo e tags
- `window.getSegmentCounts()`: retorna `{ all, bySegment, byCategory }`
- `window.getAtelierItem(id, segmentId)`: retorna o metadado de uma referência
- `window.resolveAtelierUrl(root, relativeHref)`: resolve links relativos usando `document.body.dataset.root` (`.` na raiz, `..` nas subpastas)

## 3. Mapa dos 3 Segmentos e 21 Categorias

### Website (`website/index.html`) — Sprints W1, W2, W3
| # | Categoria | ID | Sprint |
|---|---|---|---|
| 01 | Navegação | `navegacao` | W1 |
| 02 | Hero | `hero` | W1 |
| 03 | Banners | `banners` | W1 |
| 04 | Galerias | `galerias` | W2 |
| 05 | Conteúdo | `conteudo` | W2 |
| 06 | Conversão | `conversao` | W3 |
| 07 | Visuais | `visuais` | W3 |

### Application (`application/index.html` + `application/componentes.html`) — Sprints A0, A1, A2
| # | Categoria | ID | Gestos existentes |
|---|---|---|---|
| 01 | Controles | `controles` | 7 (01, 02, 03, 04, 06, 10, 19) |
| 02 | Formulários | `formularios` | 5 (08, 12, 14, 16, 18) |
| 03 | Navegação | `navegacao` | 5 (17, 27, 29, 30, 31) |
| 04 | Sobreposições | `sobreposicoes` | 2 (07, 13) |
| 05 | Dados | `dados` | 5 (11, 20, 21, 25, 28) |
| 06 | Feedback | `feedback` | 3 (05, 15, 24) |
| 07 | Interações | `interacoes` | 4 (09, 22, 23, 26) |

### Foundation (`foundation/index.html`) — Sprint F1
| # | Categoria | ID | Sprint |
|---|---|---|---|
| 01 | Cores | `cores` | F1 |
| 02 | Tipografia | `tipografia` | F1 |
| 03 | Espaçamento | `espacamento` | F1 |
| 04 | Elevação & Bordas | `elevacao` | F1 |
| 05 | Movimento | `movimento` | F1 |
| 06 | Grade & Layout | `layout` | F1 |
| 07 | Ícones & Mídia | `midia` | F1 |

## 4. Índice Completo dos 31 Gestos Existentes (`APPLICATION`)

> Os 31 gestos abaixo já estão ativos em `application/index.html` e registrados em `data/catalog-application-gestos.js`. Seus contratos detalhados (`docs/application/<categoria>/<id>.md`) serão preenchidos na **Sprint A1** seguindo `docs/_MODELO-COMPONENTE.md`.

| Nº | ID (`data-pattern`) | Nome | Categoria | CSS | JS | Link UI | Doc planejado (A1) |
|---|---|---|---|---|---|---|---|
| 01 | `toggle-squash` | Toggle squash | `controles` | `styles/01-toggle-squash.css` | `scripts/01-toggle-squash.js` | `application/index.html#toggle-squash` | `docs/application/controles/toggle-squash.md` |
| 02 | `hold-to-confirm` | Hold to confirm | `controles` | `styles/02-hold-to-confirm.css` | `scripts/02-hold-to-confirm.js` | `application/index.html#hold-to-confirm` | `docs/application/controles/hold-to-confirm.md` |
| 03 | `magnetic-button` | Magnetic button | `controles` | `styles/03-magnetic-button.css` | `scripts/03-magnetic-button.js` | `application/index.html#magnetic-button` | `docs/application/controles/magnetic-button.md` |
| 04 | `tap-pill-glide` | Tap pill glide | `controles` | `styles/04-tap-pill-glide.css` | `scripts/04-tap-pill-glide.js` | `application/index.html#tap-pill-glide` | `docs/application/controles/tap-pill-glide.md` |
| 05 | `skeleton-handoff` | Skeleton handoff | `feedback` | `styles/05-skeleton-handoff.css` | `scripts/05-skeleton-handoff.js` | `application/index.html#skeleton-handoff` | `docs/application/feedback/skeleton-handoff.md` |
| 06 | `button-to-progress` | Button to progress | `controles` | `styles/06-button-to-progress.css` | `scripts/06-button-to-progress.js` | `application/index.html#button-to-progress` | `docs/application/controles/button-to-progress.md` |
| 07 | `origin-aware-menu` | Origin aware menu | `sobreposicoes` | `styles/07-origin-aware-menu.css` | `scripts/07-origin-aware-menu.js` | `application/index.html#origin-aware-menu` | `docs/application/sobreposicoes/origin-aware-menu.md` |
| 08 | `search-expand` | Search expand | `formularios` | `styles/08-search-expand.css` | `scripts/08-search-expand.js` | `application/index.html#search-expand` | `docs/application/formularios/search-expand.md` |
| 09 | `velocity-tilt` | Velocity tilt | `interacoes` | `styles/09-velocity-tilt.css` | `scripts/09-velocity-tilt.js` | `application/index.html#velocity-tilt` | `docs/application/interacoes/velocity-tilt.md` |
| 10 | `liquid-heart` | Liquid heart | `controles` | `styles/10-liquid-heart.css` | `scripts/10-liquid-heart.js` | `application/index.html#liquid-heart` | `docs/application/controles/liquid-heart.md` |
| 11 | `charts` | Charts | `dados` | `styles/11-charts.css` | `scripts/11-charts.js` | `application/index.html#charts` | `docs/application/dados/charts.md` |
| 12 | `date-range` | Date range | `formularios` | `styles/12-date-range.css` | `scripts/12-date-range.js` | `application/index.html#date-range` | `docs/application/formularios/date-range.md` |
| 13 | `modal-open` | Modal open | `sobreposicoes` | `styles/13-modal-open.css` | `scripts/13-modal-open.js` | `application/index.html#modal-open` | `docs/application/sobreposicoes/modal-open.md` |
| 14 | `dropdown` | Dropdown | `formularios` | `styles/14-dropdown.css` | `scripts/14-dropdown.js` | `application/index.html#dropdown` | `docs/application/formularios/dropdown.md` |
| 15 | `loading-screen` | Loading screen | `feedback` | `styles/15-loading-screen.css` | `scripts/15-loading-screen.js` | `application/index.html#loading-screen` | `docs/application/feedback/loading-screen.md` |
| 16 | `select-modes` | Select modes | `formularios` | `styles/16-select-modes.css` | `scripts/16-select-modes.js` | `application/index.html#select-modes` | `docs/application/formularios/select-modes.md` |
| 17 | `sidebar-collapse` | Sidebar collapse | `navegacao` | `styles/17-sidebar-collapse.css` | `scripts/17-sidebar-collapse.js` | `application/index.html#sidebar-collapse` | `docs/application/navegacao/sidebar-collapse.md` |
| 18 | `input-shake` | Input shake | `formularios` | `styles/18-input-shake.css` | `scripts/18-input-shake.js` | `application/index.html#input-shake` | `docs/application/formularios/input-shake.md` |
| 19 | `dark-wipe` | Dark mode wipe | `controles` | `styles/19-dark-wipe.css` | `scripts/19-dark-wipe.js` | `application/index.html#dark-wipe` | `docs/application/controles/dark-wipe.md` |
| 20 | `number-odometer` | Number odometer | `dados` | `styles/20-number-odometer.css` | `scripts/20-number-odometer.js` | `application/index.html#number-odometer` | `docs/application/dados/number-odometer.md` |
| 21 | `text-decode` | Text decode | `dados` | `styles/21-text-decode.css` | `scripts/21-text-decode.js` | `application/index.html#text-decode` | `docs/application/dados/text-decode.md` |
| 22 | `drag-lift` | Drag lift | `interacoes` | `styles/22-drag-lift.css` | `scripts/22-drag-lift.js` | `application/index.html#drag-lift` | `docs/application/interacoes/drag-lift.md` |
| 23 | `swipe-actions` | Swipe actions | `interacoes` | `styles/23-swipe-actions.css` | `scripts/23-swipe-actions.js` | `application/index.html#swipe-actions` | `docs/application/interacoes/swipe-actions.md` |
| 24 | `checkmark-draw` | Checkmark draw | `feedback` | `styles/24-checkmark-draw.css` | `scripts/24-checkmark-draw.js` | `application/index.html#checkmark-draw` | `docs/application/feedback/checkmark-draw.md` |
| 25 | `carousel-depth` | Carousel depth | `dados` | `styles/25-carousel-depth.css` | `scripts/25-carousel-depth.js` | `application/index.html#carousel-depth` | `docs/application/dados/carousel-depth.md` |
| 26 | `delete-collapse` | Delete collapse | `interacoes` | `styles/26-delete-collapse.css` | `scripts/26-delete-collapse.js` | `application/index.html#delete-collapse` | `docs/application/interacoes/delete-collapse.md` |
| 27 | `nested-accordion` | Nested accordion | `navegacao` | `styles/27-nested-accordion.css` | `scripts/27-nested-accordion.js` | `application/index.html#nested-accordion` | `docs/application/navegacao/nested-accordion.md` |
| 28 | `hover-reveal` | Hover reveal | `dados` | `styles/28-hover-reveal.css` | `scripts/28-hover-reveal.js` | `application/index.html#hover-reveal` | `docs/application/dados/hover-reveal.md` |
| 29 | `breadcrumb-morph` | Breadcrumb morph | `navegacao` | `styles/29-breadcrumb-morph.css` | `scripts/29-breadcrumb-morph.js` | `application/index.html#breadcrumb-morph` | `docs/application/navegacao/breadcrumb-morph.md` |
| 30 | `offcanvas` | Offcanvas drawer | `navegacao` | `styles/30-offcanvas.css` | `scripts/30-offcanvas.js` | `application/index.html#offcanvas` | `docs/application/navegacao/offcanvas.md` |
| 31 | `scrollspy` | Scrollspy navigation | `navegacao` | `styles/31-scrollspy.css` | `scripts/31-scrollspy.js` | `application/index.html#scrollspy` | `docs/application/navegacao/scrollspy.md` |

## 5. Convenções da Casca Reutilizável (`00-base.css` + `00-shell.js`)

Sprints futuras (`F1`, `A1`, `A2`, `W1`, `W2`, `W3`) devem reutilizar diretamente os recursos nativos da casca:

- **Raiz relativa:** declarar `<body data-root=".." data-segment="<segmento>">` em subpastas (e `data-root="."` na raiz).
- **Filtro por categoria:** colocar `data-category="<id>"` em cada `<section class="pattern">` e nos `<li>` do trilho, mais chips `[data-cat-filter="<id>"]`.
- **Tabs de variação:** usar `[data-variant-tabs]` com `button[role="tab"][data-variant-target="<v>"]` alternando `[data-variant-panel="<v>"]` dentro de `.pattern__stage`.
- **Contrato na ficha:** incluir `<details class="contract"><summary>Contrato de reprodução</summary><div class="contract__body">...</div></details>` em `<aside class="notes">` e chips `.related-chips` / `.related-chip`.
- **Visualização focada:** incluir `<button type="button" class="pattern__focus-btn" data-pattern-focus aria-pressed="false">Focar</button>` em `<header class="pattern__head">` e o banner `[data-focus-banner]` no topo do `<main>`.
