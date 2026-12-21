# 30 · Offcanvas drawer

> Contrato canônico de reprodução do Ateliê (`docs/application/navegacao/offcanvas.md`).
> Fonte de verdade: `styles/30-offcanvas.css`, `scripts/30-offcanvas.js` e `<section id="offcanvas">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Offcanvas drawer (`#30`)
- **ID / Escopo:** `offcanvas` (`[data-pattern="offcanvas"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `application`
- **Descrição:** A gaveta entra pela borda. A página fica.
- **Objetivo:** Abrir uma gaveta lateral ou inferior usando `<dialog>` nativo (`showModal()`), com largura configurável, lado configurável (direita, esquerda, baixo), véu opcional e fechamento animado.
- **Casos de utilização:**
  - Painéis de filtros, detalhes de item, menus mobile ou formulários laterais que preservam o contexto visual da página.
  - Gavetas inferiores (bottom sheet) em telas pequenas (`<= 640px`).
  - **Quando não usar:** Diálogos curtos centralizados (use `modal-open` #13) ou barra lateral fixa sempre visível no desktop (use `sidebar-collapse` #17).
- **Relacionados:**
- `#modal-open` — **Modal open** (`docs/application/sobreposicoes/modal-open.md`)
- `#sidebar-collapse` — **Sidebar collapse** (`docs/application/navegacao/sidebar-collapse.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Controles de configuração: `[data-oc-width]` (280px / 360px / 520px), `[data-oc-veil]`, `[data-oc-outside]`, e gatilhos `[data-oc-open]` (direita / esquerda / baixo).
  - `dialog.oc[data-oc][aria-labelledby]` com cabeçalho (`[data-oc-kicker]`, `[data-oc-title]`, `[data-oc-close]`), painéis `[data-oc-pane]` e ações `[data-oc-pick]`/`[data-oc-save]`.
  - `p.cue[data-oc-cue]` e `[data-oc-status]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="offcanvas"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-oc-width`, `data-oc-veil`, `data-oc-outside`, `data-oc-open`, `data-oc`, `data-oc-kicker`, `data-oc-title`, `data-oc-close`, `data-oc-pane`, `data-oc-pick`, `data-oc-save`, `data-oc-ready`, `data-oc-status`, `data-oc-cue`, `data-pattern`, `data-oc-size`, `data-oc-side`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-label`, `aria-pressed`, `aria-labelledby`, `aria-hidden`, `aria-live`) e papéis (`role="group"`) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="offcanvas"]` e os seletores `data-*` consultados em `scripts/30-offcanvas.js` (`data-pattern`, `data-oc`, `data-oc-cue`, `data-oc-status`, `data-oc-open`, `data-oc-pane`, `data-oc-kicker`, `data-oc-title`, `data-oc-size`, `data-oc-width`, `data-oc-veil`, `data-oc-outside`, `data-oc-close`, `data-oc-side`, `data-oc-pick`, `data-oc-save`, `data-oc-ready`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="offcanvas"] -->
<div data-pattern="offcanvas">
<p class="stage__tag">Ao vivo</p>
              <div class="oc">
                <div class="oc__tools">
                  <div class="oc__group" role="group" aria-label="Largura">
                    <button type="button" data-oc-width="estreita">Estreita</button>
                    <button type="button" data-oc-width="media" aria-pressed="true">Média</button>
                    <button type="button" data-oc-width="larga">Larga</button>
                  </div>
                  <button type="button" class="oc__toggle" data-oc-veil aria-pressed="true">Véu</button>
                  <button type="button" class="oc__toggle" data-oc-outside aria-pressed="true">Clique fora</button>
                </div>
                <div class="oc__grid">
                  <article class="oc__card">
                    <p class="oc__kind">Direita</p>
                    <p>A lista de pedidos entra pela direita e o fundo escurece.</p>
                    <button type="button" class="oc__open" data-oc-open="right">Abrir direita</button>
                  </article>
                  <article class="oc__card">
                    <p class="oc__kind">Esquerda</p>
                    <p>O menu do balcão entra pela esquerda.</p>
                    <button type="button" class="oc__open" data-oc-open="left">Abrir esquerda</button>
                  </article>
                  <article class="oc__card">
                    <p class="oc__kind">Baixo</p>
                    <p>A folha sobe, como no celular.</p>
                    <button type="button" class="oc__open" data-oc-open="bottom">Abrir de baixo</button>
                  </article>
                  <article class="oc__card">
                    <p class="oc__kind">Ficha</p>
                    <p>O pedido 1842 abre largo, com campos e ações.</p>
                    <button type="button" class="oc__open" data-oc-open="detail">Abrir ficha</button>
                  </article>
                </div>
                <dialog class="oc__dialog" data-oc aria-labelledby="oc-title">
                  <div class="oc__panel">
                    <div class="oc__handle" aria-hidden="true"></div>
                    <div class="oc__head">
                      <div class="oc__titles">
                        <p class="oc__kicker" data-oc-kicker>Direita</p>
                        <h3 class="oc__title" id="oc-title" data-oc-title>A gaveta</h3>
                      </div>
                      <button type="button" class="oc__x" data-oc-close aria-label="Fechar">×</button>
                    </div>
                    <div class="oc__bar-tools">
                      <div class="oc__group" role="group" aria-label="Direção">
                        <button type="button" class="oc__side" data-oc-open="right" aria-pressed="true">Direita</button>
                        <button type="button" class="oc__side" data-oc-open="left" aria-pressed="false">Esquerda</button>
                        <button type="button" class="oc__side" data-oc-open="bottom" aria-pressed="false">Baixo</button>
                        <button type="button" class="oc__side" data-oc-open="detail" aria-pressed="false">Ficha</button>
                
<!-- ... demais itens/seções seguem a mesma estrutura de data-* ... -->
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Abertura (`openFrom(button)`): configura lado (`right`/`left`/`bottom`), mostra o painel `[data-oc-pane]` correspondente, chama `lockPage()` (preservando `scrollY`), executa `dialog.showModal()`, aplica `.is-in` (keyframes `oc-right-in`/`oc-left-in`/`oc-bottom-in` + `oc-veil`) e foca `[data-oc-close]`.
  - Fechamento (`click` em `[data-oc-close]`, clique fora se `[data-oc-outside]` ativo, ou evento `cancel` do `Escape`): intercepta `cancel`, aplica `.is-closing` (`oc-*-out` + `oc-veil-out`), espera `animationend` (com fallback `closeTimer`) e executa `finish()` (`dialog.close()`, `unlockPage()`, devolve foco ao gatilho).
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Aberto | `dialog[open].is-in` (e `.is-bare` se sem véu) | Gaveta encostada no lado escolhido com largura `--oc-w` (280/360/520px). |
| Fechando | `dialog[open].is-closing` | Roda keyframe `oc-*-out` + `oc-veil-out` antes de `dialog.close()`. |
| Mobile (`<= 640px`) | `@media (max-width: 640px)` | Largura limitada à viewport para nunca gerar overflow horizontal. |

- **Eventos:** `animationend`, `click`, `cancel`, `pointerdown` — registrados no escopo de `[data-pattern="offcanvas"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** Quatro entradas, uma gaveta. Direita, esquerda, baixo e a ficha do pedido 1842. O véu escurece. X, clique fora ou Escape fecham, se o clique fora estiver ligado. A largura e a direção trocam com a gaveta aberta. O miolo rola sozinho. A página de trás não rola e volta ao mesmo ponto. O foco fica na gaveta e retorna ao botão que abriu.
- **Transições:** `transition: width 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`; `animation: oc-veil 280ms ease;`; `animation: oc-veil-out 240ms ease both;`; `animation: oc-right-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: oc-left-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: oc-bottom-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: oc-right-out 280ms ease both;`; Keyframes: `@keyframes oc-right-in`, `@keyframes oc-right-out`, `@keyframes oc-left-in`, `@keyframes oc-left-out`, `@keyframes oc-bottom-in`, `@keyframes oc-bottom-out`, `@keyframes oc-veil`, `@keyframes oc-veil-out`
- **Lógica / Pseudocódigo real:**

```text
openFrom(btn):
  markSide(btn.dataset.ocOpen); showPane(btn.dataset.ocOpen)
  lockPage(); dialog.showModal(); playIn(); focusClose()

onCancel(e) / onClose():
  e.preventDefault()
  if reduce.matches: finish(); return
  dialog.classList.add("is-closing")
  waitAnimationEnd(fallback=closeTimer) -> finish() // close() + unlockPage() + trigger.focus()
```

- **Regras:**
  - Usa `<dialog>` nativo + `showModal()`, garantindo trap de foco e `inert` no fundo.
  - Sempre anima a saída (`.is-closing`) antes de chamar `dialog.close()`.
  - Devolve o foco exatamente ao botão `[data-oc-open]` que abriu a gaveta.
- **Exceções:**
  - Modo sem véu (`.is-bare`): remove escurecimento do backdrop mantendo o comportamento de diálogo.
  - Clique fora desativado (`[data-oc-outside]`): ignora clique no backdrop exigindo botão Fechar ou `Escape`.
  - Reduced motion: abre/fecha instantaneamente sem keyframes.

---

## 4. Contrato Visual

- **Dimensões:** `height: auto`, `min-height: 0`, `width: min(100%, 520px)`, `width: 100%`, `height: 100%`, `max-width: none`, `max-height: none`, `max-height: 100%`, `width: min(var(--oc-w), 100%)`, `max-height: min(78dvh, 100%)`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 14px`, `gap: 8px 10px`, `padding: 3px`, `padding: 6px 10px`, `padding: 6px 12px`, `gap: 12px`, `margin: 0`, `padding: 14px`
- **Posicionamento:** `justify-content: flex-start`, `align-items: stretch`, `display: flex`, `align-items: center`, `display: inline-flex`, `display: grid`, `grid-template-columns: 1fr 1fr`, `align-items: flex-start`
- **Tipografia:** `font-size: 0.82rem`, `font-size: 0.72rem`, `letter-spacing: 0.14em`, `font-size: 0.92rem`, `font-weight: 500`, `font-family: var(--serif, Georgia, serif)`, `font-size: 1.55rem`, `font-weight: 520`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--oc-ink`, `--oc-soft`, `--oc-muted`, `--oc-paper`, `--oc-line`, `--oc-mark`, `--oc-w`, `--oc-w`, `--oc-w`.
  - Tema escuro: `html.is-dark [data-pattern="offcanvas"] .oc__card, html.is-dark [data-pattern="offcanvas"] .oc__panel { box-shadow: 0 0 0 1px var(--oc-line); }`; `html.is-dark [data-pattern="offcanvas"] .oc__group, html.is-dark [data-pattern="offcanvas"] .oc__list li, html.is-dark [data-pattern="offcanvas"] .oc__menu, html.is-dark [data-patt`; `html.is-dark [data-pattern="offcanvas"] .oc__group button[aria-pressed="true"], html.is-dark [data-pattern="offcanvas"] .oc__toggle[aria-pressed="true"] { box-shadow: none; }`; `html.is-dark [data-pattern="offcanvas"] .oc__actions button[data-oc-ready], html.is-dark [data-pattern="offcanvas"] .oc__open { background: var(--oc-ink); color: var(--oc-paper); }`
- **Bordas:** `border-radius: 999px`, `border: 0`, `border-radius: 18px`, `border-radius: 22px 22px 0 0`, `border-radius: 99px`, `border-radius: 12px`
- **Sombras:** `box-shadow: 0 4px 10px rgba(28, 23, 20, 0.06)`, `box-shadow: 0 0 0 1px var(--oc-line)`, `box-shadow: 0 0 0 1px var(--oc-line), 0 18px 50px rgba(28, 23, 20, 0.16)`, `box-shadow: inset 0 0 0 1px var(--oc-line)`, `box-shadow: none`
- **Animações:** `transition: width 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`; `animation: oc-veil 280ms ease;`; `animation: oc-veil-out 240ms ease both;`; `animation: oc-right-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: oc-left-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: oc-bottom-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: oc-right-out 280ms ease both;`; Keyframes: `@keyframes oc-right-in`, `@keyframes oc-right-out`, `@keyframes oc-left-in`, `@keyframes oc-left-out`, `@keyframes oc-bottom-in`, `@keyframes oc-bottom-out`, `@keyframes oc-veil`, `@keyframes oc-veil-out`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Possui media query explícita: `@media (max-width: 640px)`.
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<article>`, `<dialog>`, `<h3>`, `<ul>`, `<li>`, `<span>`, `<label>`, `<input>`, `<textarea>`.
- **ARIA:** Papéis: `role="group"`. Atributos: `aria-label`, `aria-pressed`, `aria-labelledby`, `aria-hidden`, `aria-live`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-pressed`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="offcanvas"] .oc__panel, [data-pattern="offcanvas"] .oc__dialog[open] .oc__panel, [data-pattern="offcanvas"] .oc__dialog.is-closing .oc__panel, [data-pattern="offcanvas"] .oc__dialog[open]::backdrop, [data-pattern="offcanvas"] .oc__dialog.is-closing::backdrop { an
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/30-offcanvas.css`
  - `scripts/30-offcanvas.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--oc-ink` | `var(--ink, #1c1714)` | `[data-pattern="offcanvas"]` |
| `--oc-soft` | `var(--ink-soft, #5e564e)` | `[data-pattern="offcanvas"]` |
| `--oc-muted` | `var(--muted, #8a8178)` | `[data-pattern="offcanvas"]` |
| `--oc-paper` | `var(--white, #fffcf7)` | `[data-pattern="offcanvas"]` |
| `--oc-line` | `var(--line, rgba(28, 23, 20, 0.12))` | `[data-pattern="offcanvas"]` |
| `--oc-mark` | `var(--terracotta, #c24b32)` | `[data-pattern="offcanvas"]` |
| `--oc-w` | `280px` | `[data-pattern="offcanvas"] .oc__dialog[data-oc-size="estreita"]` |
| `--oc-w` | `360px` | `[data-pattern="offcanvas"] .oc__dialog[data-oc-size="media"]` |
| `--oc-w` | `520px` | `[data-pattern="offcanvas"] .oc__dialog[data-oc-size="larga"]` |

- **Instalação:**
  1. Copie `styles/30-offcanvas.css` e `scripts/30-offcanvas.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/30-offcanvas.css">` e `<script src="scripts/30-offcanvas.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="offcanvas">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="offcanvas"]` (e em `html.is-dark [data-pattern="offcanvas"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="offcanvas"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-oc`, `data-oc-cue`, `data-oc-status`, `data-oc-open`, `data-oc-pane`, `data-oc-kicker`, `data-oc-title`, `data-oc-size`, `data-oc-width`, `data-oc-veil`, `data-oc-outside`, `data-oc-close`, `data-oc-side`, `data-oc-pick`, `data-oc-save`, `data-oc-ready`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Chamar `dialog.close()` antes de `oc-*-out` terminar.
  - Não travar/restaurar `scrollY` da página por trás da gaveta.
- **Implementações incorretas:**
  - Criar gaveta com `div` fixo sem trap de foco e sem fechar com `Escape`.
- **Comportamentos a preservar:**
  - Os 3 lados (direita, esquerda, baixo) + 3 larguras (`--oc-w`: 280/360/520px) + opção de véu/clique fora.
  - Breakpoint `@media (max-width: 640px)`.
- **Limitações:**
  - Como usa `showModal()`, mesmo no modo `.is-bare` o fundo fica `inert` (padrão da spec `<dialog>`).

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/30-offcanvas.css` + `scripts/30-offcanvas.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="offcanvas"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-oc`, `data-oc-cue`, `data-oc-status`, `data-oc-open`, `data-oc-pane`, `data-oc-kicker`, `data-oc-title`, `data-oc-size`, `data-oc-width`, `data-oc-veil`, `data-oc-outside`, `data-oc-close`, `data-oc-side`, `data-oc-pick`, `data-oc-save`, `data-oc-ready`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-in`, `.is-bare`, `.is-closing`. Atributos ARIA dinâmicos: `aria-pressed`. Transições completas conforme a tabela da Seção 3: **Aberto** (`dialog[open].is-in` (e `.is-bare` se sem véu)); **Fechando** (`dialog[open].is-closing`); **Mobile (`<= 640px`)** (`@media (max-width: 640px)`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `animationend`, `click`, `cancel`, `pointerdown`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Abertura (`openFrom(button)`): configura lado (`right`/`left`/`bottom`), mostra o painel `[data-oc-pane]` correspondente, chama `lockPage()` (preservando `scrollY`), executa `dialog.showModal()`, aplica `.is-in` (keyframes `oc-right-in`/`oc-left-in`/`oc-bottom-in` + `oc-veil`) e foca `[data-oc-close]`. Fechamento (`click` em `[data-oc-close]`, clique fora se `[data-oc-outside]` ativo, ou evento `cancel` do `Escape`): intercepta `cancel`, aplica `.is-closing` (`oc-*-out` + `oc-veil-out`), espera `animationend` (com fallback `closeTimer`) e executa `finish()` (`dialog.close()`, `unlockPage()`, devolve foco ao gatilho).

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: width 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`; `animation: oc-veil 280ms ease;`; `animation: oc-veil-out 240ms ease both;`; `animation: oc-right-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: oc-left-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: oc-bottom-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: oc-right-out 280ms ease both;`; Keyframes: `@keyframes oc-right-in`, `@keyframes oc-right-out`, `@keyframes oc-left-in`, `@keyframes oc-left-out`, `@keyframes oc-bottom-in`, `@keyframes oc-bottom-out`, `@keyframes oc-veil`, `@keyframes oc-veil-out`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Os 3 lados (direita, esquerda, baixo) + 3 larguras (`--oc-w`: 280/360/520px) + opção de véu/clique fora..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="offcanvas"] .oc__panel, [data-pattern="offcanvas"] .oc__dialog[open] .oc__panel, [data-pattern="offcanvas"] .oc__dialog.is-closing .oc__panel, [data-pattern="offcanvas"] .oc__dialog[open]::backdrop, [data-pattern="offcanvas"] .oc__dialog.is-closing::backdrop { an
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--oc-ink` (`var(--ink, #1c1714)`), `--oc-soft` (`var(--ink-soft, #5e564e)`), `--oc-muted` (`var(--muted, #8a8178)`), `--oc-paper` (`var(--white, #fffcf7)`), `--oc-line` (`var(--line, rgba(28, 23, 20, 0.12))`), `--oc-mark` (`var(--terracotta, #c24b32)`), `--oc-w` (`280px`), `--oc-w` (`360px`), `--oc-w` (`520px`). Adaptação ao escuro: `html.is-dark [data-pattern="offcanvas"] .oc__card, html.is-dark [data-pattern="offcanvas"] .oc__panel { box-shadow: 0 0 0 1px var(--oc-line); }`; `html.is-dark [data-pattern="offcanvas"] .oc__group, html.is-dark [data-pattern="offcanvas"] .oc__list li, html.is-dark [data-pattern="offcanvas"] .oc__menu, html.is-dark [data-patt`; `html.is-dark [data-pattern="offcanvas"] .oc__group button[aria-pressed="true"], html.is-dark [data-pattern="offcanvas"] .oc__toggle[aria-pressed="true"] { box-shadow: none; }`; `html.is-dark [data-pattern="offcanvas"] .oc__actions button[data-oc-ready], html.is-dark [data-pattern="offcanvas"] .oc__open { background: var(--oc-ink); color: var(--oc-paper); }`

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<article>`, `<dialog>`, `<h3>`, `<ul>`, `<li>`, `<span>`, `<label>`, `<input>`, `<textarea>`; papéis: `role="group"`; ARIA: `aria-label`, `aria-pressed`, `aria-labelledby`, `aria-hidden`, `aria-live`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Possui media query explícita: `@media (max-width: 640px)`. Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Modo sem véu (`.is-bare`): remove escurecimento do backdrop mantendo o comportamento de diálogo. Clique fora desativado (`[data-oc-outside]`): ignora clique no backdrop exigindo botão Fechar ou `Escape`. Reduced motion: abre/fecha instantaneamente sem keyframes. Usa `<dialog>` nativo + `showModal()`, garantindo trap de foco e `inert` no fundo.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/30-offcanvas.css`, `scripts/30-offcanvas.js` e o miolo HTML dentro de `<div data-pattern="offcanvas">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="offcanvas"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Aberto, Fechando, Mobile (`<= 640px`)) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
