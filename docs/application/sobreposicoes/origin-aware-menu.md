# 07 · Origin aware menu

> Contrato canônico de reprodução do Ateliê (`docs/application/sobreposicoes/origin-aware-menu.md`).
> Fonte de verdade: `styles/07-origin-aware-menu.css`, `scripts/07-origin-aware-menu.js` e `<section id="origin-aware-menu">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Origin aware menu (`#07`)
- **ID / Escopo:** `origin-aware-menu` (`[data-pattern="origin-aware-menu"]`)
- **Categoria:** `sobreposicoes` (Sobreposições)
- **Segmento:** `application`
- **Descrição:** O menu cresce a partir do clique. Pelo teclado, cresce a partir do centro do gatilho.
- **Objetivo:** Fazer o menu contextual nascer exatamente do ponto onde o usuário clicou, reforçando causalidade espacial entre gesto e superfície.
- **Casos de utilização:**
  - Menus de ações secundárias (Editar, Duplicar, Arquivar, Apagar) disparados por botão de contexto.
  - Popovers curtos de comando que não substituem um campo de valor.
  - **Quando não usar:** Seleção de valor para formulário (use `dropdown` #14 ou `select-modes` #16) ou conteúdo extenso/bloqueante (use `modal-open` #13).
- **Relacionados:**
- `#modal-open` — **Modal open** (`docs/application/sobreposicoes/modal-open.md`)
- `#dropdown` — **Dropdown** (`docs/application/formularios/dropdown.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.oa[data-oa]`: contêiner relativo do gatilho e do menu.
  - `button[data-oa-trigger][aria-haspopup="menu"][aria-expanded][aria-controls]`: botão disparador.
  - `div.oa__pop[role="menu"][data-oa-pop][aria-hidden]`: superfície flutuante com `transform-origin` calculado dinamicamente.
  - `button[role="menuitem"]`: itens de ação dentro do menu (incluindo variante destrutiva `--oa-danger`).
  - `p.cue[data-oa-status][aria-live="polite"]`: anuncia a ação disparada.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="origin-aware-menu"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-oa`, `data-oa-trigger`, `data-oa-pop`, `data-oa-status`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-label`, `aria-live`) e papéis (`role="menu"`, `role="menuitem"`) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="origin-aware-menu"]` e os seletores `data-*` consultados em `scripts/07-origin-aware-menu.js` (`data-pattern`, `data-oa`, `data-oa-trigger`, `data-oa-pop`, `data-oa-status`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="origin-aware-menu"] -->
<div data-pattern="origin-aware-menu">
<p class="stage__tag">Ao vivo</p>
              <div class="oa" data-oa>
                <button type="button" class="oa__trigger" data-oa-trigger aria-haspopup="menu" aria-expanded="false" aria-controls="oa-menu">
                  Opções
                  <span class="oa__chev" aria-hidden="true"></span>
                </button>
                <div class="oa__pop" id="oa-menu" data-oa-pop role="menu" aria-label="Opções do cartão" aria-hidden="true">
                  <button type="button" class="oa__item" role="menuitem">Duplicar</button>
                  <button type="button" class="oa__item" role="menuitem">Renomear</button>
                  <button type="button" class="oa__item" role="menuitem">Mover</button>
                  <button type="button" class="oa__item oa__item--quiet" role="menuitem">Arquivar</button>
                </div>
              </div>
              <p class="cue" data-oa-status aria-live="polite">O menu cresce a partir do ponto do clique.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Abertura por ponteiro (`click` no gatilho): lê `pop.getBoundingClientRect()`, calcula `originFrom(event, rect)` (`clientX - rect.left`, `clientY - rect.top`), escreve `pop.style.transformOrigin` e aplica `.is-open` no próximo frame (`requestAnimationFrame`).
  - Abertura por teclado (`Enter`, `Space`, `ArrowDown` no gatilho): usa origem padrão no centro/topo do gatilho e foca o primeiro `[role="menuitem"]`.
  - Navegação interna: `ArrowDown`/`ArrowUp` percorrem os itens (com wrap), `Home`/`End` saltam para extremos, `Escape` fecha e devolve foco ao gatilho.
  - Fechamento: clique em item (anuncia em `[data-oa-status]`), `Escape` ou `pointerdown` fora de `[data-oa]`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Fechado | `aria-expanded="false"`, `aria-hidden="true"` (sem `.is-open`) | Menu em escala reduzida e `opacity: 0`, `pointer-events: none`. |
| Aberto | `.is-open` em `[data-oa]` + `aria-expanded="true"` + `aria-hidden="false"` | Menu escala para `1` a partir de `transform-origin` dinâmico sob o clique. |

- **Eventos:** `click`, `keydown`, `pointerdown` — registrados no escopo de `[data-pattern="origin-aware-menu"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** transform-origin em pixels, medido com scale: 1. Com a escala fechada, o retângulo visual mente. Clique fora, Escape ou uma escolha fecham. inert tira o menu fechado do Tab.
- **Transições:** `transition: rotate 200ms ease, translate 200ms ease;`; `transition: scale 460ms cubic-bezier(0.16, 1.2, 0.32, 1), opacity 160ms ease, visibility 0s linear 160ms;`; `transition: scale 460ms cubic-bezier(0.16, 1.2, 0.32, 1), opacity 120ms ease, visibility 0s;`; `transition: opacity 280ms ease, translate 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`; `animation: none;`
- **Lógica / Pseudocódigo real:**

```text
originFrom(event, rect):
  if event.detail === 0: return center/top of trigger // teclado
  return (event.clientX - rect.left) + "px " + (event.clientY - rect.top) + "px"

openMenu(event, focusIndex):
  pop.style.transformOrigin = originFrom(event, pop.getBoundingClientRect())
  requestAnimationFrame(() => setOpen(true))
  if focusIndex != null: focusItem(focusIndex)

onKeyDown(menu):
  ArrowDown/Up/Home/End -> move focus
  Escape -> closeMenu(focusTrigger=true)
```

- **Regras:**
  - `transform-origin` é definido antes de ligar `.is-open` (via `rAF`) para a escala nascer do ponto real do clique.
  - Ao fechar por `Escape` ou escolha de item, o foco sempre retorna ao gatilho `[data-oa-trigger]`.
  - Clique fora (`document` `pointerdown`) fecha o menu sem roubar o foco de onde o usuário clicou.
- **Exceções:**
  - Acionamento por teclado (`event.detail === 0`): não há coordenadas de mouse; usa a posição do botão gatilho.
  - Reduced motion: abre/fecha sem escala animada.

---

## 4. Contrato Visual

- **Dimensões:** `min-height: 500px`, `height: 52px`, `width: 8px`, `height: 8px`, `width: 232px`, `width: 100%`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 10px`, `padding: 0 20px`, `margin: 0`, `padding: 6px`, `padding: 10px 12px`
- **Posicionamento:** `justify-content: flex-start`, `position: relative`, `display: inline-flex`, `align-items: flex-start`, `align-items: center`, `position: absolute`, `display: flex`, `transform-origin: 28px 0`
- **Tipografia:** `font-weight: 500`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--oa-ink`, `--oa-paper`, `--oa-danger`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`, `border-radius: 999px`, `border-radius: 16px`, `border-radius: 10px`
- **Sombras:** `box-shadow: inset 0 1px 0 rgba(28, 23, 20, 0.08)`
- **Animações:** `transition: rotate 200ms ease, translate 200ms ease;`; `transition: scale 460ms cubic-bezier(0.16, 1.2, 0.32, 1), opacity 160ms ease, visibility 0s linear 160ms;`; `transition: scale 460ms cubic-bezier(0.16, 1.2, 0.32, 1), opacity 120ms ease, visibility 0s;`; `transition: opacity 280ms ease, translate 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`; `animation: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<span>`.
- **ARIA:** Papéis: `role="menu"`, `role="menuitem"`. Atributos: `aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-label`, `aria-live`.
- **Teclado:** Teclas tratadas explicitamente no JS: `ArrowDown`, `Escape`, `ArrowUp`, `Home`, `End` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-expanded`, `aria-hidden`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="origin-aware-menu"] .oa__pop, [data-pattern="origin-aware-menu"] .oa__item, [data-pattern="origin-aware-menu"] .oa__chev { transition: none; animation: none; } [data-pattern="origin-aware-menu"] .oa__pop { scale: 1; } [data-pattern="origin-aware-menu"] .oa__item 
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/07-origin-aware-menu.css`
  - `scripts/07-origin-aware-menu.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--oa-ink` | `var(--ink, #1c1714)` | `[data-pattern="origin-aware-menu"]` |
| `--oa-paper` | `var(--white, #fffcf7)` | `[data-pattern="origin-aware-menu"]` |
| `--oa-danger` | `var(--terracotta-deep, #9a3824)` | `[data-pattern="origin-aware-menu"]` |

- **Instalação:**
  1. Copie `styles/07-origin-aware-menu.css` e `scripts/07-origin-aware-menu.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/07-origin-aware-menu.css">` e `<script src="scripts/07-origin-aware-menu.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="origin-aware-menu">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="origin-aware-menu"]` (e em `html.is-dark [data-pattern="origin-aware-menu"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="origin-aware-menu"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-oa`, `data-oa-trigger`, `data-oa-pop`, `data-oa-status`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Aplicar `.is-open` e `transform-origin` sem respeitar o cálculo relativo à caixa do menu (`clientX - rect.left`).
  - Usar `role="listbox"` para ações (ações usam `role="menu"` / `role="menuitem"`).
- **Implementações incorretas:**
  - Esconder o menu com `display: none` antes de medir `getBoundingClientRect()` (retorna zeros).
  - Esquecer de devolver o foco ao gatilho no `Escape`.
- **Comportamentos a preservar:**
  - Cálculo dinâmico de `transform-origin` em pixels a partir do evento de clique.
  - Navegação completa por setas, Home, End e Escape.
- **Limitações:**
  - Não reposiciona automaticamente se encostar na borda da viewport (collision flipping) — assume espaço ao redor do gatilho.
  - Escopo único no primeiro `[data-pattern="origin-aware-menu"]`.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/07-origin-aware-menu.css` + `scripts/07-origin-aware-menu.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="origin-aware-menu"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-oa`, `data-oa-trigger`, `data-oa-pop`, `data-oa-status`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-open`. Atributos ARIA dinâmicos: `aria-expanded`, `aria-hidden`. Transições completas conforme a tabela da Seção 3: **Fechado** (`aria-expanded="false"`, `aria-hidden="true"` (sem `.is-open`)); **Aberto** (`.is-open` em `[data-oa]` + `aria-expanded="true"` + `aria-hidden="false"`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `keydown`, `pointerdown`. Teclas tratadas explicitamente no JS: `ArrowDown`, `Escape`, `ArrowUp`, `Home`, `End` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Abertura por ponteiro (`click` no gatilho): lê `pop.getBoundingClientRect()`, calcula `originFrom(event, rect)` (`clientX - rect.left`, `clientY - rect.top`), escreve `pop.style.transformOrigin` e aplica `.is-open` no próximo frame (`requestAnimationFrame`). Abertura por teclado (`Enter`, `Space`, `ArrowDown` no gatilho): usa origem padrão no centro/topo do gatilho e foca o primeiro `[role="menuitem"]`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: rotate 200ms ease, translate 200ms ease;`; `transition: scale 460ms cubic-bezier(0.16, 1.2, 0.32, 1), opacity 160ms ease, visibility 0s linear 160ms;`; `transition: scale 460ms cubic-bezier(0.16, 1.2, 0.32, 1), opacity 120ms ease, visibility 0s;`; `transition: opacity 280ms ease, translate 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`; `animation: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Cálculo dinâmico de `transform-origin` em pixels a partir do evento de clique..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="origin-aware-menu"] .oa__pop, [data-pattern="origin-aware-menu"] .oa__item, [data-pattern="origin-aware-menu"] .oa__chev { transition: none; animation: none; } [data-pattern="origin-aware-menu"] .oa__pop { scale: 1; } [data-pattern="origin-aware-menu"] .oa__item 
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--oa-ink` (`var(--ink, #1c1714)`), `--oa-paper` (`var(--white, #fffcf7)`), `--oa-danger` (`var(--terracotta-deep, #9a3824)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`; papéis: `role="menu"`, `role="menuitem"`; ARIA: `aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-label`, `aria-live`. Teclas tratadas explicitamente no JS: `ArrowDown`, `Escape`, `ArrowUp`, `Home`, `End` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Acionamento por teclado (`event.detail === 0`): não há coordenadas de mouse; usa a posição do botão gatilho. Reduced motion: abre/fecha sem escala animada. `transform-origin` é definido antes de ligar `.is-open` (via `rAF`) para a escala nascer do ponto real do clique.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/07-origin-aware-menu.css`, `scripts/07-origin-aware-menu.js` e o miolo HTML dentro de `<div data-pattern="origin-aware-menu">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="origin-aware-menu"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Fechado, Aberto) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
