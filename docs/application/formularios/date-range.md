# 12 · Date range

> Contrato canônico de reprodução do Ateliê (`docs/application/formularios/date-range.md`).
> Fonte de verdade: `styles/12-date-range.css`, `scripts/12-date-range.js` e `<section id="date-range">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Date range (`#12`)
- **ID / Escopo:** `date-range` (`[data-pattern="date-range"]`)
- **Categoria:** `formularios` (Formulários)
- **Segmento:** `application`
- **Descrição:** Um campo partido em De e Até. Um calendário, da mesma largura, abre embaixo.
- **Objetivo:** Permitir a seleção intuitiva de um intervalo de datas (início e fim) em um calendário flutuante com prévia visual da faixa ao passar o ponteiro.
- **Casos de utilização:**
  - Filtros de período em relatórios, extratos, reservas ou agendas.
  - Campos de formulário que exigem duas datas coerentes (início <= fim).
  - **Quando não usar:** Seleção de uma data única simples (um `<input type="date">` nativo pode bastar) ou períodos fixos pré-definidos (use `tap-pill-glide` #04).
- **Relacionados:**
- `#dropdown` — **Dropdown** (`docs/application/formularios/dropdown.md`)
- `#select-modes` — **Select modes** (`docs/application/formularios/select-modes.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.dr[data-dr]`: contêiner principal que alterna `.is-open` e `.is-closing`.
  - Botões de gatilho `[data-dr-open]` exibindo `[data-dr-start]` e `[data-dr-end]` (com `.is-active` no campo ativo).
  - `div.dr__pop[data-dr-pop]`: popover do calendário com animação `dr-emerge` / `dr-fold`.
  - Cabeçalho `[data-dr-prev]`, `[data-dr-label]`, `[data-dr-next]`, cabeçalho de dias `[data-dr-week]`, grade `[data-dr-grid]` e botão `[data-dr-clear]`.
  - `p.cue[data-dr-status]`: resumo legível do intervalo escolhido.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="date-range"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-dr`, `data-dr-open`, `data-dr-start`, `data-dr-end`, `data-dr-pop`, `data-dr-prev`, `data-dr-label`, `data-dr-next`, `data-dr-week`, `data-dr-grid`, `data-dr-clear`, `data-dr-status`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-expanded`, `aria-label`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="date-range"]` e os seletores `data-*` consultados em `scripts/12-date-range.js` (`data-pattern`, `data-dr`, `data-dr-pop`, `data-dr-grid`, `data-dr-label`, `data-dr-start`, `data-dr-end`, `data-dr-status`, `data-dr-open`, `data-dr-prev`, `data-dr-next`, `data-dr-clear`, `data-dr-week`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="date-range"] -->
<div data-pattern="date-range">
<p class="stage__tag">Ao vivo</p>
              <div class="dr" data-dr>
                <div class="dr__fields">
                  <button type="button" class="dr__field" data-dr-open="start" aria-expanded="false">
                    <span>De</span>
                    <strong data-dr-start>Escolher</strong>
                  </button>
                  <button type="button" class="dr__field" data-dr-open="end" aria-expanded="false">
                    <span>Até</span>
                    <strong data-dr-end>Escolher</strong>
                  </button>
                </div>
                <div class="dr__pop" data-dr-pop hidden>
                  <div class="dr__nav">
                    <button type="button" data-dr-prev aria-label="Mês anterior"><span class="dr__chev dr__chev--prev"></span></button>
                    <p data-dr-label></p>
                    <button type="button" data-dr-next aria-label="Próximo mês"><span class="dr__chev dr__chev--next"></span></button>
                  </div>
                  <div class="dr__week" data-dr-week></div>
                  <div class="dr__grid" data-dr-grid></div>
                  <div class="dr__foot">
                    <button type="button" class="dr__clear" data-dr-clear>Limpar</button>
                  </div>
                </div>
              </div>
              <p class="cue" data-dr-status>Escolha o de, depois o até.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Abertura (`click` em `[data-dr-open]`): abre `[data-dr-pop]` com `.is-open`, marca campo ativo e renderiza o mês corrente via `paint()`.
  - Seleção (`pick(key)`): 1º clique define `start` e limpa `end`; 2º clique define `end` (invertendo automaticamente se for anterior a `start`).
  - Prévia (`pointerenter` nos dias / `pointerleave` na grade): enquanto só `start` existe, destaca com `.is-preview` todos os dias entre `start` e o dia sob o ponteiro.
  - Navegação por mês e teclado: `[data-dr-prev]`/`[data-dr-next]` mudam o mês; setas `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` andam ±1/±7 dias; `Escape` ou clique fora fecham com `.is-closing` (aguardando `animationend` + fallback timeout).
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Aberto / Fechando | `.is-open` / `.is-closing` em `[data-dr]` | Popover entra com `dr-emerge` e sai com `dr-fold`. |
| Início / Fim | `.is-start` / `.is-end` no botão do dia | Destaque em `--dr-accent` nas pontas do intervalo. |
| Intervalo / Prévia | `.is-between` / `.is-preview` nos dias intermediários | Faixa contínua em `--dr-fill` conectando início e fim (ou ponteiro). |
| Hoje / Fora do mês | `.is-today` / `.is-out` | Diferencia o dia atual e dias de meses adjacentes. |

- **Eventos:** `click`, `pointerenter`, `animationend`, `pointerleave`, `keydown`, `pointerdown` — registrados no escopo de `[data-pattern="date-range"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** O calendário se desdobra do centro do campo ao abrir e dobra de volta ao fechar. O primeiro clique marca o início e limpa o fim. O segundo marca o fim, troca se vier antes, e o calendário fecha. Com o fim vazio, o ponteiro pinta a prévia. A semana começa no domingo. WEEK_START no JS vira isso para segunda. Clique fora, Escape ou Limpar resolvem.
- **Transições:** `animation: dr-emerge 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: dr-fold 220ms ease forwards;`; `animation: none;`; Keyframes: `@keyframes dr-emerge`, `@keyframes dr-fold`
- **Lógica / Pseudocódigo real:**

```text
WEEK_START = 0 // 0=domingo
pick(day):
  if !start || (start && end):
    start = day; end = null
  else:
    if day < start: [start, end] = [day, start]
    else: end = day
  restyle(); say()

onKeyDown(grid):
  ArrowLeft(-1d), ArrowRight(+1d), ArrowUp(-7d), ArrowDown(+7d), Escape(close)
```

- **Regras:**
  - Datas são normalizadas com `strip(date)` (meia-noite local) evitando bugs de fuso/horário de verão.
  - Se o segundo clique for anterior ao primeiro, o algoritmo inverte automaticamente para manter `start <= end`.
  - `closeToken` protege o fechamento animado caso o usuário reabra durante `dr-fold`.
- **Exceções:**
  - Botão `[data-dr-clear]`: limpa `start` e `end` e atualiza status.
  - Reduced motion: abre e fecha imediatamente sem `dr-emerge`/`dr-fold`.

---

## 4. Contrato Visual

- **Dimensões:** `min-height: 540px`, `width: min(100%, 340px)`, `width: 32px`, `height: 32px`, `width: 8px`, `height: 8px`, `height: 36px`, `width: 28px`, `height: 28px`, `min-height: 28px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 2px`, `padding: 12px 16px 14px`, `padding: 12px`, `margin: 0`, `padding: 0`, `margin: auto`, `inset: 4px 0`
- **Posicionamento:** `justify-content: flex-start`, `position: relative`, `display: grid`, `grid-template-columns: 1fr 1fr`, `display: flex`, `align-items: flex-start`, `position: absolute`, `transform-origin: center top`
- **Tipografia:** `font-size: 0.68rem`, `letter-spacing: 0.14em`, `font-weight: 500`, `font-variant-numeric: tabular-nums`, `letter-spacing: 0.06em`, `font-size: 0.88rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--dr-ink`, `--dr-soft`, `--dr-muted`, `--dr-paper`, `--dr-fill`, `--dr-accent`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border-radius: 18px`, `border: 0`, `border-radius: 20px`, `border-radius: 999px`, `border-radius: 50%`
- **Sombras:** `box-shadow: 0 0 0 1px rgba(28, 23, 20, 0.1), 0 14px 30px rgba(28, 23, 20, 0.05)`, `box-shadow: inset 1px 0 0 rgba(28, 23, 20, 0.1)`, `box-shadow: 0 22px 48px rgba(28, 23, 20, 0.14), 0 0 0 1px rgba(28, 23, 20, 0.06)`, `box-shadow: inset 0 0 0 1px var(--dr-accent)`, `box-shadow: none`
- **Animações:** `animation: dr-emerge 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: dr-fold 220ms ease forwards;`; `animation: none;`; Keyframes: `@keyframes dr-emerge`, `@keyframes dr-fold`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<span>`, `<strong>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-expanded`, `aria-label`.
- **Teclado:** Teclas tratadas explicitamente no JS: `Space`, `Escape`, `ArrowRight`, `ArrowLeft`, `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-label`, `aria-expanded`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="date-range"] .dr.is-open .dr__pop, [data-pattern="date-range"] .dr.is-closing .dr__pop { animation: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/12-date-range.css`
  - `scripts/12-date-range.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--dr-ink` | `var(--ink, #1c1714)` | `[data-pattern="date-range"]` |
| `--dr-soft` | `var(--ink-soft, #5e564e)` | `[data-pattern="date-range"]` |
| `--dr-muted` | `var(--muted, #8a8178)` | `[data-pattern="date-range"]` |
| `--dr-paper` | `var(--white, #fffcf7)` | `[data-pattern="date-range"]` |
| `--dr-fill` | `#f0d2c8` | `[data-pattern="date-range"]` |
| `--dr-accent` | `var(--terracotta, #c24b32)` | `[data-pattern="date-range"]` |

- **Instalação:**
  1. Copie `styles/12-date-range.css` e `scripts/12-date-range.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/12-date-range.css">` e `<script src="scripts/12-date-range.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="date-range">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="date-range"]` (e em `html.is-dark [data-pattern="date-range"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="date-range"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-dr`, `data-dr-pop`, `data-dr-grid`, `data-dr-label`, `data-dr-start`, `data-dr-end`, `data-dr-status`, `data-dr-open`, `data-dr-prev`, `data-dr-next`, `data-dr-clear`, `data-dr-week`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Comparar objetos `Date` com horas diferentes sem zerar horas/minutos/segundos.
  - Não inverter automaticamente quando o usuário clica primeiro na data final e depois na inicial.
- **Implementações incorretas:**
  - Montar a grade concatenando HTML em `innerHTML` a cada troca de mês.
  - Fechar o popover abruptamente sem devolver foco ao gatilho no `Escape`.
- **Comportamentos a preservar:**
  - Prévia contínua `.is-preview` entre o 1º clique e o ponteiro.
  - Navegação de 4 direções na grade (`±1` e `±7` dias).
- **Limitações:**
  - Exibe um mês por vez; `WEEK_START = 0` (domingo) está no topo do JS caso precise mudar para segunda (`1`).
  - Formato de data em português brasileiro.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/12-date-range.css` + `scripts/12-date-range.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="date-range"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-dr`, `data-dr-pop`, `data-dr-grid`, `data-dr-label`, `data-dr-start`, `data-dr-end`, `data-dr-status`, `data-dr-open`, `data-dr-prev`, `data-dr-next`, `data-dr-clear`, `data-dr-week`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-out`, `.is-today`, `.is-start`, `.is-end`, `.is-between`, `.is-preview`, `.is-closing`, `.is-open`, `.is-active`. Atributos ARIA dinâmicos: `aria-label`, `aria-expanded`. Transições completas conforme a tabela da Seção 3: **Aberto / Fechando** (`.is-open` / `.is-closing` em `[data-dr]`); **Início / Fim** (`.is-start` / `.is-end` no botão do dia); **Intervalo / Prévia** (`.is-between` / `.is-preview` nos dias intermediários); **Hoje / Fora do mês** (`.is-today` / `.is-out`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `pointerenter`, `animationend`, `pointerleave`, `keydown`, `pointerdown`. Teclas tratadas explicitamente no JS: `Space`, `Escape`, `ArrowRight`, `ArrowLeft`, `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Abertura (`click` em `[data-dr-open]`): abre `[data-dr-pop]` com `.is-open`, marca campo ativo e renderiza o mês corrente via `paint()`. Seleção (`pick(key)`): 1º clique define `start` e limpa `end`; 2º clique define `end` (invertendo automaticamente se for anterior a `start`).

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `animation: dr-emerge 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `animation: dr-fold 220ms ease forwards;`; `animation: none;`; Keyframes: `@keyframes dr-emerge`, `@keyframes dr-fold`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Prévia contínua `.is-preview` entre o 1º clique e o ponteiro..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="date-range"] .dr.is-open .dr__pop, [data-pattern="date-range"] .dr.is-closing .dr__pop { animation: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--dr-ink` (`var(--ink, #1c1714)`), `--dr-soft` (`var(--ink-soft, #5e564e)`), `--dr-muted` (`var(--muted, #8a8178)`), `--dr-paper` (`var(--white, #fffcf7)`), `--dr-fill` (`#f0d2c8`), `--dr-accent` (`var(--terracotta, #c24b32)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`, `<strong>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-expanded`, `aria-label`. Teclas tratadas explicitamente no JS: `Space`, `Escape`, `ArrowRight`, `ArrowLeft`, `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Botão `[data-dr-clear]`: limpa `start` e `end` e atualiza status. Reduced motion: abre e fecha imediatamente sem `dr-emerge`/`dr-fold`. Datas são normalizadas com `strip(date)` (meia-noite local) evitando bugs de fuso/horário de verão.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/12-date-range.css`, `scripts/12-date-range.js` e o miolo HTML dentro de `<div data-pattern="date-range">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="date-range"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Aberto / Fechando, Início / Fim, Intervalo / Prévia, Hoje / Fora do mês) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
