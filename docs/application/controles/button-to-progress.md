# 06 · Button to progress

> Contrato canônico de reprodução do Ateliê (`docs/application/controles/button-to-progress.md`).
> Fonte de verdade: `styles/06-button-to-progress.css`, `scripts/06-button-to-progress.js` e `<section id="button-to-progress">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Button to progress (`#06`)
- **ID / Escopo:** `button-to-progress` (`[data-pattern="button-to-progress"]`)
- **Categoria:** `controles` (Controles)
- **Segmento:** `application`
- **Descrição:** O mesmo botão encolhe até um círculo, o arco anda, vira confirmação e volta a ser botão.
- **Objetivo:** Transformar o próprio botão acionado em indicador circular de progresso e depois em confirmação, mantendo foco e contexto no mesmo elemento.
- **Casos de utilização:**
  - Ações assíncronas com duração real (publicar, enviar formulário, gerar relatório).
  - Fluxos em que trocar o botão por um spinner externo quebraria a continuidade visual.
  - **Quando não usar:** Ações instantâneas locais (use `toggle-squash` #01) ou carregamento de página inteira (use `loading-screen` #15).
- **Relacionados:**
- `#hold-to-confirm` — **Hold to confirm** (`docs/application/controles/hold-to-confirm.md`)
- `#checkmark-draw` — **Checkmark draw** (`docs/application/feedback/checkmark-draw.md`)
- `#loading-screen` — **Loading screen** (`docs/application/feedback/loading-screen.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `button.b2p[data-b2p]`: botão único que encolhe até virar círculo, exibe o anel SVG e depois o visto.
  - `span.b2p__label[data-b2p-label]`: texto do botão (escondido durante `.is-loading` / `.is-done`).
  - `svg.b2p__ring` > `circle[data-b2p-ring][r="15"]`: anel de progresso animado via `stroke-dashoffset` (`CIRC = 2 * Math.PI * 15`).
  - `svg.b2p__check` > `path`: visto de confirmação exibido em `.is-done` com `@keyframes b2p-pop`.
  - `p.cue[data-b2p-status][aria-live="polite"]`: região viva anunciando cada fase.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="button-to-progress"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-b2p`, `data-b2p-label`, `data-b2p-ring`, `data-b2p-status`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-hidden`, `aria-live`, `aria-busy`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="button-to-progress"]` e os seletores `data-*` consultados em `scripts/06-button-to-progress.js` (`data-pattern`, `data-b2p`, `data-b2p-label`, `data-b2p-ring`, `data-b2p-status`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="button-to-progress"] -->
<div data-pattern="button-to-progress">
<p class="stage__tag">Ao vivo</p>
              <div class="b2p-demo">
                <button type="button" class="b2p" data-b2p>
                  <span class="b2p__label" data-b2p-label>Publicar</span>
                  <svg class="b2p__ring" viewBox="0 0 36 36" aria-hidden="true">
                    <circle data-b2p-ring cx="18" cy="18" r="15"></circle>
                  </svg>
                  <svg class="b2p__check" viewBox="0 0 36 36" aria-hidden="true">
                    <path d="M10 18.5 L16 24.5 L26 12.5"></path>
                  </svg>
                </button>
                <p class="cue" data-b2p-status aria-live="polite">Clique. Ele encolhe, o arco anda, depois confirma.</p>
              </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Idle → Shrinking (`click`): trava novos cliques, adiciona `.is-loading` e `aria-busy="true"`, aguarda `transitionend` de `width` (com fallback `setTimeout` de `700ms` caso a transição não dispare).
  - Running (`runProgress()`): anima `stroke-dashoffset` de `CIRC` até `0` em `PROGRESS_MS = 1300ms` via `requestAnimationFrame`.
  - Done (`finish()`): troca `.is-loading` por `.is-done`, `aria-busy="false"`, exibe o check SVG e muda cor para `--b2p-done`.
  - Expanding → Idle (`expand()`): após pausa de confirmação, remove `.is-done` devolvendo a largura original do botão.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Idle (repouso) | Sem `.is-loading` nem `.is-done` | Botão em largura cheia exibindo `[data-b2p-label]`. |
| Loading (encolhido + arco) | `.is-loading` + `aria-busy="true"` | Botão encolhe para círculo; `circle[data-b2p-ring]` percorre o arco em 1300ms. |
| Done (confirmado) | `.is-done` + `aria-busy="false"` | Fundo `--b2p-done` e check SVG visível com `b2p-pop`. |

- **Eventos:** `click`, `transitionend` — registrados no escopo de `[data-pattern="button-to-progress"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** Fases: encolher, arco (1,3 s), confirmação, voltar. O arco só começa no transitionend da largura. Um timeout de 700 ms segura se a transição não disparar.
- **Transições:** `transition: width 420ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 320ms ease;`; `transition: opacity 140ms ease;`; `transition: none;`; `animation: b2p-pop 360ms cubic-bezier(0.2, 0.8, 0.2, 1);`; Keyframes: `@keyframes b2p-pop`
- **Lógica / Pseudocódigo real:**

```text
PROGRESS_MS = 1300; CIRC = 2 * PI * 15
onClick():
  if state !== "idle": return
  state = "shrinking"
  if reduce.matches:
    // não encolhe; troca texto e fundo, espera PROGRESS_MS e confirma
  else:
    btn.classList.add("is-loading"); btn.setAttribute("aria-busy", "true")
    waitTransitionEnd(width, fallback=700ms) -> runProgress()

runProgress():
  rAF(step): p = (now - start) / PROGRESS_MS
  ring.style.strokeDashoffset = CIRC * (1 - p)
  if p >= 1: finish() -> setTimeout(expand, doneDelay)
```

- **Regras:**
  - Cliques extras durante `shrinking`, `running` ou `done` são ignorados pela máquina de estados.
  - Fallback de `700ms` garante que o progresso nunca fique preso se `transitionend` não disparar.
  - Com `prefers-reduced-motion: reduce`, o botão não encolhe — mantém geometria e comunica via texto/cor/status.
- **Exceções:**
  - Aba em segundo plano durante `transitionend`: o fallback de 700ms assume o avanço.
  - Reduced motion: pula encolhimento e arco, trocando apenas texto, cor e `aria-busy`.

---

## 4. Contrato Visual

- **Dimensões:** `width: 168px`, `height: 56px`, `width: 56px`, `width: 28px`, `height: 28px`, `width: 2.4`, `width: 2.6`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 16px`, `padding: 0`
- **Posicionamento:** `display: flex`, `align-items: center`, `position: relative`, `display: grid`, `place-items: center`, `transform-origin: center`, `display: none`
- **Tipografia:** `font-weight: 500`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--b2p-ink`, `--b2p-paper`, `--b2p-done`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`, `border-radius: 999px`
- **Sombras:** Sem elevação pesada em repouso; foco e elevação usam sombras sutis.
- **Animações:** `transition: width 420ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 320ms ease;`; `transition: opacity 140ms ease;`; `transition: none;`; `animation: b2p-pop 360ms cubic-bezier(0.2, 0.8, 0.2, 1);`; Keyframes: `@keyframes b2p-pop`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<span>`, `<svg>`, `<circle>`, `<path>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-hidden`, `aria-live`, `aria-busy`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-busy`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="button-to-progress"] .b2p, [data-pattern="button-to-progress"] .b2p.is-loading, [data-pattern="button-to-progress"] .b2p.is-done { transition: none; width: 168px; } [data-pattern="button-to-progress"] .b2p__ring, [data-pattern="button-to-progress"] .b2p.is-done .
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/06-button-to-progress.css`
  - `scripts/06-button-to-progress.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--b2p-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="button-to-progress"]` |
| `--b2p-paper` | `var(--white, #fffcf7)` | `/ [data-pattern="button-to-progress"]` |
| `--b2p-done` | `var(--pine, #1e4a42)` | `/ [data-pattern="button-to-progress"]` |

- **Instalação:**
  1. Copie `styles/06-button-to-progress.css` e `scripts/06-button-to-progress.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/06-button-to-progress.css">` e `<script src="scripts/06-button-to-progress.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="button-to-progress">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="button-to-progress"]` (e em `html.is-dark [data-pattern="button-to-progress"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="button-to-progress"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-b2p`, `data-b2p-label`, `data-b2p-ring`, `data-b2p-status`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Não colocar fallback de timeout para `transitionend` (se a largura já estiver igual ou a aba estiver oculta, trava para sempre).
  - Esquecer de atualizar `aria-busy` durante o carregamento.
- **Implementações incorretas:**
  - Remover o botão do DOM e inserir um spinner no lugar, perdendo o foco do teclado.
  - Usar `disabled` nativo sem avisar o status via `aria-live`.
- **Comportamentos a preservar:**
  - Sequência de 4 fases (encolher → arco 1,3s → confirmar → voltar) no mesmo `<button>`.
  - Cálculo exato da circunferência `2 * Math.PI * 15` para `r="15"`.
- **Limitações:**
  - O raio `RADIUS = 15` no JS deve casar exatamente com `r="15"` no `<circle>` do SVG.
  - Em produção, o `PROGRESS_MS` simulado deve ser substituído pelo progresso real ou por conclusão da Promise.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/06-button-to-progress.css` + `scripts/06-button-to-progress.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="button-to-progress"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-b2p`, `data-b2p-label`, `data-b2p-ring`, `data-b2p-status`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-loading`, `.is-done`. Atributos ARIA dinâmicos: `aria-busy`. Transições completas conforme a tabela da Seção 3: **Idle (repouso)** (Sem `.is-loading` nem `.is-done`); **Loading (encolhido + arco)** (`.is-loading` + `aria-busy="true"`); **Done (confirmado)** (`.is-done` + `aria-busy="false"`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `transitionend`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Idle → Shrinking (`click`): trava novos cliques, adiciona `.is-loading` e `aria-busy="true"`, aguarda `transitionend` de `width` (com fallback `setTimeout` de `700ms` caso a transição não dispare). Running (`runProgress()`): anima `stroke-dashoffset` de `CIRC` até `0` em `PROGRESS_MS = 1300ms` via `requestAnimationFrame`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: width 420ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 320ms ease;`; `transition: opacity 140ms ease;`; `transition: none;`; `animation: b2p-pop 360ms cubic-bezier(0.2, 0.8, 0.2, 1);`; Keyframes: `@keyframes b2p-pop`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Sequência de 4 fases (encolher → arco 1,3s → confirmar → voltar) no mesmo `<button>`..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="button-to-progress"] .b2p, [data-pattern="button-to-progress"] .b2p.is-loading, [data-pattern="button-to-progress"] .b2p.is-done { transition: none; width: 168px; } [data-pattern="button-to-progress"] .b2p__ring, [data-pattern="button-to-progress"] .b2p.is-done .
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--b2p-ink` (`var(--ink, #1c1714)`), `--b2p-paper` (`var(--white, #fffcf7)`), `--b2p-done` (`var(--pine, #1e4a42)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`, `<svg>`, `<circle>`, `<path>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-hidden`, `aria-live`, `aria-busy`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Aba em segundo plano durante `transitionend`: o fallback de 700ms assume o avanço. Reduced motion: pula encolhimento e arco, trocando apenas texto, cor e `aria-busy`. Cliques extras durante `shrinking`, `running` ou `done` são ignorados pela máquina de estados.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/06-button-to-progress.css`, `scripts/06-button-to-progress.js` e o miolo HTML dentro de `<div data-pattern="button-to-progress">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="button-to-progress"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Idle (repouso), Loading (encolhido + arco), Done (confirmado)) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
