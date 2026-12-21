# 10 · Liquid heart

> Contrato canônico de reprodução do Ateliê (`docs/application/controles/liquid-heart.md`).
> Fonte de verdade: `styles/10-liquid-heart.css`, `scripts/10-liquid-heart.js` e `<section id="liquid-heart">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Liquid heart (`#10`)
- **ID / Escopo:** `liquid-heart` (`[data-pattern="liquid-heart"]`)
- **Categoria:** `controles` (Controles)
- **Segmento:** `application`
- **Descrição:** O coração esmaga, o líquido sobe dentro do contorno e três gotas saltam. Clicar de novo esvazia.
- **Objetivo:** Transformar um botão de curtir/favoritar em um gesto físico memorável onde o coração se enche de líquido com onda viva, gotas e contador animado.
- **Casos de utilização:**
  - Ações de curtir, favoritar ou salvar com feedback emocional positivo.
  - Contadores de reação onde o clique merece micro-recompensa visual.
  - **Quando não usar:** Ações administrativas ou utilitárias sérias (use `toggle-squash` #01).
- **Relacionados:**
- `#toggle-squash` — **Toggle squash** (`docs/application/controles/toggle-squash.md`)
- `#checkmark-draw` — **Checkmark draw** (`docs/application/feedback/checkmark-draw.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `button.lh[data-lh][aria-pressed][aria-label]`: botão principal.
  - SVG com `<clipPath>` em formato de coração, `<g data-lh-fill>` transladado verticalmente (`EMPTY_Y = 50` a `FULL_Y = -8`) e `<path data-lh-wave>` redesenhado em senoide.
  - Gotas decorativas animadas por `lh-drop-a`, `lh-drop-b`, `lh-drop-c` quando `.is-pop` é aplicada.
  - `span[data-lh-count]`: contador numérico com animação `lh-tick` (`.is-tick`).
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="liquid-heart"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-lh`, `data-lh-fill`, `data-lh-wave`, `data-lh-count`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-pressed`, `aria-label`, `aria-hidden`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="liquid-heart"]` e os seletores `data-*` consultados em `scripts/10-liquid-heart.js` (`data-pattern`, `data-lh-fill`, `data-lh`, `data-lh-wave`, `data-lh-count`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="liquid-heart"] -->
<div data-pattern="liquid-heart">
<p class="stage__tag">Ao vivo</p>
              <div class="lh-demo">
                <button type="button" class="lh" data-lh aria-pressed="false" aria-label="Guardar. 128 pessoas guardaram">
                  <span class="lh__drops" aria-hidden="true"><i></i><i></i><i></i></span>
                  <svg class="lh__svg" viewBox="0 0 64 64" aria-hidden="true">
                    <defs>
                      <clipPath id="liquid-heart-clip" clipPathUnits="userSpaceOnUse">
                        <path d="M32.2 54.8C18.2 45.4 8 36.2 8 25.4 8 17.6 13.9 12 21.2 12 25.6 12 29.2 14.3 32.2 18.4 35.2 14.3 38.8 12 43.2 12 50.5 12 56.2 17.6 56.2 25.4 56.2 36.2 46.2 45.4 32.2 54.8Z"></path>
                      </clipPath>
                    </defs>
                    <g clip-path="url(#liquid-heart-clip)">
                      <g data-lh-fill transform="translate(0 50)">
                        <path data-lh-wave></path>
                      </g>
                    </g>
                    <path class="lh__outline" d="M32.2 54.8C18.2 45.4 8 36.2 8 25.4 8 17.6 13.9 12 21.2 12 25.6 12 29.2 14.3 32.2 18.4 35.2 14.3 38.8 12 43.2 12 50.5 12 56.2 17.6 56.2 25.4 56.2 36.2 46.2 45.4 32.2 54.8Z"></path>
                  </svg>
                </button>
                <p class="lh__count"><span data-lh-count>128</span> guardaram</p>
              </div>
              <p class="cue">Clique para encher. Clique de novo para esvaziar.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Observação (`IntersectionObserver`): pausa o loop de onda quando o coração sai da tela para economizar bateria.
  - Clique (`click`): alterna `aria-pressed` e `.is-liked`, atualiza contador (`+1`/`-1`) disparando `.is-tick`, e se `!reduce.matches` aplica `.is-squashing` (`lh-squash`) e (ao curtir) `.is-pop` (gotas) + acorda `tick()`.
  - Loop da onda (`tick()`): interpola o nível vertical entre `EMPTY_Y = 50` e `FULL_Y = -8` e redesenha `wavePath(time)` no `<path data-lh-wave>`; hiberna quando vazio e assentado ou fora da viewport.
  - Encerramento (`animationend`): remove `.is-squashing`, `.is-tick` e `.is-pop`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Não curtido | `aria-pressed="false"` (sem `.is-liked`) | Líquido recolhido abaixo do clip (`EMPTY_Y = 50`), contorno visível. |
| Curtido | `.is-liked` + `aria-pressed="true"` | Líquido sobe até `FULL_Y = -8` com onda ativa e contador incrementado. |
| Explosão / Squash / Tick | `.is-squashing`, `.is-pop`, `.is-tick` | Disparam `lh-squash`, gotas `lh-drop-a/b/c` e salto do número `lh-tick`. |

- **Eventos:** `click`, `animationend` — registrados no escopo de `[data-pattern="liquid-heart"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** O clip é o próprio coração. O grupo do líquido sobe de translateY 50 até -8. A crista é um seno refeito no rAF, e o rAF para fora da tela. As gotas são a classe .is-pop, só ao guardar.
- **Transições:** `animation: lh-squash 520ms linear;`; `animation: lh-drop-a 680ms ease-out;`; `animation: lh-drop-b 700ms ease-out;`; `animation: lh-drop-c 660ms ease-out;`; `animation: lh-tick 320ms ease;`; `animation: none;`; Keyframes: `@keyframes lh-squash`, `@keyframes lh-drop-a`, `@keyframes lh-drop-b`, `@keyframes lh-drop-c`, `@keyframes lh-tick`
- **Lógica / Pseudocódigo real:**

```text
EMPTY_Y = 50; FULL_Y = -8
onClick():
  liked = !liked
  btn.classList.toggle("is-liked", liked)
  btn.setAttribute("aria-pressed", String(liked))
  updateCount(liked ? +1 : -1)
  if !reduce.matches:
    triggerClass(".is-squashing"); triggerClass(".is-tick")
    if liked: triggerClass(".is-pop")
    wake()
  else:
    paintImmediate(liked ? FULL_Y : EMPTY_Y)
```

- **Regras:**
  - Estado semântico sempre sincronizado em `aria-pressed` e `aria-label`.
  - Loop de onda só roda quando visível na tela (via `IntersectionObserver`) e necessário.
  - Com `prefers-reduced-motion: reduce`, o coração preenche/esvazia instantaneamente sem onda, squash ou gotas.
- **Exceções:**
  - Cliques rápidos consecutivos: `popToken` evita que um timeout antigo remova `.is-pop` de um clique mais novo.
  - Fora da viewport: `shouldRun()` retorna falso e para o `rAF`.

---

## 4. Contrato Visual

- **Dimensões:** `width: 104px`, `height: 104px`, `width: 100%`, `height: 100%`, `width: 2.4`, `width: 7px`, `height: 10px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 8px`, `padding: 8px`, `inset: 0`, `margin: 0`
- **Posicionamento:** `display: flex`, `align-items: center`, `position: relative`, `position: absolute`, `display: inline-block`
- **Tipografia:** `font-variant-numeric: tabular-nums`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--lh-ink`, `--lh-fill`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`, `border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%`
- **Sombras:** Sem elevação pesada em repouso; foco e elevação usam sombras sutis.
- **Animações:** `animation: lh-squash 520ms linear;`; `animation: lh-drop-a 680ms ease-out;`; `animation: lh-drop-b 700ms ease-out;`; `animation: lh-drop-c 660ms ease-out;`; `animation: lh-tick 320ms ease;`; `animation: none;`; Keyframes: `@keyframes lh-squash`, `@keyframes lh-drop-a`, `@keyframes lh-drop-b`, `@keyframes lh-drop-c`, `@keyframes lh-tick`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<span>`, `<i>`, `<svg>`, `<defs>`, `<clippath>`, `<path>`, `<g>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-pressed`, `aria-label`, `aria-hidden`.
- **Teclado:** Teclas tratadas explicitamente no JS: `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-pressed`, `aria-label`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="liquid-heart"] .lh.is-squashing, [data-pattern="liquid-heart"] .lh.is-pop .lh__drops i, [data-pattern="liquid-heart"] .lh__count span.is-tick { animation: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/10-liquid-heart.css`
  - `scripts/10-liquid-heart.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--lh-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="liquid-heart"]` |
| `--lh-fill` | `var(--terracotta, #c24b32)` | `/ [data-pattern="liquid-heart"]` |

- **Instalação:**
  1. Copie `styles/10-liquid-heart.css` e `scripts/10-liquid-heart.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/10-liquid-heart.css">` e `<script src="scripts/10-liquid-heart.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="liquid-heart">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="liquid-heart"]` (e em `html.is-dark [data-pattern="liquid-heart"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="liquid-heart"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-lh-fill`, `data-lh`, `data-lh-wave`, `data-lh-count`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Manter a senoide rodando em `rAF` mesmo quando o coração está fora da tela ou em reduced-motion.
  - Usar `aria-checked` em vez de `aria-pressed` em botão de curtir (sem `role="switch"`).
- **Implementações incorretas:**
  - Recriar o SVG inteiro com `innerHTML` a cada frame em vez de atualizar `d` no `<path data-lh-wave>` e `transform` no `<g data-lh-fill>`.
- **Comportamentos a preservar:**
  - Pausa automática fora da viewport via `IntersectionObserver`.
  - Combinação de 5 keyframes (`lh-squash`, `lh-drop-a/b/c`, `lh-tick`) + onda contínua dentro de `<clipPath>`.
- **Limitações:**
  - O `<clipPath>` usa `id` único no documento — se instanciar múltiplos corações na mesma página, cada `<clipPath>` precisa de `id` distinto.
  - Escopo inicializa o primeiro `[data-pattern="liquid-heart"]`.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/10-liquid-heart.css` + `scripts/10-liquid-heart.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="liquid-heart"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-lh-fill`, `data-lh`, `data-lh-wave`, `data-lh-count`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-tick`, `.is-liked`, `.is-squashing`, `.is-pop`. Atributos ARIA dinâmicos: `aria-pressed`, `aria-label`. Transições completas conforme a tabela da Seção 3: **Não curtido** (`aria-pressed="false"` (sem `.is-liked`)); **Curtido** (`.is-liked` + `aria-pressed="true"`); **Explosão / Squash / Tick** (`.is-squashing`, `.is-pop`, `.is-tick`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `animationend`. Teclas tratadas explicitamente no JS: `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Observação (`IntersectionObserver`): pausa o loop de onda quando o coração sai da tela para economizar bateria. Clique (`click`): alterna `aria-pressed` e `.is-liked`, atualiza contador (`+1`/`-1`) disparando `.is-tick`, e se `!reduce.matches` aplica `.is-squashing` (`lh-squash`) e (ao curtir) `.is-pop` (gotas) + acorda `tick()`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `animation: lh-squash 520ms linear;`; `animation: lh-drop-a 680ms ease-out;`; `animation: lh-drop-b 700ms ease-out;`; `animation: lh-drop-c 660ms ease-out;`; `animation: lh-tick 320ms ease;`; `animation: none;`; Keyframes: `@keyframes lh-squash`, `@keyframes lh-drop-a`, `@keyframes lh-drop-b`, `@keyframes lh-drop-c`, `@keyframes lh-tick`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Pausa automática fora da viewport via `IntersectionObserver`..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="liquid-heart"] .lh.is-squashing, [data-pattern="liquid-heart"] .lh.is-pop .lh__drops i, [data-pattern="liquid-heart"] .lh__count span.is-tick { animation: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--lh-ink` (`var(--ink, #1c1714)`), `--lh-fill` (`var(--terracotta, #c24b32)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`, `<i>`, `<svg>`, `<defs>`, `<clippath>`, `<path>`, `<g>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-pressed`, `aria-label`, `aria-hidden`. Teclas tratadas explicitamente no JS: `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Cliques rápidos consecutivos: `popToken` evita que um timeout antigo remova `.is-pop` de um clique mais novo. Fora da viewport: `shouldRun()` retorna falso e para o `rAF`. Estado semântico sempre sincronizado em `aria-pressed` e `aria-label`.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/10-liquid-heart.css`, `scripts/10-liquid-heart.js` e o miolo HTML dentro de `<div data-pattern="liquid-heart">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="liquid-heart"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Não curtido, Curtido, Explosão / Squash / Tick) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
