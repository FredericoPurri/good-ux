# 05 · Skeleton handoff

> Contrato canônico de reprodução do Ateliê (`docs/application/feedback/skeleton-handoff.md`).
> Fonte de verdade: `styles/05-skeleton-handoff.css`, `scripts/05-skeleton-handoff.js` e `<section id="skeleton-handoff">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Skeleton handoff (`#05`)
- **ID / Escopo:** `skeleton-handoff` (`[data-pattern="skeleton-handoff"]`)
- **Categoria:** `feedback` (Feedback)
- **Segmento:** `application`
- **Descrição:** O osso e o texto dividem a mesma célula. Um apaga onde o outro acende, e o card não pula.
- **Objetivo:** Substituir placeholders de carregamento por conteúdo real na mesma célula de grid sem nenhum salto de layout (CLS = 0).
- **Casos de utilização:**
  - Cards de resumo, métricas ou listas assíncronas cujas dimensões são previsíveis.
  - Transição suave de carregamento inicial quando a estrutura do dado já é conhecida.
  - **Quando não usar:** Operações de tela inteira com progresso contínuo (use `loading-screen` #15) ou ação de botão único (use `button-to-progress` #06).
- **Relacionados:**
- `#loading-screen` — **Loading screen** (`docs/application/feedback/loading-screen.md`)
- `#checkmark-draw` — **Checkmark draw** (`docs/application/feedback/checkmark-draw.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `article.sk-card[data-sk-card][aria-busy]`: card que alterna entre carregamento e `.is-ready`.
  - Células `.sk__cell` (grid `1fr` sobreposto): cada célula contém o osso `.sk__bone[aria-hidden="true"]` e o conteúdo real `.sk__real` empilhados em `grid-area: 1 / 1`.
  - `button[data-sk-replay]`: botão opcional de demonstração para repetir o ciclo de carregamento.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="skeleton-handoff"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-sk-card`, `data-sk-replay`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-busy`, `aria-hidden`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="skeleton-handoff"]` e os seletores `data-*` consultados em `scripts/05-skeleton-handoff.js` (`data-pattern`, `data-sk-card`, `data-sk-replay`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="skeleton-handoff"] -->
<div data-pattern="skeleton-handoff">
<p class="stage__tag">Ao vivo</p>
              <div class="sk-demo">
                <article class="sk-card" data-sk-card aria-busy="true">
                  <div class="sk-slot sk-slot--avatar">
                    <span class="sk-bone sk-bone--avatar" aria-hidden="true"></span>
                    <span class="sk-real sk-avatar" aria-hidden="true">AM</span>
                  </div>
                  <div class="sk-slot sk-slot--name">
                    <span class="sk-bone sk-bone--name" aria-hidden="true"></span>
                    <strong class="sk-real">Ana Martins</strong>
                  </div>
                  <div class="sk-slot sk-slot--role">
                    <span class="sk-bone sk-bone--role" aria-hidden="true"></span>
                    <span class="sk-real">Revisão de movimento</span>
                  </div>
                  <div class="sk-slot sk-slot--body">
                    <span class="sk-bone sk-bone--body" aria-hidden="true"></span>
                    <p class="sk-real">O texto nasce no mesmo retângulo do osso.</p>
                  </div>
                </article>
                <button type="button" class="sk-replay" data-sk-replay>Carregar de novo</button>
              </div>
              <p class="cue">A primeira troca espera o bloco entrar na tela.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Observação inicial (`IntersectionObserver` com `threshold: 0.4`): aguarda o card entrar 40% na viewport antes de iniciar o primeiro `load()`, garantindo que o usuário veja o handoff.
  - Carregamento (`load()`): remove `.is-ready`, define `aria-busy="true"`, limpa timer anterior e agenda `setTimeout` de `WAIT_MS = 1100ms`.
  - Handoff (após 1100ms): adiciona `.is-ready` e define `aria-busy="false"`; no CSS o osso cai para `opacity: 0` no mesmo tempo em que `.sk__real` sobe para `opacity: 1`.
  - Replay (`click` em `[data-sk-replay]`): reinicia `load()` imediatamente.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Carregando (esqueleto) | `aria-busy="true"` (sem `.is-ready`) | `.sk__bone` visível com shimmer (`@keyframes sk-shimmer`), `.sk__real` com `opacity: 0`. |
| Pronto (conteúdo) | `.is-ready` + `aria-busy="false"` | `.sk__bone` vai a `opacity: 0` (`pointer-events: none`) e `.sk__real` vai a `opacity: 1` na mesma célula. |

- **Eventos:** `click` — registrados no escopo de `[data-pattern="skeleton-handoff"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** Cada slot é um grid de uma célula. Osso e conteúdo ocupam 1 / 1. O texto invisível segura a altura. 1,1 s depois entra .is-ready.
- **Transições:** `transition: opacity 320ms ease;`; `transition: opacity 280ms ease, translate 280ms ease, visibility 0s linear 280ms;`; `transition: opacity 420ms ease, translate 420ms cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s linear 0s;`; `transition: none;`; `animation: sk-shimmer 1.35s ease-in-out infinite;`; `animation: none;`; Keyframes: `@keyframes sk-shimmer`
- **Lógica / Pseudocódigo real:**

```text
WAIT_MS = 1100
load():
  clearTimeout(timer)
  card.classList.remove("is-ready")
  card.setAttribute("aria-busy", "true")
  timer = setTimeout(() => {
    card.classList.add("is-ready")
    card.setAttribute("aria-busy", "false")
  }, WAIT_MS)

// Disparo inicial ao entrar 40% na tela via IntersectionObserver
```

- **Regras:**
  - Osso e texto real ocupam exatamente a mesma célula (`grid-area: 1 / 1`), mantendo altura e largura constantes antes e depois do handoff.
  - `aria-busy` reflete sempre o estado oposto de `.is-ready`.
  - Os ossos decorativos carregam `aria-hidden="true"` para não poluir leitores de tela.
- **Exceções:**
  - Clique repetido em `[data-sk-replay]`: `clearTimeout(timer)` evita que um timer antigo encerre o novo ciclo cedo.
  - Ausência de `IntersectionObserver`: cai direto no `load()`.
  - Reduced motion: CSS pausa `sk-shimmer` e remove a transição de opacidade; o conteúdo ainda respeita a troca de estado sem piscar.

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 380px)`, `width: 100%`, `height: 100%`, `min-height: 0.9em`, `width: 52px`, `height: 52px`, `min-height: 2.8em`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 16px`, `gap: 2px 14px`, `padding: 22px`, `margin: 0`, `padding: 4px`
- **Posicionamento:** `display: flex`, `align-items: center`, `display: grid`, `grid-template-columns: 52px minmax(0, 1fr)`, `display: block`, `place-items: center`, `position: 100% 0`, `position: -100% 0`
- **Tipografia:** `font-size: 0.82rem`, `letter-spacing: 0.08em`, `font-weight: 600`, `font-size: 0.92rem`, `font-size: 0.95rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--sk-card`, `--sk-bone`, `--sk-shine`, `--sk-pine`, `--sk-ink`, `--sk-soft`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border-radius: 22px`, `border-radius: 999px`, `border-radius: 50%`, `border-radius: 14px`, `border: 0`
- **Sombras:** `box-shadow: 0 18px 44px rgba(28, 23, 20, 0.08)`
- **Animações:** `transition: opacity 320ms ease;`; `transition: opacity 280ms ease, translate 280ms ease, visibility 0s linear 280ms;`; `transition: opacity 420ms ease, translate 420ms cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s linear 0s;`; `transition: none;`; `animation: sk-shimmer 1.35s ease-in-out infinite;`; `animation: none;`; Keyframes: `@keyframes sk-shimmer`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<article>`, `<span>`, `<strong>`, `<button>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-busy`, `aria-hidden`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-busy`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="skeleton-handoff"] .sk-bone, [data-pattern="skeleton-handoff"] .sk-real, [data-pattern="skeleton-handoff"] .sk-card.is-ready .sk-real { animation: none; transition: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/05-skeleton-handoff.css`
  - `scripts/05-skeleton-handoff.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--sk-card` | `var(--white, #fffcf7)` | `/ [data-pattern="skeleton-handoff"]` |
| `--sk-bone` | `#e5ddd1` | `/ [data-pattern="skeleton-handoff"]` |
| `--sk-shine` | `#f8f3eb` | `/ [data-pattern="skeleton-handoff"]` |
| `--sk-pine` | `var(--pine, #1e4a42)` | `/ [data-pattern="skeleton-handoff"]` |
| `--sk-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="skeleton-handoff"]` |
| `--sk-soft` | `var(--ink-soft, #5e564e)` | `/ [data-pattern="skeleton-handoff"]` |

- **Instalação:**
  1. Copie `styles/05-skeleton-handoff.css` e `scripts/05-skeleton-handoff.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/05-skeleton-handoff.css">` e `<script src="scripts/05-skeleton-handoff.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="skeleton-handoff">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="skeleton-handoff"]` (e em `html.is-dark [data-pattern="skeleton-handoff"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="skeleton-handoff"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-sk-card`, `data-sk-replay`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Alternar `display: none` entre esqueleto e conteúdo real de alturas diferentes, gerando pulo no layout (CLS).
  - Esquecer `aria-busy="true"` enquanto o card está em esqueleto.
- **Implementações incorretas:**
  - Animar `background-position` com gradiente pesado em dezenas de nós fora da viewport.
  - Mostrar texto real invisível mas selecionável/clicável enquanto ainda carrega.
- **Comportamentos a preservar:**
  - Empilhamento em `grid-area: 1 / 1` garantindo CLS zero.
  - Disparo do shimmer contido na mesma geometria do conteúdo real.
- **Limitações:**
  - Exige que o texto/conteúdo real já exista ou tenha dimensões equivalentes às da célula reservada.
  - `WAIT_MS = 1100` é simulação de latência — em produção, trocar o `setTimeout` pela resolução da requisição real.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/05-skeleton-handoff.css` + `scripts/05-skeleton-handoff.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="skeleton-handoff"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-sk-card`, `data-sk-replay`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-ready`. Atributos ARIA dinâmicos: `aria-busy`. Transições completas conforme a tabela da Seção 3: **Carregando (esqueleto)** (`aria-busy="true"` (sem `.is-ready`)); **Pronto (conteúdo)** (`.is-ready` + `aria-busy="false"`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Observação inicial (`IntersectionObserver` com `threshold: 0.4`): aguarda o card entrar 40% na viewport antes de iniciar o primeiro `load()`, garantindo que o usuário veja o handoff. Carregamento (`load()`): remove `.is-ready`, define `aria-busy="true"`, limpa timer anterior e agenda `setTimeout` de `WAIT_MS = 1100ms`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: opacity 320ms ease;`; `transition: opacity 280ms ease, translate 280ms ease, visibility 0s linear 280ms;`; `transition: opacity 420ms ease, translate 420ms cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s linear 0s;`; `transition: none;`; `animation: sk-shimmer 1.35s ease-in-out infinite;`; `animation: none;`; Keyframes: `@keyframes sk-shimmer`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Empilhamento em `grid-area: 1 / 1` garantindo CLS zero..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="skeleton-handoff"] .sk-bone, [data-pattern="skeleton-handoff"] .sk-real, [data-pattern="skeleton-handoff"] .sk-card.is-ready .sk-real { animation: none; transition: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--sk-card` (`var(--white, #fffcf7)`), `--sk-bone` (`#e5ddd1`), `--sk-shine` (`#f8f3eb`), `--sk-pine` (`var(--pine, #1e4a42)`), `--sk-ink` (`var(--ink, #1c1714)`), `--sk-soft` (`var(--ink-soft, #5e564e)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<article>`, `<span>`, `<strong>`, `<button>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-busy`, `aria-hidden`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Clique repetido em `[data-sk-replay]`: `clearTimeout(timer)` evita que um timer antigo encerre o novo ciclo cedo. Ausência de `IntersectionObserver`: cai direto no `load()`. Reduced motion: CSS pausa `sk-shimmer` e remove a transição de opacidade; o conteúdo ainda respeita a troca de estado sem piscar. Osso e texto real ocupam exatamente a mesma célula (`grid-area: 1 / 1`), mantendo altura e largura constantes antes e depois do handoff.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/05-skeleton-handoff.css`, `scripts/05-skeleton-handoff.js` e o miolo HTML dentro de `<div data-pattern="skeleton-handoff">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="skeleton-handoff"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Carregando (esqueleto), Pronto (conteúdo)) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
