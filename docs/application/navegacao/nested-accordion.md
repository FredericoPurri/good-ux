# 27 · Nested accordion

> Contrato canônico de reprodução do Ateliê (`docs/application/navegacao/nested-accordion.md`).
> Fonte de verdade: `styles/27-nested-accordion.css`, `scripts/27-nested-accordion.js` e `<section id="nested-accordion">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Nested accordion (`#27`)
- **ID / Escopo:** `nested-accordion` (`[data-pattern="nested-accordion"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `application`
- **Descrição:** O pai abre e fecha. O que estava aberto por dentro espera, e volta junto.
- **Objetivo:** Organizar seções hierárquicas aninhadas em múltiplos níveis com animação suave de altura, preservando o estado interno dos filhos quando o pai fecha e suportando modo único ou múltiplo.
- **Casos de utilização:**
  - FAQs estruturadas, menus de documentação, árvores de configurações ou catálogos com subgrupos.
  - Interfaces onde o usuário precisa abrir tudo, abrir apenas o 1º nível ou fechar tudo de uma vez.
  - **Quando não usar:** Navegação de caminho atual (use `breadcrumb-morph` #29) ou rolagem contínua de documento (use `scrollspy` #31).
- **Relacionados:**
- `#sidebar-collapse` — **Sidebar collapse** (`docs/application/navegacao/sidebar-collapse.md`)
- `#scrollspy` — **Scrollspy navigation** (`docs/application/navegacao/scrollspy.md`)
- `#breadcrumb-morph` — **Breadcrumb morph** (`docs/application/navegacao/breadcrumb-morph.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.na[data-na]`: raiz com controles de modo `[data-na-mode]` ('Um só' / 'Vários') e ações em lote `[data-na-act]` (abrir tudo, 1º nível, fechar tudo).
  - `div[data-na-item][data-na-open]`: cada nó da árvore contendo botão `.na__trigger[aria-expanded][aria-controls]` e painel `[role="region"][aria-labelledby]`.
  - `p.cue[data-na-cue]` e indicador `[data-na-current]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="nested-accordion"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-na`, `data-na-current`, `data-na-mode`, `data-na-act`, `data-na-item`, `data-na-open`, `data-na-cue`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-label`, `aria-pressed`, `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-labelledby`) e papéis (`role="group"`, `role="region"`) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="nested-accordion"]` e os seletores `data-*` consultados em `scripts/27-nested-accordion.js` (`data-pattern`, `data-na-open`, `data-na`, `data-na-cue`, `data-na-item`, `data-na-current`, `data-na-mode`, `data-na-act`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="nested-accordion"] -->
<div data-pattern="nested-accordion">
<p class="stage__tag">Ao vivo</p>
              <div class="na" data-na data-na-current="many">
                <div class="na__tools">
                  <div class="na__modes" role="group" aria-label="Quantos ficam abertos">
                    <button type="button" data-na-mode="many" aria-pressed="true">Vários</button>
                    <button type="button" data-na-mode="one" aria-pressed="false">Um só</button>
                  </div>
                  <div class="na__acts">
                    <button type="button" data-na-act="all">Abrir tudo</button>
                    <button type="button" data-na-act="first">Primeiro nível</button>
                    <button type="button" data-na-act="none">Fechar</button>
                  </div>
                </div>
                <div class="na__tree">
                  <div class="na__item" data-na-item data-na-open="true">
                    <div class="na__head">
                      <button type="button" class="na__trigger" id="na-casa-btn" aria-expanded="true" aria-controls="na-casa">
                        <span class="na__chev" aria-hidden="true"></span>
                        <span class="na__text"><span class="na__title">Casa</span></span>
                        <span class="na__count">5</span>
                      </button>
                    </div>
                    <div class="na__panel" id="na-casa" role="region" aria-labelledby="na-casa-btn">
                      <div class="na__clip">
                        <div class="na__body">
                          <div class="na__item" data-na-item data-na-open="true">
                            <div class="na__head">
                              <button type="button" class="na__trigger" id="na-lente-btn" aria-expanded="true" aria-controls="na-lente">
                                <span class="na__chev" aria-hidden="true"></span>
                                <span class="na__text">
                                  <span class="na__title">Lente</span>
                                  <span class="na__flag na__flag--wait">Pendente</span>
                                </span>
                                <span class="na__count">2</span>
                              </button>
                            </div>
                            <div class="na__panel" id="na-lente" role="region" aria-labelledby="na-lente-btn">
                              <div class="na__clip">
                                <div class="na__body">
                                  <div class="na__item" data-na-item data-na-open="false">
                                    <div class="na__head">
                                      <button type="button" class="na__trigger" id="na-grau-btn" aria-expanded="false" aria-controls="na-grau">
                                        <span class="na__chev" aria-hidden="true"></span>
                                        <span class="na__text"><span class="na__title">Grau</span></span>
                                      </button>
                                    </div>
                                    <div class="na__panel" id="na-grau" role="region" aria-labelledby="na-grau-btn">
  
<!-- ... demais itens/seções seguem a mesma estrutura de data-* ... -->
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Toggle (`toggle(item)`): alterna `data-na-open` no item clicado; no modo 'Um só', fecha os irmãos do mesmo nível (`siblings(item)`) sem apagar o `data-na-open` interno de filhos aninhados.
  - Preservação de filhos: fechar um pai NÃO altera `data-na-open` dos filhos, e abrir o pai NÃO força filhos fechados a abrir.
  - Ações em lote (`run(act)`): abrir tudo, apenas profundidade 1 (`depth(item)`) ou fechar tudo.
  - Teclado (`keydown`): `ArrowDown`/`ArrowUp` movem o foco entre triggers visíveis.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Item aberto | `data-na-open="true"` + `aria-expanded="true"` | Painel expandido (`grid-template-rows: 1fr`), chevron rotacionado. |
| Item fechado | `data-na-open="false"` + `aria-expanded="false"` | Painel recolhido (`grid-template-rows: 0fr`), filhos preservam seus próprios `data-na-open`. |
| Modo Único vs Múltiplo | `aria-pressed="true"` em `[data-na-mode]` | No modo único, abrir um item fecha os irmãos diretos. |

- **Eventos:** `click`, `keydown` — registrados no escopo de `[data-pattern="nested-accordion"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** A altura vai de 0fr a 1fr. Não há altura marcada. O chevron gira e o miolo aparece. Fechar o pai não apaga o aberto dos filhos. Abrir o pai não abre os filhos. Um só fecha o irmão do mesmo grupo e deixa os netos guardados. Abrir tudo, só o primeiro nível e fechar escrevem o estado na hora. O painel fechado fica inert. O número conta os acordeões por dentro. Pendente e pronto são palavra, não só cor.
- **Transições:** `transition: rotate 280ms ease;`; `transition: grid-template-rows 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 160ms ease;`; `transition: opacity 220ms ease 80ms;`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
toggle(item):
  next = !isOpen(item)
  if next && mode === "single":
    siblings(item).forEach(s => setOpen(s, false))
  setOpen(item, next) // nunca altera data-na-open dos filhos!
  paint(item); say()
```

- **Regras:**
  - Fechar o pai nunca zera `data-na-open` dos filhos; ao reabrir o pai, os filhos voltam como estavam.
  - Abrir o pai nunca abre filhos que estavam fechados.
  - Painéis usam `role="region"` ligado ao trigger via `aria-labelledby` e `aria-controls`.
- **Exceções:**
  - Reduced motion: tratado no CSS (`@media (prefers-reduced-motion: reduce)` remove transições de grid/chevron).

---

## 4. Contrato Visual

- **Dimensões:** `height: auto`, `min-height: 0`, `width: min(100%, 460px)`, `min-width: 0`, `width: 100%`, `min-height: 48px`, `width: 7px`, `height: 7px`, `min-height: 44px`, `min-height: 40px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 10px 12px`, `padding: 3px`, `padding: 6px 12px`, `gap: 2px`, `padding: 6px 8px`, `gap: 10px`, `padding: 8px 14px`, `gap: 8px`
- **Posicionamento:** `justify-content: flex-start`, `align-items: stretch`, `display: flex`, `align-items: center`, `justify-content: space-between`, `display: inline-flex`, `align-items: baseline`, `display: grid`
- **Tipografia:** `font-size: 0.86rem`, `font-family: var(--serif, Georgia, serif)`, `font-size: 1.28rem`, `font-weight: 560`, `letter-spacing: -0.03em`, `font-size: 0.68rem`, `font-weight: 600`, `letter-spacing: 0.12em`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--na-ink`, `--na-soft`, `--na-muted`, `--na-paper`, `--na-line`, `--na-mark`, `--na-ok`.
  - Tema escuro: `html.is-dark [data-pattern="nested-accordion"] .na__modes { background: rgba(244, 239, 232, 0.08); }`; `html.is-dark [data-pattern="nested-accordion"] .na__modes button[aria-pressed="true"] { box-shadow: none; }`; `html.is-dark [data-pattern="nested-accordion"] .na__acts button:hover, html.is-dark [data-pattern="nested-accordion"] .na__trigger:hover { background: rgba(244, 239, 232, 0.06); }`; `html.is-dark [data-pattern="nested-accordion"] .na__tree > .na__item { box-shadow: 0 0 0 1px var(--na-line); }`
- **Bordas:** `border-radius: 999px`, `border: 0`, `border-radius: 20px`, `border-radius: 16px`, `border-radius: 12px`
- **Sombras:** `box-shadow: 0 4px 10px rgba(28, 23, 20, 0.06)`, `box-shadow: none`, `box-shadow: 0 0 0 1px var(--na-line)`
- **Animações:** `transition: rotate 280ms ease;`; `transition: grid-template-rows 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 160ms ease;`; `transition: opacity 220ms ease 80ms;`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<span>`, `<ul>`, `<li>`, `<table>`, `<tbody>`, `<tr>`, `<th>`, `<td>`.
- **ARIA:** Papéis: `role="group"`, `role="region"`. Atributos: `aria-label`, `aria-pressed`, `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-labelledby`.
- **Teclado:** Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-expanded`, `aria-pressed`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="nested-accordion"] .na__panel, [data-pattern="nested-accordion"] .na__chev, [data-pattern="nested-accordion"] .na__body { transition: none; } }
  - **JS:** Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por `@media (prefers-reduced-motion: reduce)`.

---

## 7. Extração

- **Arquivos:**
  - `styles/27-nested-accordion.css`
  - `scripts/27-nested-accordion.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--na-ink` | `var(--ink, #1c1714)` | `[data-pattern="nested-accordion"]` |
| `--na-soft` | `var(--ink-soft, #5e564e)` | `[data-pattern="nested-accordion"]` |
| `--na-muted` | `var(--muted, #8a8178)` | `[data-pattern="nested-accordion"]` |
| `--na-paper` | `var(--white, #fffcf7)` | `[data-pattern="nested-accordion"]` |
| `--na-line` | `var(--line, rgba(28, 23, 20, 0.12))` | `[data-pattern="nested-accordion"]` |
| `--na-mark` | `var(--terracotta, #c24b32)` | `[data-pattern="nested-accordion"]` |
| `--na-ok` | `var(--pine, #1e4a42)` | `[data-pattern="nested-accordion"]` |

- **Instalação:**
  1. Copie `styles/27-nested-accordion.css` e `scripts/27-nested-accordion.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/27-nested-accordion.css">` e `<script src="scripts/27-nested-accordion.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="nested-accordion">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="nested-accordion"]` (e em `html.is-dark [data-pattern="nested-accordion"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="nested-accordion"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-na-open`, `data-na`, `data-na-cue`, `data-na-item`, `data-na-current`, `data-na-mode`, `data-na-act`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Usar `querySelector('.na__trigger')` dentro de um item pai sem limitar ao filho direto (`childPart`), atingindo triggers dos netos.
  - Zerar todos os filhos recursivamente ao fechar o pai.
- **Implementações incorretas:**
  - Usar `max-height: 9999px` (cria atraso perceptível ao fechar painéis curtos).
- **Comportamentos a preservar:**
  - Isolamento de estado por nível (`childPart`, `siblings`, `depth`).
  - Ações em lote + alternância de modo único/múltiplo.
- **Limitações:**
  - A árvore é estática no HTML inicial.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/27-nested-accordion.css` + `scripts/27-nested-accordion.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="nested-accordion"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-na-open`, `data-na`, `data-na-cue`, `data-na-item`, `data-na-current`, `data-na-mode`, `data-na-act`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: Sem classes `.is-*` (estado controlado via estilos inline / atributos). Atributos ARIA dinâmicos: `aria-expanded`, `aria-pressed`. Transições completas conforme a tabela da Seção 3: **Item aberto** (`data-na-open="true"` + `aria-expanded="true"`); **Item fechado** (`data-na-open="false"` + `aria-expanded="false"`); **Modo Único vs Múltiplo** (`aria-pressed="true"` em `[data-na-mode]`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `keydown`. Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Toggle (`toggle(item)`): alterna `data-na-open` no item clicado; no modo 'Um só', fecha os irmãos do mesmo nível (`siblings(item)`) sem apagar o `data-na-open` interno de filhos aninhados. Preservação de filhos: fechar um pai NÃO altera `data-na-open` dos filhos, e abrir o pai NÃO força filhos fechados a abrir.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: rotate 280ms ease;`; `transition: grid-template-rows 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 160ms ease;`; `transition: opacity 220ms ease 80ms;`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Isolamento de estado por nível (`childPart`, `siblings`, `depth`)..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="nested-accordion"] .na__panel, [data-pattern="nested-accordion"] .na__chev, [data-pattern="nested-accordion"] .na__body { transition: none; } }
   - **JS:** Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por `@media (prefers-reduced-motion: reduce)`.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--na-ink` (`var(--ink, #1c1714)`), `--na-soft` (`var(--ink-soft, #5e564e)`), `--na-muted` (`var(--muted, #8a8178)`), `--na-paper` (`var(--white, #fffcf7)`), `--na-line` (`var(--line, rgba(28, 23, 20, 0.12))`), `--na-mark` (`var(--terracotta, #c24b32)`), `--na-ok` (`var(--pine, #1e4a42)`). Adaptação ao escuro: `html.is-dark [data-pattern="nested-accordion"] .na__modes { background: rgba(244, 239, 232, 0.08); }`; `html.is-dark [data-pattern="nested-accordion"] .na__modes button[aria-pressed="true"] { box-shadow: none; }`; `html.is-dark [data-pattern="nested-accordion"] .na__acts button:hover, html.is-dark [data-pattern="nested-accordion"] .na__trigger:hover { background: rgba(244, 239, 232, 0.06); }`; `html.is-dark [data-pattern="nested-accordion"] .na__tree > .na__item { box-shadow: 0 0 0 1px var(--na-line); }`

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`, `<ul>`, `<li>`, `<table>`, `<tbody>`, `<tr>`, `<th>`, `<td>`; papéis: `role="group"`, `role="region"`; ARIA: `aria-label`, `aria-pressed`, `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-labelledby`. Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Reduced motion: tratado no CSS (`@media (prefers-reduced-motion: reduce)` remove transições de grid/chevron). Fechar o pai nunca zera `data-na-open` dos filhos; ao reabrir o pai, os filhos voltam como estavam.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/27-nested-accordion.css`, `scripts/27-nested-accordion.js` e o miolo HTML dentro de `<div data-pattern="nested-accordion">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="nested-accordion"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Item aberto, Item fechado, Modo Único vs Múltiplo) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
