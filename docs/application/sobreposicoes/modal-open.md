# 13 · Modal open

> Contrato canônico de reprodução do Ateliê (`docs/application/sobreposicoes/modal-open.md`).
> Fonte de verdade: `styles/13-modal-open.css`, `scripts/13-modal-open.js` e `<section id="modal-open">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Modal open (`#13`)
- **ID / Escopo:** `modal-open` (`[data-pattern="modal-open"]`)
- **Categoria:** `sobreposicoes` (Sobreposições)
- **Segmento:** `application`
- **Descrição:** O diálogo nasce no centro do botão e pousa no meio da tela. O fundo borra junto. O X ou o clique fora devolvem o foco.
- **Objetivo:** Abrir um diálogo nativo (`<dialog>`) que emerge visualmente do centro do botão gatilho até o centro da tela, com véu desfocado e fechamento animado sem perda de foco.
- **Casos de utilização:**
  - Confirmações detalhadas, formulários rápidos ou inspeções que exigem atenção exclusiva.
  - Sobreposições modais onde a top-layer nativa e o foco preso são indispensáveis.
  - **Quando não usar:** Ações rápidas de 2–5 itens (use `origin-aware-menu` #07) ou painéis laterais de filtro/navegação (use `offcanvas` #30).
- **Relacionados:**
- `#origin-aware-menu` — **Origin aware menu** (`docs/application/sobreposicoes/origin-aware-menu.md`)
- `#offcanvas` — **Offcanvas drawer** (`docs/application/navegacao/offcanvas.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `button[data-md-open]`: botão gatilho cujo centro define `--md-x` e `--md-y`.
  - `dialog.md[data-md][aria-labelledby]`: elemento `<dialog>` nativo aberto via `showModal()`.
  - `button[data-md-close]`: botão(ões) de fechamento dentro do diálogo.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="modal-open"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-md-open`, `data-md`, `data-md-close`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-labelledby`, `aria-label`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="modal-open"]` e os seletores `data-*` consultados em `scripts/13-modal-open.js` (`data-pattern`, `data-md-open`, `data-md`, `data-md-close`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="modal-open"] -->
<div data-pattern="modal-open">
<p class="stage__tag">Ao vivo</p>
              <button type="button" class="md__open" data-md-open>Abrir a ficha</button>
              <dialog class="md" data-md aria-labelledby="md-title">
                <div class="md__card">
                  <button type="button" class="md__x" data-md-close aria-label="Fechar"></button>
                  <p class="md__kicker">Ficha</p>
                  <h3 id="md-title">Ana Martins</h3>
                  <p>Revisão de movimento. O gesto entra, espera, e devolve a página no mesmo botão.</p>
                </div>
              </dialog>
              <p class="cue">O X, o véu ou Escape devolvem o foco.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Abertura (`click` em `[data-md-open]`): calcula o vetor do centro do botão até o centro da viewport (`place()`), escreve `--md-x` e `--md-y`, chama `lockPage()` (trava scroll preservando `scrollY`), chama `dialog.showModal()` e roda `md-in` + `md-veil`.
  - Fechamento (`click` em `[data-md-close]`, clique no backdrop ou evento `cancel` do `Escape`): impede o fechamento instantâneo no `cancel`, aplica `.is-closing` rodando `md-out` + `md-veil-out`.
  - Finalização (`animationend` no `dialog` ou fallback timeout): remove `.is-closing`, chama `dialog.close()`, executa `unlockPage()` restaurando `scrollY` e devolve o foco ao botão gatilho.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Fechado | `<dialog>` sem atributo `[open]` | Oculto nativamente pelo navegador. |
| Aberto | `dialog[open]` (sem `.is-closing`) | Na top-layer com animação `md-in` partindo de `(--md-x, --md-y)` e backdrop com `md-veil` (`--md-blur: 16px`). |
| Fechando | `dialog[open].is-closing` | Executa `md-out` + `md-veil-out` antes de chamar `dialog.close()`. |

- **Eventos:** `animationend`, `click`, `cancel` — registrados no escopo de `[data-pattern="modal-open"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** showModal() abre na camada de cima. --md-x e --md-y são o centro do botão, medidos antes de abrir. O cartão anima até o centro da tela e o backdrop-filter borra no mesmo tempo. Enquanto está aberto, a página não rola. O scroll fica no diálogo, e só se o cartão for mais alto que a tela. Ao fechar, a página continua no mesmo ponto. Não há botão escrito Fechar: o X no canto, o clique fora ou Escape. .is-closing segura o close() até a saída acabar.
- **Transições:** `animation: md-in 360ms cubic-bezier(0.2, 0.8, 0.2, 1) both;`; `animation: md-veil 360ms ease both;`; `animation: md-out 320ms ease both;`; `animation: md-veil-out 320ms ease both;`; `animation: none;`; Keyframes: `@keyframes md-in`, `@keyframes md-veil`, `@keyframes md-veil-out`, `@keyframes md-out`
- **Lógica / Pseudocódigo real:**

```text
onOpen():
  place() // --md-x = btnCenterX - vw/2 ; --md-y = btnCenterY - vh/2
  lockPage()
  dialog.showModal()

onCancel(e) / onCloseClick():
  e.preventDefault()
  if reduce.matches: finish(); return
  dialog.classList.add("is-closing")
  waitAnimationEnd(dialog, fallback) -> finish()

finish():
  dialog.classList.remove("is-closing")
  dialog.close(); unlockPage(); trigger.focus()
```

- **Regras:**
  - Usa `<dialog>` nativo + `showModal()`, garantindo top-layer, inert no fundo e trap de foco sem JS manual.
  - Intercepta o evento `cancel` (`Escape`) para animar a saída antes de `dialog.close()`.
  - Restaura exatamente a posição `scrollY` ao desbloquear a página.
- **Exceções:**
  - Clique no backdrop: detectado verificando se o clique caiu fora do retângulo interno do `<dialog>`.
  - Reduced motion: pula `.is-closing` e fecha/abre instantaneamente.

---

## 4. Contrato Visual

- **Dimensões:** `height: 52px`, `max-width: calc(100vw - 32px)`, `max-height: calc(100dvh - 32px)`, `width: min(400px, calc(100vw - 32px))`, `width: 32px`, `height: 32px`, `width: 16px`, `height: 1.5px`, `height: 1`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `padding: 0 22px`, `margin: auto`, `padding: 0`, `padding: 28px 28px 26px`, `margin: 0`, `margin: 8px 0 0`, `margin: 12px 0 0`
- **Posicionamento:** `position: relative`, `position: absolute`
- **Tipografia:** `font-weight: 500`, `font-size: 0.72rem`, `letter-spacing: 0.16em`, `font-family: var(--serif, Georgia, serif)`, `font-weight: 560`, `font-size: 2.2rem`, `letter-spacing: -0.04em`, `line-height: 1`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--md-ink`, `--md-paper`, `--md-soft`, `--md-x`, `--md-y`, `--md-blur`, `--md-blur`, `--md-blur`, `--md-blur`, `--md-blur`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`, `border-radius: 999px`, `border-radius: 24px`, `border-radius: 1px`
- **Sombras:** `backdrop-filter: blur(var(--md-blur))`, `box-shadow: 0 30px 70px rgba(28, 23, 20, 0.22)`, `backdrop-filter: blur(0px)`, `backdrop-filter: blur(16px)`
- **Animações:** `animation: md-in 360ms cubic-bezier(0.2, 0.8, 0.2, 1) both;`; `animation: md-veil 360ms ease both;`; `animation: md-out 320ms ease both;`; `animation: md-veil-out 320ms ease both;`; `animation: none;`; Keyframes: `@keyframes md-in`, `@keyframes md-veil`, `@keyframes md-veil-out`, `@keyframes md-out`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<dialog>`, `<h3>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-labelledby`, `aria-label`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="modal-open"] .md, [data-pattern="modal-open"] .md::backdrop, [data-pattern="modal-open"] .md.is-closing, [data-pattern="modal-open"] .md[open].is-closing::backdrop { animation: none; } [data-pattern="modal-open"] .md[open] { --md-blur: 16px; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/13-modal-open.css`
  - `scripts/13-modal-open.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--md-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="modal-open"]` |
| `--md-paper` | `var(--white, #fffcf7)` | `/ [data-pattern="modal-open"]` |
| `--md-soft` | `var(--ink-soft, #5e564e)` | `/ [data-pattern="modal-open"]` |
| `--md-x` | `0px` | `[data-pattern="modal-open"] .md` |
| `--md-y` | `0px` | `[data-pattern="modal-open"] .md` |
| `--md-blur` | `0px` | `[data-pattern="modal-open"] .md` |
| `--md-blur` | `0px` | `@keyframes md-in { from` |
| `--md-blur` | `16px` | `to` |
| `--md-blur` | `16px` | `@keyframes md-out { from` |
| `--md-blur` | `16px` | `[data-pattern="modal-open"] .md[open]` |

- **Instalação:**
  1. Copie `styles/13-modal-open.css` e `scripts/13-modal-open.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/13-modal-open.css">` e `<script src="scripts/13-modal-open.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="modal-open">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="modal-open"]` (e em `html.is-dark [data-pattern="modal-open"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="modal-open"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-md-open`, `data-md`, `data-md-close`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Chamar `dialog.close()` direto no clique sem esperar `md-out` — o navegador remove o diálogo no primeiro frame.
  - Usar `div` com `z-index: 9999` em vez de `<dialog>` + `showModal()`.
- **Implementações incorretas:**
  - Travar o scroll apenas com `overflow: hidden` sem preservar `scrollY`, fazendo a página pular ao fechar.
- **Comportamentos a preservar:**
  - Origem espacial `(--md-x, --md-y)` ligando o modal ao botão que o abriu.
  - Animação do blur do backdrop (`--md-blur: 0px → 16px`) sincronizada com a entrada/saída.
- **Limitações:**
  - Requer navegador com suporte a `<dialog>` e `::backdrop` (todos os navegadores modernos).
  - Se o botão gatilho sair da tela antes do fechamento, o retorno visual usa as últimas coordenadas medidas.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/13-modal-open.css` + `scripts/13-modal-open.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="modal-open"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-md-open`, `data-md`, `data-md-close`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-closing`. Atributos ARIA dinâmicos: sem ARIA mutado por JS. Transições completas conforme a tabela da Seção 3: **Fechado** (`<dialog>` sem atributo `[open]`); **Aberto** (`dialog[open]` (sem `.is-closing`)); **Fechando** (`dialog[open].is-closing`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `animationend`, `click`, `cancel`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Abertura (`click` em `[data-md-open]`): calcula o vetor do centro do botão até o centro da viewport (`place()`), escreve `--md-x` e `--md-y`, chama `lockPage()` (trava scroll preservando `scrollY`), chama `dialog.showModal()` e roda `md-in` + `md-veil`. Fechamento (`click` em `[data-md-close]`, clique no backdrop ou evento `cancel` do `Escape`): impede o fechamento instantâneo no `cancel`, aplica `.is-closing` rodando `md-out` + `md-veil-out`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `animation: md-in 360ms cubic-bezier(0.2, 0.8, 0.2, 1) both;`; `animation: md-veil 360ms ease both;`; `animation: md-out 320ms ease both;`; `animation: md-veil-out 320ms ease both;`; `animation: none;`; Keyframes: `@keyframes md-in`, `@keyframes md-veil`, `@keyframes md-veil-out`, `@keyframes md-out`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Origem espacial `(--md-x, --md-y)` ligando o modal ao botão que o abriu..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="modal-open"] .md, [data-pattern="modal-open"] .md::backdrop, [data-pattern="modal-open"] .md.is-closing, [data-pattern="modal-open"] .md[open].is-closing::backdrop { animation: none; } [data-pattern="modal-open"] .md[open] { --md-blur: 16px; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--md-ink` (`var(--ink, #1c1714)`), `--md-paper` (`var(--white, #fffcf7)`), `--md-soft` (`var(--ink-soft, #5e564e)`), `--md-x` (`0px`), `--md-y` (`0px`), `--md-blur` (`0px`), `--md-blur` (`0px`), `--md-blur` (`16px`), `--md-blur` (`16px`), `--md-blur` (`16px`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<dialog>`, `<h3>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-labelledby`, `aria-label`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Clique no backdrop: detectado verificando se o clique caiu fora do retângulo interno do `<dialog>`. Reduced motion: pula `.is-closing` e fecha/abre instantaneamente. Usa `<dialog>` nativo + `showModal()`, garantindo top-layer, inert no fundo e trap de foco sem JS manual.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/13-modal-open.css`, `scripts/13-modal-open.js` e o miolo HTML dentro de `<div data-pattern="modal-open">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="modal-open"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Fechado, Aberto, Fechando) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
