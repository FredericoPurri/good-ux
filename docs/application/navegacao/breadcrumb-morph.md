# 29 · Breadcrumb morph

> Contrato canônico de reprodução do Ateliê (`docs/application/navegacao/breadcrumb-morph.md`).
> Fonte de verdade: `styles/29-breadcrumb-morph.css`, `scripts/29-breadcrumb-morph.js` e `<section id="breadcrumb-morph">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Breadcrumb morph (`#29`)
- **ID / Escopo:** `breadcrumb-morph` (`[data-pattern="breadcrumb-morph"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `application`
- **Descrição:** O caminho entra, sai e, quando o vão aperta, guarda o meio.
- **Objetivo:** Transformar a trilha de navegação (breadcrumb) ao descer ou subir na árvore, medindo overflow real em tempo real (`ResizeObserver`) para colapsar níveis intermediários em `…` com menu acessível.
- **Casos de utilização:**
  - Exploradores de pastas, catálogos profundos, configurações multi-nível ou sistemas de arquivos.
  - Trilhas cuja largura muda com a janela e não podem quebrar em duas linhas nem vazar horizontalmente.
  - **Quando não usar:** Navegação plana de 1 nível (use `tap-pill-glide` #04 ou `sidebar-collapse` #17).
- **Relacionados:**
- `#nested-accordion` — **Nested accordion** (`docs/application/navegacao/nested-accordion.md`)
- `#scrollspy` — **Scrollspy navigation** (`docs/application/navegacao/scrollspy.md`)
- `#sidebar-collapse` — **Sidebar collapse** (`docs/application/navegacao/sidebar-collapse.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.bc[data-bc]` com árvore fonte oculta `[data-bc-tree]` (nós `[data-bc-id][data-bc-label]`).
  - Instâncias `[data-bc-demo][data-bc-path]` contendo `[data-bc-well]`, `<ol data-bc-trail>`, filhos navegáveis `[data-bc-kids]` e menu `…` dinâmico.
  - `p.cue[data-bc-cue]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="breadcrumb-morph"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-bc`, `data-bc-tree`, `data-bc-id`, `data-bc-label`, `data-bc-demo`, `data-bc-path`, `data-bc-well`, `data-bc-trail`, `data-bc-kids`, `data-bc-cue`, `data-pattern`, `data-bc-item`, `data-bc-go`, `data-bc-menu`, `data-bc-seen`, `data-bc-drawn`, `data-bc-alts`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-label`, `aria-current`, `aria-hidden`, `aria-expanded`, `aria-haspopup`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="breadcrumb-morph"]` e os seletores `data-*` consultados em `scripts/29-breadcrumb-morph.js` (`data-pattern`, `data-bc-path`, `data-bc-cue`, `data-bc-tree`, `data-bc-id`, `data-bc-label`, `data-bc-demo`, `data-bc-item`, `data-bc-go`, `data-bc-well`, `data-bc-menu`, `data-bc-trail`, `data-bc-seen`, `data-bc-kids`, `data-bc-drawn`, `data-bc-alts`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="breadcrumb-morph"] -->
<div data-pattern="breadcrumb-morph">
<p class="stage__tag">Ao vivo</p>
              <div class="bc" data-bc>
                <ul class="bc__source" data-bc-tree hidden>
                  <li data-bc-id="inicio" data-bc-label="Início">
                    <ul>
                      <li data-bc-id="produtos" data-bc-label="Produtos">
                        <ul>
                          <li data-bc-id="oculos" data-bc-label="Óculos">
                            <ul>
                              <li data-bc-id="solar" data-bc-label="Linha solar">
                                <ul>
                                  <li data-bc-id="fume" data-bc-label="Fumê A12"></li>
                                  <li data-bc-id="mel" data-bc-label="Mel B7"></li>
                                </ul>
                              </li>
                              <li data-bc-id="grau" data-bc-label="Linha grau">
                                <ul>
                                  <li data-bc-id="acetato" data-bc-label="Acetato C3"></li>
                                </ul>
                              </li>
                            </ul>
                          </li>
                          <li data-bc-id="lentes" data-bc-label="Lentes">
                            <ul>
                              <li data-bc-id="progressiva" data-bc-label="Progressiva"></li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      <li data-bc-id="atelie" data-bc-label="Ateliê">
                        <ul>
                          <li data-bc-id="bancada" data-bc-label="Bancada"></li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                </ul>
                <div class="bc__demo" data-bc-demo="morph" data-bc-path="inicio/produtos/oculos">
                  <p class="bc__kind">Transforma</p>
                  <div class="bc__well" data-bc-well>
                    <nav aria-label="Transforma"><ol class="bc__trail" data-bc-trail></ol></nav>
                  </div>
                  <div class="bc__kids" data-bc-kids></div>
                </div>
                <div class="bc__demo" data-bc-demo="compact" data-bc-path="inicio/produtos/oculos">
                  <p class="bc__kind">Compacto</p>
                  <div class="bc__well" data-bc-well>
                    <nav aria-label="Compacto"><ol class="bc__trail" data-bc-trail></ol></nav>
                  </div>
                  <div class="bc__kids" data-bc-kids></div>
                </div>
                <div class="bc__demo" data-bc-demo="interactive" data-bc-path="inicio/produtos/oculos">
                  <p class="bc__kind">Interativo</p>
                  <div class="bc__well" data-bc-well>
                    <nav aria-label="Interativo"><ol class="bc__trail" data-bc-trail></ol></nav>
                  </div>
                  <div class="bc__kids" data-bc-kids></div>
                </div>
              </div>
              <p class="cue" data-bc-cue>Início, Produtos, Óculos. Escolha um filho ou volte um nível.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Leitura da árvore: `readNode` monta o grafo a partir de `[data-bc-tree]` no HTML.
  - Cálculo de slots (`slotsFor` + `overflows`): mede se a trilha completa estoura `well.scrollWidth > well.clientWidth`; se estourar, substitui nós intermediários por um botão `…` (`.bc__more`) e popula o popover oculto com os itens escondidos.
  - Animação de morfose (`paintTrail`): itens que saem recebem `.is-out`, novos itens entram com `.is-in` (`@keyframes bc-in`).
  - Responsividade (`ResizeObserver` em `watchWidth()`): recalcula o colapso automaticamente ao redimensionar.
  - Teclado: `ArrowLeft`/`ArrowRight` navegam a trilha; `ArrowUp`/`ArrowDown` navegam menus; `Escape` fecha popovers.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Trilha completa | Todos os nós em `[data-bc-trail]` | Cabe na largura de `[data-bc-well]` sem overflow. |
| Trilha compactada | Botão `.bc__more` (`…`) inserido | Níveis intermediários recolhidos em menu flutuante acessível. |
| Entrando / Saindo | `.is-in` (`bc-in`) / `.is-out` | Transição direcional ao navegar para filho ou ancestral. |

- **Eventos:** `click`, `mouseover`, `mouseout`, `focusin`, `focusout`, `keydown`, `pointerdown` — registrados no escopo de `[data-pattern="breadcrumb-morph"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** A mesma árvore em três cortes. Transforma mostra o caminho inteiro: o nível novo entra e o que saiu deixa o fluxo na hora. Compacto mede um rastro fantasma num vão de 300px. Se não cabe, o meio vai para as reticências. Interativo, no hover ou no foco de um nível anterior, abre os outros filhos. O atual é o nome em serifa. O filho fica na fileira de baixo. Cinco níveis até Fumê A12.
- **Transições:** `transition: opacity 200ms ease, translate 200ms ease;`; `transition: none;`; `animation: bc-in 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: none;`; Keyframes: `@keyframes bc-in`
- **Lógica / Pseudocódigo real:**

```text
render(demo):
  nodes = pathTo(demo.dataset.bcPath)
  slots = overflows(well, nodes) ? [first, ELLIPSIS(middle), last] : nodes
  paintTrail(demo, slots) // aplica .is-in / .is-out
  paintKids(demo, last)   // renderiza próximos níveis

// ResizeObserver chama render(demo, silent=true) em mudanças de largura
```

- **Regras:**
  - A árvore de dados vive semanticamente no HTML (`[data-bc-tree]`), sem `fetch()`.
  - O item atual recebe `aria-current="page"`.
  - Zero overflow horizontal em qualquer largura graças à medição real + `ResizeObserver`.
- **Exceções:**
  - Ausência de `ResizeObserver`: mantém renderização inicial e nas navegações.
  - Reduced motion: CSS zera `@keyframes bc-in` e transições.

---

## 4. Contrato Visual

- **Dimensões:** `height: auto`, `min-height: 0`, `width: min(100%, 460px)`, `min-width: 0`, `width: min(300px, 100%)`, `width: 100%`, `min-width: max-content`, `width: 6px`, `height: 6px`, `max-width: 100%`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 22px`, `padding: 14px 14px 16px`, `margin: 0 0 12px`, `gap: 4px 2px`, `margin: 0`, `padding: 0`, `gap: 2px`, `padding: 6px 8px`
- **Posicionamento:** `justify-content: flex-start`, `align-items: stretch`, `position: relative`, `display: flex`, `display: none`, `align-items: center`, `display: inline-flex`, `position: absolute`
- **Tipografia:** `font-size: 0.72rem`, `letter-spacing: 0.14em`, `font-family: var(--serif, Georgia, serif)`, `font-size: 1.2rem`, `font-weight: 520`, `letter-spacing: -0.03em`, `letter-spacing: 0.12em`, `font-size: 0.88rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--bc-ink`, `--bc-soft`, `--bc-muted`, `--bc-paper`, `--bc-line`.
  - Tema escuro: `html.is-dark [data-pattern="breadcrumb-morph"] .bc__demo { box-shadow: 0 0 0 1px var(--bc-line); }`; `html.is-dark [data-pattern="breadcrumb-morph"] .bc__crumb:hover, html.is-dark [data-pattern="breadcrumb-morph"] .bc__more:hover, html.is-dark [data-pattern="breadcrumb-morph"] .bc_`
- **Bordas:** `border-radius: 20px`, `border: 0`, `border-radius: 999px`, `border-radius: 14px`, `border-radius: 10px`
- **Sombras:** `box-shadow: inset 0 -1px 0 var(--bc-line)`, `box-shadow: 0 0 0 1px var(--bc-line)`
- **Animações:** `transition: opacity 200ms ease, translate 200ms ease;`; `transition: none;`; `animation: bc-in 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: none;`; Keyframes: `@keyframes bc-in`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<ul>`, `<li>`, `<nav>`, `<ol>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-label`, `aria-current`, `aria-hidden`, `aria-expanded`, `aria-haspopup`.
- **Teclado:** Teclas tratadas explicitamente no JS: `Escape`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-current`, `aria-hidden`, `aria-expanded`, `aria-haspopup`, `aria-label`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="breadcrumb-morph"] .bc__item.is-in, [data-pattern="breadcrumb-morph"] .bc__item.is-out { animation: none; transition: none; } }
  - **JS:** Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por `@media (prefers-reduced-motion: reduce)`.

---

## 7. Extração

- **Arquivos:**
  - `styles/29-breadcrumb-morph.css`
  - `scripts/29-breadcrumb-morph.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--bc-ink` | `var(--ink, #1c1714)` | `[data-pattern="breadcrumb-morph"]` |
| `--bc-soft` | `var(--ink-soft, #5e564e)` | `[data-pattern="breadcrumb-morph"]` |
| `--bc-muted` | `var(--muted, #8a8178)` | `[data-pattern="breadcrumb-morph"]` |
| `--bc-paper` | `var(--white, #fffcf7)` | `[data-pattern="breadcrumb-morph"]` |
| `--bc-line` | `var(--line, rgba(28, 23, 20, 0.12))` | `[data-pattern="breadcrumb-morph"]` |

- **Instalação:**
  1. Copie `styles/29-breadcrumb-morph.css` e `scripts/29-breadcrumb-morph.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/29-breadcrumb-morph.css">` e `<script src="scripts/29-breadcrumb-morph.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="breadcrumb-morph">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="breadcrumb-morph"]` (e em `html.is-dark [data-pattern="breadcrumb-morph"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="breadcrumb-morph"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-bc-path`, `data-bc-cue`, `data-bc-tree`, `data-bc-id`, `data-bc-label`, `data-bc-demo`, `data-bc-item`, `data-bc-go`, `data-bc-well`, `data-bc-menu`, `data-bc-trail`, `data-bc-seen`, `data-bc-kids`, `data-bc-drawn`, `data-bc-alts`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Compactar por número fixo de itens (ex.: `> 4`) em vez de medir a largura real (`scrollWidth > clientWidth`).
  - Esquecer `aria-label="Breadcrumb"` no `<nav>` e `aria-current="page"` no último item.
- **Implementações incorretas:**
  - Deixar o breadcrumb quebrar em 3 linhas ou criar barra de rolagem horizontal.
- **Comportamentos a preservar:**
  - Medição real de overflow + `ResizeObserver`.
  - Menu interativo nos nós ocultos sob `…` e alternador de irmãos (`.bc__alt`).
- **Limitações:**
  - Árvore definida no DOM inicial; para árvores remotas, alimentar `[data-bc-tree]` antes de inicializar.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/29-breadcrumb-morph.css` + `scripts/29-breadcrumb-morph.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="breadcrumb-morph"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-bc-path`, `data-bc-cue`, `data-bc-tree`, `data-bc-id`, `data-bc-label`, `data-bc-demo`, `data-bc-item`, `data-bc-go`, `data-bc-well`, `data-bc-menu`, `data-bc-trail`, `data-bc-seen`, `data-bc-kids`, `data-bc-drawn`, `data-bc-alts`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-out`, `.is-in`. Atributos ARIA dinâmicos: `aria-current`, `aria-hidden`, `aria-expanded`, `aria-haspopup`, `aria-label`. Transições completas conforme a tabela da Seção 3: **Trilha completa** (Todos os nós em `[data-bc-trail]`); **Trilha compactada** (Botão `.bc__more` (`…`) inserido); **Entrando / Saindo** (`.is-in` (`bc-in`) / `.is-out`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `mouseover`, `mouseout`, `focusin`, `focusout`, `keydown`, `pointerdown`. Teclas tratadas explicitamente no JS: `Escape`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Leitura da árvore: `readNode` monta o grafo a partir de `[data-bc-tree]` no HTML. Cálculo de slots (`slotsFor` + `overflows`): mede se a trilha completa estoura `well.scrollWidth > well.clientWidth`; se estourar, substitui nós intermediários por um botão `…` (`.bc__more`) e popula o popover oculto com os itens escondidos.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: opacity 200ms ease, translate 200ms ease;`; `transition: none;`; `animation: bc-in 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: none;`; Keyframes: `@keyframes bc-in`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Medição real de overflow + `ResizeObserver`..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="breadcrumb-morph"] .bc__item.is-in, [data-pattern="breadcrumb-morph"] .bc__item.is-out { animation: none; transition: none; } }
   - **JS:** Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por `@media (prefers-reduced-motion: reduce)`.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--bc-ink` (`var(--ink, #1c1714)`), `--bc-soft` (`var(--ink-soft, #5e564e)`), `--bc-muted` (`var(--muted, #8a8178)`), `--bc-paper` (`var(--white, #fffcf7)`), `--bc-line` (`var(--line, rgba(28, 23, 20, 0.12))`). Adaptação ao escuro: `html.is-dark [data-pattern="breadcrumb-morph"] .bc__demo { box-shadow: 0 0 0 1px var(--bc-line); }`; `html.is-dark [data-pattern="breadcrumb-morph"] .bc__crumb:hover, html.is-dark [data-pattern="breadcrumb-morph"] .bc__more:hover, html.is-dark [data-pattern="breadcrumb-morph"] .bc_`

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<ul>`, `<li>`, `<nav>`, `<ol>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-label`, `aria-current`, `aria-hidden`, `aria-expanded`, `aria-haspopup`. Teclas tratadas explicitamente no JS: `Escape`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Ausência de `ResizeObserver`: mantém renderização inicial e nas navegações. Reduced motion: CSS zera `@keyframes bc-in` e transições. A árvore de dados vive semanticamente no HTML (`[data-bc-tree]`), sem `fetch()`.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/29-breadcrumb-morph.css`, `scripts/29-breadcrumb-morph.js` e o miolo HTML dentro de `<div data-pattern="breadcrumb-morph">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="breadcrumb-morph"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Trilha completa, Trilha compactada, Entrando / Saindo) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
