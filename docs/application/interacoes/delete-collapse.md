# 26 · Delete collapse

> Contrato canônico de reprodução do Ateliê (`docs/application/interacoes/delete-collapse.md`).
> Fonte de verdade: `styles/26-delete-collapse.css`, `scripts/26-delete-collapse.js` e `<section id="delete-collapse">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Delete collapse (`#26`)
- **ID / Escopo:** `delete-collapse` (`[data-pattern="delete-collapse"]`)
- **Categoria:** `interacoes` (Interações)
- **Segmento:** `application`
- **Descrição:** Apagar recolhe a linha e a lista fecha o vão. Vazia, ela descansa. Repor devolve os itens.
- **Objetivo:** Remover um item de lista colapsando sua altura suavemente antes de retirá-lo do DOM, evitando saltos bruscos, com estado vazio claro e opção de repor.
- **Casos de utilização:**
  - Listas de tarefas, anexos, itens de carrinho ou registros removíveis individualmente.
  - Qualquer lista onde a exclusão imediata sem colapso dificulta acompanhar o que sumiu.
  - **Quando não usar:** Exclusão crítica irreversível que exige confirmação prolongada (combine com `hold-to-confirm` #02).
- **Relacionados:**
- `#swipe-actions` — **Swipe actions** (`docs/application/interacoes/swipe-actions.md`)
- `#drag-lift` — **Drag lift** (`docs/application/interacoes/drag-lift.md`)
- `#hold-to-confirm` — **Hold to confirm** (`docs/application/controles/hold-to-confirm.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `ul[data-dc-list]` contendo itens `[data-dc-item]` com botão `[data-dc-del]`.
  - `p[data-dc-empty]` (estado vazio, inicialmente `hidden`).
  - `button[data-dc-reset]` (repor itens guardados) e `p.cue[data-dc-cue]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="delete-collapse"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-dc-list`, `data-dc-item`, `data-dc-del`, `data-dc-empty`, `data-dc-reset`, `data-dc-cue`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (Sem ARIA adicional além da semântica HTML nativa) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="delete-collapse"]` e os seletores `data-*` consultados em `scripts/26-delete-collapse.js` (`data-pattern`, `data-dc-list`, `data-dc-empty`, `data-dc-reset`, `data-dc-cue`, `data-dc-del`, `data-dc-item`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="delete-collapse"] -->
<div data-pattern="delete-collapse">
<p class="stage__tag">Ao vivo</p>
              <div class="dc">
                <ul class="dc__list" data-dc-list>
                  <li class="dc__item" data-dc-item>
                    <div class="dc__clip">
                      <div class="dc__row"><span>Manteiga</span><button type="button" class="dc__del" data-dc-del>Apagar</button></div>
                    </div>
                  </li>
                  <li class="dc__item" data-dc-item>
                    <div class="dc__clip">
                      <div class="dc__row"><span>Pão</span><button type="button" class="dc__del" data-dc-del>Apagar</button></div>
                    </div>
                  </li>
                  <li class="dc__item" data-dc-item>
                    <div class="dc__clip">
                      <div class="dc__row"><span>Café</span><button type="button" class="dc__del" data-dc-del>Apagar</button></div>
                    </div>
                  </li>
                  <li class="dc__item" data-dc-item>
                    <div class="dc__clip">
                      <div class="dc__row"><span>Geleia</span><button type="button" class="dc__del" data-dc-del>Apagar</button></div>
                    </div>
                  </li>
                </ul>
                <p class="dc__empty" data-dc-empty hidden>A lista descansou.</p>
                <button type="button" class="dc__reset" data-dc-reset>Repor a lista</button>
              </div>
              <p class="cue" data-dc-cue>4 itens na mesa.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Remoção (`click` em `[data-dc-del]`): marca o `[data-dc-item]` com `.is-leaving` (que zera altura/padding/margem/opacidade via transição CSS ou `grid-template-rows: 0fr`).
  - Saída do DOM (`transitionend` + fallback `setTimeout`): remove o nó do DOM e chama `check()`.
  - Estado vazio (`check()`): se não restarem `[data-dc-item]`, exibe `[data-dc-empty]` e anuncia em `[data-dc-cue]`.
  - Repor (`click` em `[data-dc-reset]`): restaura o miolo inicial salvo na inicialização.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Normal | `[data-dc-item]` sem `.is-leaving` | Item visível em altura natural. |
| Colapsando | `.is-leaving` em `[data-dc-item]` | Opacidade e altura colapsam suavemente antes do `item.remove()`. |
| Lista vazia | `[data-dc-empty]` com `hidden = false` | Exibe frase de estado vazio e botão de reposição. |

- **Eventos:** `transitionend`, `click` — registrados no escopo de `[data-pattern="delete-collapse"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** A linha é grid-template-rows: 1fr. Ao apagar, vira 0fr e o miolo, com overflow: hidden, recolhe. O nó sai do DOM no fim da transição. Vazio, a frase aparece. Repor devolve o miolo guardado.
- **Transições:** `transition: grid-template-rows 280ms ease;`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
remove(item):
  if item.classList.contains("is-leaving"): return
  if reduce.matches: item.remove(); check(); return
  item.classList.add("is-leaving")
  waitTransitionEnd(item, fallback) -> { item.remove(); check() }
```

- **Regras:**
  - O item nunca sai do DOM antes do colapso terminar (exceto em `prefers-reduced-motion: reduce`).
  - Cliques duplicados no botão de remover do mesmo item são ignorados se `.is-leaving` já está ativa.
  - Ao zerar a lista, `[data-dc-empty]` sempre aparece.
- **Exceções:**
  - Fallback de `setTimeout`: garante remoção mesmo se `transitionend` não disparar.
  - Reduced motion: remove imediatamente sem transição e chama `check()`.

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 320px)`, `min-height: 0`, `min-height: 52px`, `height: 36px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 12px`, `margin: 0`, `padding: 0`, `gap: 8px`, `padding: 0 8px 0 16px`, `padding: 0 12px`
- **Posicionamento:** `display: flex`, `align-items: stretch`, `display: grid`, `grid-template-rows: 1fr`, `grid-template-rows: 0fr`, `align-items: center`, `justify-content: space-between`, `display: none`
- **Tipografia:** `font-size: 0.85rem`, `font-family: var(--serif, Georgia, serif)`, `font-size: 1.35rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--dc-ink`, `--dc-paper`, `--dc-soft`, `--dc-bad`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border-radius: 16px`, `border: 0`, `border-radius: 999px`
- **Sombras:** `box-shadow: 0 0 0 1px rgba(28, 23, 20, 0.08)`
- **Animações:** `transition: grid-template-rows 280ms ease;`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<ul>`, `<li>`, `<span>`, `<button>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: Sem ARIA adicional além da semântica HTML nativa.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="delete-collapse"] .dc__item { transition: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/26-delete-collapse.css`
  - `scripts/26-delete-collapse.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--dc-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="delete-collapse"]` |
| `--dc-paper` | `var(--white, #fffcf7)` | `/ [data-pattern="delete-collapse"]` |
| `--dc-soft` | `var(--ink-soft, #5e564e)` | `/ [data-pattern="delete-collapse"]` |
| `--dc-bad` | `var(--terracotta, #c24b32)` | `/ [data-pattern="delete-collapse"]` |

- **Instalação:**
  1. Copie `styles/26-delete-collapse.css` e `scripts/26-delete-collapse.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/26-delete-collapse.css">` e `<script src="scripts/26-delete-collapse.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="delete-collapse">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="delete-collapse"]` (e em `html.is-dark [data-pattern="delete-collapse"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="delete-collapse"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-dc-list`, `data-dc-empty`, `data-dc-reset`, `data-dc-cue`, `data-dc-del`, `data-dc-item`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Chamar `item.remove()` logo após adicionar `.is-leaving`, tornando a animação invisível.
  - Esquecer o estado vazio quando o último item é removido.
- **Implementações incorretas:**
  - Animar `height: auto` diretamente (não anima em CSS; usar `max-height`, altura medida ou `grid-template-rows: 1fr → 0fr`).
- **Comportamentos a preservar:**
  - Sequência `.is-leaving` → `transitionend` (com fallback) → `remove()` → `check()`.
  - Estado vazio explícito.
- **Limitações:**
  - A restauração (`[data-dc-reset]`) clona o miolo inicial de demonstração.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/26-delete-collapse.css` + `scripts/26-delete-collapse.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="delete-collapse"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-dc-list`, `data-dc-empty`, `data-dc-reset`, `data-dc-cue`, `data-dc-del`, `data-dc-item`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-leaving`. Atributos ARIA dinâmicos: sem ARIA mutado por JS. Transições completas conforme a tabela da Seção 3: **Normal** (`[data-dc-item]` sem `.is-leaving`); **Colapsando** (`.is-leaving` em `[data-dc-item]`); **Lista vazia** (`[data-dc-empty]` com `hidden = false`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `transitionend`, `click`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Remoção (`click` em `[data-dc-del]`): marca o `[data-dc-item]` com `.is-leaving` (que zera altura/padding/margem/opacidade via transição CSS ou `grid-template-rows: 0fr`). Saída do DOM (`transitionend` + fallback `setTimeout`): remove o nó do DOM e chama `check()`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: grid-template-rows 280ms ease;`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Sequência `.is-leaving` → `transitionend` (com fallback) → `remove()` → `check()`..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="delete-collapse"] .dc__item { transition: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--dc-ink` (`var(--ink, #1c1714)`), `--dc-paper` (`var(--white, #fffcf7)`), `--dc-soft` (`var(--ink-soft, #5e564e)`), `--dc-bad` (`var(--terracotta, #c24b32)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<ul>`, `<li>`, `<span>`, `<button>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: Sem ARIA adicional além da semântica HTML nativa. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Fallback de `setTimeout`: garante remoção mesmo se `transitionend` não disparar. Reduced motion: remove imediatamente sem transição e chama `check()`. O item nunca sai do DOM antes do colapso terminar (exceto em `prefers-reduced-motion: reduce`).

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/26-delete-collapse.css`, `scripts/26-delete-collapse.js` e o miolo HTML dentro de `<div data-pattern="delete-collapse">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="delete-collapse"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Normal, Colapsando, Lista vazia) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
