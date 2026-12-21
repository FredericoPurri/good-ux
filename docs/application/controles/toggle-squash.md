# 01 · Toggle squash

> Contrato canônico de reprodução do Ateliê (`docs/application/controles/toggle-squash.md`).
> Fonte de verdade: `styles/01-toggle-squash.css`, `scripts/01-toggle-squash.js` e `<section id="toggle-squash">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Toggle squash (`#01`)
- **ID / Escopo:** `toggle-squash` (`[data-pattern="toggle-squash"]`)
- **Categoria:** `controles` (Controles)
- **Segmento:** `application`
- **Descrição:** O interruptor esmaga no clique e o knob viaja como borracha, sem sair do trilho.
- **Objetivo:** Confirmar visualmente uma alternância booleana frequente com resposta tátil orgânica (esmagamento elástico do trilho) sem atrasar a troca de estado.
- **Casos de utilização:**
  - Preferências imediatas de liga/desliga (ex.: notificações, som, modo compacto).
  - Configurações reversíveis acionadas com alta frequência em painéis de aplicação.
  - **Quando não usar:** Ações destrutivas ou difíceis de desfazer — prefira `hold-to-confirm` (#02).
- **Relacionados:**
- `#tap-pill-glide` — **Tap pill glide** (`docs/application/controles/tap-pill-glide.md`)
- `#liquid-heart` — **Liquid heart** (`docs/application/controles/liquid-heart.md`)
- `#dark-wipe` — **Dark mode wipe** (`docs/application/controles/dark-wipe.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `.sq`: contêiner vertical centralizado do controle e da legenda.
  - `button.sq__button[role="switch"][aria-checked][data-sq-toggle]`: gatilho acessível do interruptor.
  - `span.sq__track`: trilho de 96×52px com `padding: 6px` que recebe o `scale` da animação `sq-squash`.
  - `span.sq__knob`: pino circular de 40×40px que desliza `44px` apenas em `translate`.
  - `p.cue[data-sq-state]`: legenda auxiliar de estado (opcional).
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="toggle-squash"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-sq-toggle`, `data-sq-state`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-checked`) e papéis (`role="switch"`) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="toggle-squash"]` e os seletores `data-*` consultados em `scripts/01-toggle-squash.js` (`data-pattern`, `data-sq-toggle`, `data-sq-state`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="toggle-squash"] -->
<div data-pattern="toggle-squash">
<p class="stage__tag">Ao vivo</p>
              <div class="sq">
                <button type="button" class="sq__button" data-sq-toggle role="switch" aria-checked="false">
                  <span class="sq__track">
                    <span class="sq__knob"></span>
                  </span>
                  <span class="sq__name">Notificações</span>
                </button>
              </div>
              <p class="cue" data-sq-state>Desligadas. Clique e o trilho esmaga.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Inicialização: busca `[data-pattern="toggle-squash"]`, `[data-sq-toggle]`, `[data-sq-state]` e `.sq__track`; lê `window.matchMedia('(prefers-reduced-motion: reduce)')`.
  - Ativação (`click`): inverte `aria-checked !== 'true'`, chama `setOn(next)` para sincronizar `.is-on`, `aria-checked` e o texto de `[data-sq-state]`.
  - Ciclo elástico: se `reduce.matches` for falso, remove `.is-squashing`, força reflow com `void track.offsetWidth` e reaplica `.is-squashing` para disparar `sq-squash` (560ms).
  - Encerramento (`animationend` no `.sq__track`): remove `.is-squashing` deixando o botão pronto para o próximo clique.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Desligado (repouso) | `aria-checked="false"` (sem `.is-on`) | Trilho em `--sq-off`, knob em `translate: 0 0`. |
| Ligado | `.is-on` + `aria-checked="true"` | Trilho em `--sq-on` (280ms ease), knob em `translate: 44px 0` (520ms cubic-bezier(0.34, 1.4, 0.64, 1)). |
| Esmagando (transitório) | `.is-squashing` em `.sq__button` | `.sq__track` roda `@keyframes sq-squash` (560ms linear: 1→1.14/0.78→0.97/1.07→1); removido no `animationend`. |

- **Eventos:** `click`, `animationend` — registrados no escopo de `[data-pattern="toggle-squash"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** O trilho achata e estica num ciclo de 560 ms. O knob só anda no translate e herda o squash do pai. scale e translate não se apagam.
- **Transições:** `transition: background-color 280ms ease;`; `transition: translate 520ms cubic-bezier(0.34, 1.4, 0.64, 1);`; `transition: none;`; `animation: sq-squash 560ms linear;`; `animation: none;`; Keyframes: `@keyframes sq-squash`
- **Lógica / Pseudocódigo real:**

```text
onClick(button):
  next = button.getAttribute("aria-checked") !== "true"
  button.classList.toggle("is-on", next)
  button.setAttribute("aria-checked", next ? "true" : "false")
  updateCue(next)
  if !prefersReducedMotion && track:
    button.classList.remove("is-squashing")
    void track.offsetWidth // reinicia keyframe em cliques rápidos
    button.classList.add("is-squashing")

onAnimationEnd(track):
  button.classList.remove("is-squashing")
```

- **Regras:**
  - `.is-on` e `aria-checked="true"` caminham sempre juntos em `setOn(on)`.
  - O knob nunca aplica `scale` próprio; ele herda o squash do pai `.sq__track` enquanto anima apenas `translate`.
  - Não há listener `keydown` extra porque `<button>` nativo já dispara `click` com Space e Enter.
- **Exceções:**
  - Cliques rápidos antes de 560ms: remover `.is-squashing` + `void track.offsetWidth` + reaplicar reinicia o keyframe sem travar.
  - Com `prefers-reduced-motion: reduce`: JS retorna antes de aplicar `.is-squashing` e CSS zera `transition` do knob e `animation` do trilho.

---

## 4. Contrato Visual

- **Dimensões:** `width: 96px`, `height: 52px`, `width: 40px`, `height: 40px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 14px`, `padding: 0`, `padding: 6px`
- **Posicionamento:** `display: flex`, `align-items: center`, `display: inline-flex`, `display: block`
- **Tipografia:** `font-size: 1.05rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--sq-off`, `--sq-on`, `--sq-knob`, `--sq-ink`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`, `border-radius: 999px`, `border-radius: 50%`
- **Sombras:** `box-shadow: inset 0 0 0 1px rgba(28, 23, 20, 0.06)`, `box-shadow: 0 6px 14px rgba(28, 23, 20, 0.16)`
- **Animações:** `transition: background-color 280ms ease;`; `transition: translate 520ms cubic-bezier(0.34, 1.4, 0.64, 1);`; `transition: none;`; `animation: sq-squash 560ms linear;`; `animation: none;`; Keyframes: `@keyframes sq-squash`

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
- **ARIA:** Papéis: `role="switch"`. Atributos: `aria-checked`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-checked`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="toggle-squash"] .sq__knob { transition: none; } [data-pattern="toggle-squash"] .sq__button.is-squashing .sq__track { animation: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/01-toggle-squash.css`
  - `scripts/01-toggle-squash.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--sq-off` | `#e4dcd0` | `/ [data-pattern="toggle-squash"]` |
| `--sq-on` | `var(--pine, #1e4a42)` | `/ [data-pattern="toggle-squash"]` |
| `--sq-knob` | `var(--white, #fffcf7)` | `/ [data-pattern="toggle-squash"]` |
| `--sq-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="toggle-squash"]` |

- **Instalação:**
  1. Copie `styles/01-toggle-squash.css` e `scripts/01-toggle-squash.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/01-toggle-squash.css">` e `<script src="scripts/01-toggle-squash.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="toggle-squash">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="toggle-squash"]` (e em `html.is-dark [data-pattern="toggle-squash"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="toggle-squash"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-sq-toggle`, `data-sq-state`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Usar `transform: translateX(...)` no knob junto com `transform: scale(...)` no mesmo elemento, fazendo uma propriedade sobrescrever a outra.
  - Esquecer de sincronizar `aria-checked` junto com `.is-on`.
- **Implementações incorretas:**
  - Construir o switch com `<div>` clicável sem `role="switch"` e sem `<button type="button">`.
  - Calcular o deslocamento do knob em `%` em vez de `96 - 6 - 6 - 40 = 44px`.
- **Comportamentos a preservar:**
  - Separação de propriedades CSS individuais (`translate` no knob, `scale` no trilho).
  - Curva de overshoot `cubic-bezier(0.34, 1.4, 0.64, 1)` de 520ms no knob combinada aos 560ms do trilho.
- **Limitações:**
  - O deslocamento `44px` assume trilho de `96px`, `padding: 6px` e knob de `40px`; alterar essas medidas exige recalcular `translate`.
  - O script inicializa apenas a primeira ocorrência de `[data-pattern="toggle-squash"]` na página.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/01-toggle-squash.css` + `scripts/01-toggle-squash.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="toggle-squash"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-sq-toggle`, `data-sq-state`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-on`, `.is-squashing`. Atributos ARIA dinâmicos: `aria-checked`. Transições completas conforme a tabela da Seção 3: **Desligado (repouso)** (`aria-checked="false"` (sem `.is-on`)); **Ligado** (`.is-on` + `aria-checked="true"`); **Esmagando (transitório)** (`.is-squashing` em `.sq__button`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `animationend`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Inicialização: busca `[data-pattern="toggle-squash"]`, `[data-sq-toggle]`, `[data-sq-state]` e `.sq__track`; lê `window.matchMedia('(prefers-reduced-motion: reduce)')`. Ativação (`click`): inverte `aria-checked !== 'true'`, chama `setOn(next)` para sincronizar `.is-on`, `aria-checked` e o texto de `[data-sq-state]`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: background-color 280ms ease;`; `transition: translate 520ms cubic-bezier(0.34, 1.4, 0.64, 1);`; `transition: none;`; `animation: sq-squash 560ms linear;`; `animation: none;`; Keyframes: `@keyframes sq-squash`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Separação de propriedades CSS individuais (`translate` no knob, `scale` no trilho)..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="toggle-squash"] .sq__knob { transition: none; } [data-pattern="toggle-squash"] .sq__button.is-squashing .sq__track { animation: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--sq-off` (`#e4dcd0`), `--sq-on` (`var(--pine, #1e4a42)`), `--sq-knob` (`var(--white, #fffcf7)`), `--sq-ink` (`var(--ink, #1c1714)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`; papéis: `role="switch"`; ARIA: `aria-checked`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Cliques rápidos antes de 560ms: remover `.is-squashing` + `void track.offsetWidth` + reaplicar reinicia o keyframe sem travar. Com `prefers-reduced-motion: reduce`: JS retorna antes de aplicar `.is-squashing` e CSS zera `transition` do knob e `animation` do trilho. `.is-on` e `aria-checked="true"` caminham sempre juntos em `setOn(on)`.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/01-toggle-squash.css`, `scripts/01-toggle-squash.js` e o miolo HTML dentro de `<div data-pattern="toggle-squash">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="toggle-squash"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Desligado (repouso), Ligado, Esmagando (transitório)) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
