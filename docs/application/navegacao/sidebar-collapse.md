# 17 · Sidebar collapse

> Contrato canônico de reprodução do Ateliê (`docs/application/navegacao/sidebar-collapse.md`).
> Fonte de verdade: `styles/17-sidebar-collapse.css`, `scripts/17-sidebar-collapse.js` e `<section id="sidebar-collapse">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Sidebar collapse (`#17`)
- **ID / Escopo:** `sidebar-collapse` (`[data-pattern="sidebar-collapse"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `application`
- **Descrição:** A barra do aplicativo cede a largura. Os ícones ficam. Os nomes continuam no botão, só saem da vista.
- **Objetivo:** Recolher a barra lateral de navegação de 160px para 64px (somente ícones) sem perder acessibilidade dos rótulos nem quebrar o fluxo do painel de conteúdo.
- **Casos de utilização:**
  - Aplicações desktop com navegação lateral fixa onde o usuário quer ganhar espaço horizontal para tabelas ou editores.
  - Painéis com 4 a 8 seções principais identificáveis por ícone + rótulo curto.
  - **Quando não usar:** Telas mobile onde a barra não cabe fixa ao lado do conteúdo (use `offcanvas` #30).
- **Relacionados:**
- `#offcanvas` — **Offcanvas drawer** (`docs/application/navegacao/offcanvas.md`)
- `#scrollspy` — **Scrollspy navigation** (`docs/application/navegacao/scrollspy.md`)
- `#nested-accordion` — **Nested accordion** (`docs/application/navegacao/nested-accordion.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.sb[data-sb]`: layout de duas colunas (`160px 1fr` → `64px 1fr` com `.is-collapsed`).
  - `button[data-sb-toggle][aria-expanded][aria-controls]`: alterna o estado recolhido.
  - Navegação com botões `[data-sb-item][aria-current]`: cada item tem ícone (`aria-hidden="true"`) e texto preservado no botão (oculto visualmente ao recolher).
  - Painel `[data-sb-title]` e `[data-sb-copy]` + `[data-sb-status]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="sidebar-collapse"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-sb`, `data-sb-toggle`, `data-sb-item`, `data-sb-title`, `data-sb-copy`, `data-sb-status`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-expanded`, `aria-controls`, `aria-hidden`, `aria-label`, `aria-current`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="sidebar-collapse"]` e os seletores `data-*` consultados em `scripts/17-sidebar-collapse.js` (`data-pattern`, `data-sb`, `data-sb-toggle`, `data-sb-title`, `data-sb-copy`, `data-sb-status`, `data-sb-item`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="sidebar-collapse"] -->
<div data-pattern="sidebar-collapse">
<p class="stage__tag">Ao vivo</p>
              <div class="sb" data-sb>
                <div class="sb__bar">
                  <button type="button" class="sb__toggle" data-sb-toggle aria-expanded="true" aria-controls="sb-nav">
                    <span class="sb__grip" aria-hidden="true"></span>
                    <span class="sb__toggle-text">Recolher</span>
                  </button>
                  <nav class="sb__nav" id="sb-nav" aria-label="Seções do exemplo">
                    <button type="button" class="sb__item" data-sb-item aria-current="page">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 L12 5 L20 11.5 V19.5 H15.2 V14.2 H8.8 V19.5 H4 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path></svg>
                      <span class="sb__label">Início</span>
                    </button>
                    <button type="button" class="sb__item" data-sb-item>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="8" r="1.4" fill="currentColor"></circle><circle cx="12" cy="8" r="1.4" fill="currentColor"></circle><circle cx="17" cy="8" r="1.4" fill="currentColor"></circle><circle cx="7" cy="13" r="1.4" fill="currentColor"></circle><circle cx="12" cy="13" r="1.4" fill="currentColor"></circle><circle cx="17" cy="13" r="1.4" fill="currentColor"></circle><circle cx="7" cy="18" r="1.4" fill="currentColor"></circle><circle cx="12" cy="18" r="1.4" fill="currentColor"></circle><circle cx="17" cy="18" r="1.4" fill="currentColor"></circle></svg>
                      <span class="sb__label">Gestos</span>
                    </button>
                    <button type="button" class="sb__item" data-sb-item>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"></rect><path d="M8 8.5 H16 M8 12.5 H14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>
                      <span class="sb__label">Ficha</span>
                    </button>
                    <button type="button" class="sb__item" data-sb-item>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8 H20 M4 16 H20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path><circle cx="9" cy="8" r="2.1" fill="currentColor"></circle><circle cx="15" cy="16" r="2.1" fill="currentColor"></circle></svg>
                      <span class="sb__label">Ajustes</span>
                    </button>
                  </nav>
                </div>
                <div class="sb__main">
                  <p class="sb__kicker">Seção</p>
                  <p class="sb__title" data-sb-title>Início</p>
                  <p class="sb__copy" data-sb-copy>A casa do atelier, com a mesa posta.</p>
                </div>
              </div>
              <p class="cue" data-sb-status>A barra está aberta.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Recolher/expandir (`click` em `[data-sb-toggle]`): chama `setCollapsed(!collapsed)`, alterna `.is-collapsed` em `[data-sb]` e `aria-expanded` no botão.
  - Troca de seção (`click` em `[data-sb-item]`): move `aria-current="page"` para o item clicado, atualiza `[data-sb-title]`/`[data-sb-copy]` e anuncia em `[data-sb-status]`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Expandida | `aria-expanded="true"` (sem `.is-collapsed`) | Coluna lateral de `160px`, ícones e nomes visíveis. |
| Recolhida | `.is-collapsed` em `[data-sb]` + `aria-expanded="false"` | Coluna encolhe para `64px`; nomes saem da vista mas continuam no texto acessível do botão. |
| Seção ativa | `aria-current="page"` em `[data-sb-item]` | Destaque de item ativo no trilho escuro `--sb-bar`. |

- **Eventos:** `click` — registrados no escopo de `[data-pattern="sidebar-collapse"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** A grade vai de 160px a 64px. Os nomes saem da vista com um recorte de um pixel e continuam no nome acessível do botão. O ícone fica no centro. A seção ativa usa aria-current e troca o texto do miolo. Não há rota. A barra fica escura nos dois temas, com ícone claro. O miolo acompanha a página.
- **Transições:** `transition: grid-template-columns 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: rotate 280ms ease;`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
setCollapsed(next):
  root.classList.toggle("is-collapsed", next)
  toggleBtn.setAttribute("aria-expanded", String(!next))

select(item):
  items.forEach(i => i.removeAttribute("aria-current"))
  item.setAttribute("aria-current", "page")
  updatePanel(item); updateStatus(item)
```

- **Regras:**
  - Mesmo recolhida (`.is-collapsed`), os nomes das seções permanecem no DOM como texto do botão para leitores de tela.
  - `aria-expanded` reflete o oposto de `.is-collapsed`.
  - Tema escuro sobrescreve explicitamente `--sb-bar`, `--sb-on`, `--sb-soft` e `--sb-panel`.
- **Exceções:**
  - Reduced motion: tratado inteiramente no CSS (`@media (prefers-reduced-motion: reduce)` zera transições de largura/opacidade).

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 520px)`, `height: 320px`, `min-width: 0`, `width: 100%`, `height: 56px`, `width: 8px`, `height: 8px`, `height: 42px`, `width: 18px`, `height: 18px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 12px`, `padding: 0 18px`, `gap: 0`, `padding: 0`, `gap: 4px`, `padding: 10px`, `padding: 0 10px`, `padding: 28px 22px`
- **Posicionamento:** `display: grid`, `grid-template-columns: 160px minmax(0, 1fr)`, `grid-template-columns: 64px minmax(0, 1fr)`, `display: flex`, `position: relative`, `align-items: center`, `justify-content: center`, `position: absolute`
- **Tipografia:** `font-size: 0.72rem`, `letter-spacing: 0.16em`, `font-family: var(--serif, Georgia, serif)`, `font-weight: 560`, `font-size: 2rem`, `letter-spacing: -0.04em`, `line-height: 1`, `font-size: 1.45rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--sb-bar`, `--sb-on`, `--sb-soft`, `--sb-panel`, `--sb-bar`, `--sb-on`, `--sb-soft`, `--sb-panel`.
  - Tema escuro: `html.is-dark [data-pattern="sidebar-collapse"] { --sb-bar: #100e0c; --sb-on: #f4efe8; --sb-soft: rgba(244, 239, 232, 0.72); --sb-panel: var(--white, #2a2420); }`
- **Bordas:** `border-radius: 22px`, `border: 0`, `border-radius: 12px`
- **Sombras:** `box-shadow: 0 18px 44px rgba(28, 23, 20, 0.08)`
- **Animações:** `transition: grid-template-columns 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: rotate 280ms ease;`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<span>`, `<nav>`, `<svg>`, `<path>`, `<circle>`, `<rect>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-label`, `aria-current`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-current`, `aria-expanded`, `aria-label`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="sidebar-collapse"] .sb, [data-pattern="sidebar-collapse"] .sb__grip { transition: none; } }
  - **JS:** Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por `@media (prefers-reduced-motion: reduce)`.

---

## 7. Extração

- **Arquivos:**
  - `styles/17-sidebar-collapse.css`
  - `scripts/17-sidebar-collapse.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--sb-bar` | `#1c1714` | `/ [data-pattern="sidebar-collapse"]` |
| `--sb-on` | `#fffcf7` | `/ [data-pattern="sidebar-collapse"]` |
| `--sb-soft` | `rgba(255, 252, 247, 0.72)` | `/ [data-pattern="sidebar-collapse"]` |
| `--sb-panel` | `var(--white, #fffcf7)` | `/ [data-pattern="sidebar-collapse"]` |
| `--sb-bar` | `#100e0c` | `html.is-dark [data-pattern="sidebar-collapse"]` |
| `--sb-on` | `#f4efe8` | `html.is-dark [data-pattern="sidebar-collapse"]` |
| `--sb-soft` | `rgba(244, 239, 232, 0.72)` | `html.is-dark [data-pattern="sidebar-collapse"]` |
| `--sb-panel` | `var(--white, #2a2420)` | `html.is-dark [data-pattern="sidebar-collapse"]` |

- **Instalação:**
  1. Copie `styles/17-sidebar-collapse.css` e `scripts/17-sidebar-collapse.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/17-sidebar-collapse.css">` e `<script src="scripts/17-sidebar-collapse.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="sidebar-collapse">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="sidebar-collapse"]` (e em `html.is-dark [data-pattern="sidebar-collapse"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="sidebar-collapse"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-sb`, `data-sb-toggle`, `data-sb-title`, `data-sb-copy`, `data-sb-status`, `data-sb-item`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Remover os rótulos com `display: none` ao recolher — isso apaga o nome acessível do botão para leitores de tela.
  - Usar `aria-selected` em vez de `aria-current="page"` em navegação de seções.
- **Implementações incorretas:**
  - Animar `margin-left` em vez de transicionar a largura da coluna/grid.
- **Comportamentos a preservar:**
  - Largura exata `160px` ↔ `64px` e preservação dos nomes acessíveis no botão.
  - Override explícito de `html.is-dark` para o trilho escuro.
- **Limitações:**
  - Não persiste o estado recolhido entre recarregamentos (responsabilidade da aplicação destino).
  - Não inclui tooltip flutuante nativo nos ícones recolhidos.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/17-sidebar-collapse.css` + `scripts/17-sidebar-collapse.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="sidebar-collapse"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-sb`, `data-sb-toggle`, `data-sb-title`, `data-sb-copy`, `data-sb-status`, `data-sb-item`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-collapsed`. Atributos ARIA dinâmicos: `aria-current`, `aria-expanded`, `aria-label`. Transições completas conforme a tabela da Seção 3: **Expandida** (`aria-expanded="true"` (sem `.is-collapsed`)); **Recolhida** (`.is-collapsed` em `[data-sb]` + `aria-expanded="false"`); **Seção ativa** (`aria-current="page"` em `[data-sb-item]`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Recolher/expandir (`click` em `[data-sb-toggle]`): chama `setCollapsed(!collapsed)`, alterna `.is-collapsed` em `[data-sb]` e `aria-expanded` no botão. Troca de seção (`click` em `[data-sb-item]`): move `aria-current="page"` para o item clicado, atualiza `[data-sb-title]`/`[data-sb-copy]` e anuncia em `[data-sb-status]`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: grid-template-columns 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: rotate 280ms ease;`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Largura exata `160px` ↔ `64px` e preservação dos nomes acessíveis no botão..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="sidebar-collapse"] .sb, [data-pattern="sidebar-collapse"] .sb__grip { transition: none; } }
   - **JS:** Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por `@media (prefers-reduced-motion: reduce)`.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--sb-bar` (`#1c1714`), `--sb-on` (`#fffcf7`), `--sb-soft` (`rgba(255, 252, 247, 0.72)`), `--sb-panel` (`var(--white, #fffcf7)`), `--sb-bar` (`#100e0c`), `--sb-on` (`#f4efe8`), `--sb-soft` (`rgba(244, 239, 232, 0.72)`), `--sb-panel` (`var(--white, #2a2420)`). Adaptação ao escuro: `html.is-dark [data-pattern="sidebar-collapse"] { --sb-bar: #100e0c; --sb-on: #f4efe8; --sb-soft: rgba(244, 239, 232, 0.72); --sb-panel: var(--white, #2a2420); }`

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`, `<nav>`, `<svg>`, `<path>`, `<circle>`, `<rect>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-label`, `aria-current`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Reduced motion: tratado inteiramente no CSS (`@media (prefers-reduced-motion: reduce)` zera transições de largura/opacidade). Mesmo recolhida (`.is-collapsed`), os nomes das seções permanecem no DOM como texto do botão para leitores de tela.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/17-sidebar-collapse.css`, `scripts/17-sidebar-collapse.js` e o miolo HTML dentro de `<div data-pattern="sidebar-collapse">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="sidebar-collapse"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Expandida, Recolhida, Seção ativa) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
