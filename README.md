# Atelier

Biblioteca viva de referências de frontend para humanos e agentes de desenvolvimento — **100% offline (`file://`)**, sem build, sem bundler e sem dependências externas.

Cada referência é aberta ao vivo no navegador, cercada no próprio container `[data-pattern="<id>"]`, com modo claro e escuro, suporte a `prefers-reduced-motion` e um contrato documental pronto para reprodução.

## Como abrir localmente

Abra `index.html` direto no navegador (duplo clique ou `file://`), sem servidor local nem passo de compilação. A capa carrega o catálogo síncrono em `data/`, oferece busca global pelas **80 referências** e leva diretamente a qualquer segmento ou categoria.

## Estrutura dos 3 segmentos (80 referências em 12 páginas)

| Segmento | Páginas HTML | Conteúdo | Referências |
|---|---|---|---|
| **Hub Geral** | `index.html` | Entrada principal, busca global e mapa dos 3 segmentos | 80 (índice) |
| **Website** | `website/index.html` + 7 páginas (`navegacao`, `hero`, `banners`, `galerias`, `conteudo`, `conversao`, `visuais`) | Cabeçalhos, hero, banners, carousels, galerias, conteúdo editorial, conversão e visuais complementares | **29** |
| **Application** | `application/index.html` + `application/componentes.html` | **31 gestos originais preservados** (`styles/01..31-*.css` + `scripts/01..31-*.js`) + **13 componentes funcionais** (botões, formulários, navegação, sobreposições, dados, feedback e interações) | **44** |
| **Foundation** | `foundation/index.html` | 7 sistemas de design vivos: cores, tipografia, espaçamento, layouts, superfícies, tokens técnicos e identidade visual | **7** |

## Como agentes de desenvolvimento consomem o repositório

1. **Ponto de entrada canônico:** comece por [`docs/INDEX.md`](docs/INDEX.md), que mapeia todas as **80 referências** com `id`, página HTML ao vivo, arquivos CSS/JS exatos e caminho relativo do `.md`.
2. **Modelo contratual:** toda ficha em `docs/<segmento>/<categoria>/<id>.md` segue [`docs/_MODELO-COMPONENTE.md`](docs/_MODELO-COMPONENTE.md) e traz a seção **`REPRODUCTION CONTRACT`** respondendo às perguntas numeradas `1.` a `10.` (anatomia DOM, estados, física/curvas, tokens, acessibilidade, reduced motion e limites).
3. **Contrato de independência:** cada componente vive isolado em `[data-pattern="<id>"]`, declara suas custom properties com fallback local e não depende de utilitários compartilhados nem da casca (`styles/00-base.css` e `scripts/00-shell.js`). Copie o palco, o CSS e o JS da referência desejada e adapte ao seu projeto.
4. **Catálogo offline em runtime:** os scripts clássicos (`<script defer>`) em `data/` expõem `window.ATELIER_CATALOG`, `window.searchAtelierCatalog(query, segment)` e `window.getSegmentCounts()` sem `fetch()`, sem `XMLHttpRequest` e sem `type="module"`.

## Princípios de implementação

- **31 gestos originais intactos:** os 62 arquivos `styles/01..31-*.css` e `scripts/01..31-*.js` permanecem preservados sem alterações em `application/index.html`.
- **Acessibilidade e movimento:** `prefers-reduced-motion` é tratado em CSS e JS de cada padrão; ponteiro grosso (`hover: none`) desliga gestos que dependem de hover fino; controles interativos respeitam navegação por teclado e atributos ARIA.
- **Mídia 100% offline:** ilustrações, ícones, mapas, gráficos e efeitos usam SVG inline/data-URI, CSS gradients ou `<canvas>`.

## O que este repositório não é

Não é um kit para colar inteiro. Não é um framework. Não tem número de versão. Leve o padrão que resolve o seu problema e deixe a casca aqui.
