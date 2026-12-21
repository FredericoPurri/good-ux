# 19 · Dark mode wipe

> Contrato canônico de reprodução do Ateliê (`docs/application/controles/dark-wipe.md`).
> Fonte de verdade: `styles/19-dark-wipe.css`, `scripts/19-dark-wipe.js` e `<section id="dark-wipe">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Dark mode wipe (`#19`)
- **ID / Escopo:** `dark-wipe` (`[data-pattern="dark-wipe"]`)
- **Categoria:** `controles` (Controles)
- **Segmento:** `application`
- **Descrição:** O perfil troca a casa. O escuro nasce no centro da tela e abre até as bordas. Aqui a página inteira vira de verdade.
- **Objetivo:** Alternar o tema claro/escuro da página inteira usando View Transitions API com uma cortina circular (`clip-path: circle`) que nasce exatamente do centro do botão clicado.
- **Casos de utilização:**
  - Controles de tema claro/escuro em aplicações e documentação.
  - Qualquer troca de tema global que mereça continuidade visual a partir do ponto de clique.
  - **Quando não usar:** Alternâncias locais de um único card (use `toggle-squash` #01).
- **Relacionados:**
- `#toggle-squash` — **Toggle squash** (`docs/application/controles/toggle-squash.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `button[data-dk-toggle][aria-pressed]`: botão alternador do tema.
  - `p.cue[data-dk-cue]`: indica o tema atual.
  - Alvo global: classe `html.is-dark` no `document.documentElement` e pseudo-elementos `::view-transition-new(root)` / `::view-transition-old(root)`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="dark-wipe"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-dk-toggle`, `data-dk-cue`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-pressed`, `aria-hidden`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="dark-wipe"]` e os seletores `data-*` consultados em `scripts/19-dark-wipe.js` (`data-pattern`, `data-dk-toggle`, `data-dk-cue`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="dark-wipe"] -->
<div data-pattern="dark-wipe">
<p class="stage__tag">Ao vivo</p>
              <button type="button" class="dk__profile" data-dk-toggle aria-pressed="false">
                <span class="dk__avatar" aria-hidden="true">A</span>
                <span class="dk__who">
                  <strong>Ana Martins</strong>
                  <span>Aparência</span>
                </span>
              </button>
              <p class="cue" data-dk-cue>A casa está clara.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Sincronização (`MutationObserver` no `<html>`): observa mudanças em `class` de `document.documentElement` (ex.: se o botão da capa do Ateliê trocar o tema) e mantém `aria-pressed` + `[data-dk-cue]` sempre sincronizados.
  - Clique (`click` em `[data-dk-toggle]`): calcula o centro do botão `(x, y)` e o raio até o canto mais distante da viewport (`Math.hypot(maxX, maxY)`), define `--dk-x`, `--dk-y`, `--dk-r` em `<html>`.
  - Transição: se `document.startViewTransition` existir e `!reduce.matches`, executa `document.startViewTransition(() => apply())` acionando `@keyframes dk-wipe` em `::view-transition-new(root)`; caso contrário, chama `apply()` instantaneamente.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Tema Claro | `<html>` sem `.is-dark` + `aria-pressed="false"` | Paleta clara ativa. |
| Tema Escuro | `html.is-dark` + `aria-pressed="true"` | Paleta escura global ativa + overrides de gestos com fundo claro. |

- **Eventos:** `click` — registrados no escopo de `[data-pattern="dark-wipe"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** O clique liga html.is-dark. document.startViewTransition revela o novo tema num círculo de borda macia, devagar, a partir do centro da tela (--dk-x, --dk-y). O segundo clique volta ao claro pelo mesmo caminho. Este botão não escreve sozinho. A capa lembra a escolha, então recarregar fica como a casa estava. Os tokens do livro moram no 00. O wipe e as sobras de fundo claro moram neste arquivo.
- **Transições:** `animation: none;`; `animation: dk-wipe 1400ms cubic-bezier(0.45, 0.05, 0.28, 1) both;`; Keyframes: `@keyframes dk-wipe`
- **Lógica / Pseudocódigo real:**

```text
onClick(btn):
  x = rect.left + rect.width / 2 ; y = rect.top + rect.height / 2
  r = hypot(max(x, vw - x), max(y, vh - y))
  html.style.setProperty("--dk-x", x+"px") // idem --dk-y, --dk-r
  if document.startViewTransition && !reduce.matches:
    document.startViewTransition(() => html.classList.toggle("is-dark"))
  else:
    html.classList.toggle("is-dark")
```

- **Regras:**
  - O script não escreve em `localStorage` diretamente (deixa persistência para a casca/aplicação).
  - `MutationObserver` garante sincronia mesmo quando outro botão altera `html.is-dark`.
  - Fallback instantâneo garantido quando `startViewTransition` não existe ou `prefers-reduced-motion: reduce` está ativo.
- **Exceções:**
  - Navegadores sem `document.startViewTransition`: cai no `apply()` direto sem erro.
  - Reduced motion: pula `startViewTransition` e troca `html.is-dark` na hora.

---

## 4. Contrato Visual

- **Dimensões:** `width: 44px`, `height: 44px`, `height: 1.1`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 14px`, `padding: 10px 18px 10px 10px`, `gap: 2px`
- **Posicionamento:** `display: flex`, `align-items: center`, `display: grid`, `place-items: center`, `align-items: flex-start`
- **Tipografia:** `font-family: var(--serif, Georgia, serif)`, `font-size: 1.35rem`, `line-height: 1.1`, `font-weight: 560`, `font-size: 1rem`, `font-size: 0.78rem`, `letter-spacing: 0.08em`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--dk-ink`, `--dk-soft`, `--dk-paper`, `--dk-accent`, `--sq-off`, `--glide-track`, `--sk-bone`, `--sk-shine`, `--sx-mark`, `--dr-fill`.
  - Tema escuro: `html.is-dark moram no 00-base, porque este demo pinta o livro inteiro. As sobras de fundo claro dos outros gestos ficam aqui, só para o teste não deixar um chip de papel no escuro.`; `html.is-dark [data-pattern="toggle-squash"] { --sq-off: #3a332e; }`; `html.is-dark [data-pattern="tap-pill-glide"] { --glide-track: #3a332e; }`; `html.is-dark [data-pattern="skeleton-handoff"] { --sk-bone: #3a332e; --sk-shine: #4a433c; }`; `html.is-dark [data-pattern="search-expand"] { --sx-mark: #5a332c; }`; `html.is-dark [data-pattern="date-range"] { --dr-fill: #5a332c; }`; `html.is-dark [data-pattern="charts"] .ch__switch, html.is-dark [data-pattern="select-modes"] .sm__chips, html.is-dark [data-pattern="select-modes"] .sm__chip { background: #3a332e;`; `html.is-dark [data-pattern="select-modes"] .sm__switch { background: #2c2723; }`; `html.is-dark [data-pattern="origin-aware-menu"] .oa__item:hover, html.is-dark [data-pattern="origin-aware-menu"] .oa__item:focus-visible, html.is-dark [data-pattern="search-expand"`; `html.is-dark [data-pattern="date-range"] .dr__day.is-out { color: #6f675f; }`
- **Bordas:** `border: 0`, `border-radius: 999px`, `border-radius: 50%`
- **Sombras:** `filter: drop-shadow(0 0 22px rgba(194, 75, 50, 0.55))`, `box-shadow: 0 0 0 1px rgba(28, 23, 20, 0.08), 0 16px 36px rgba(28, 23, 20, 0.08)`, `filter: none`
- **Animações:** `animation: none;`; `animation: dk-wipe 1400ms cubic-bezier(0.45, 0.05, 0.28, 1) both;`; Keyframes: `@keyframes dk-wipe`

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
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-pressed`, `aria-hidden`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-pressed`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { ::view-transition-old(root), ::view-transition-new(root) { animation: none; filter: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/19-dark-wipe.css`
  - `scripts/19-dark-wipe.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--dk-ink` | `var(--ink, #1c1714)` | `[data-pattern="dark-wipe"]` |
| `--dk-soft` | `var(--ink-soft, #5e564e)` | `[data-pattern="dark-wipe"]` |
| `--dk-paper` | `var(--white, #fffcf7)` | `[data-pattern="dark-wipe"]` |
| `--dk-accent` | `var(--terracotta, #c24b32)` | `[data-pattern="dark-wipe"]` |
| `--sq-off` | `#3a332e` | `html.is-dark [data-pattern="toggle-squash"]` |
| `--glide-track` | `#3a332e` | `html.is-dark [data-pattern="tap-pill-glide"]` |
| `--sk-bone` | `#3a332e` | `html.is-dark [data-pattern="skeleton-handoff"]` |
| `--sk-shine` | `#4a433c` | `html.is-dark [data-pattern="skeleton-handoff"]` |
| `--sx-mark` | `#5a332c` | `html.is-dark [data-pattern="search-expand"]` |
| `--dr-fill` | `#5a332c` | `html.is-dark [data-pattern="date-range"]` |

- **Instalação:**
  1. Copie `styles/19-dark-wipe.css` e `scripts/19-dark-wipe.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/19-dark-wipe.css">` e `<script src="scripts/19-dark-wipe.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="dark-wipe">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="dark-wipe"]` (e em `html.is-dark [data-pattern="dark-wipe"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="dark-wipe"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-dk-toggle`, `data-dk-cue`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Esquecer `::view-transition-old(root) { animation: none; mix-blend-mode: normal; z-index: 1; }` — causa flash/crossfade indesejado.
  - Usar raio fixo de `100vw` em vez de `Math.hypot(max(x, vw-x), max(y, vh-y))`, deixando cantos sem cobrir.
- **Implementações incorretas:**
  - Animar `background-color` em todos os elementos da página (`* { transition: ... }`), causando jank severo.
- **Comportamentos a preservar:**
  - Cálculo geométrico do raio máximo via `Math.hypot` a partir do centro do botão.
  - Sincronização reativa via `MutationObserver` em `document.documentElement`.
- **Limitações:**
  - O efeito circular depende de `document.startViewTransition` (fallback instantâneo em navegadores sem suporte).
  - O arquivo `19-dark-wipe.css` inclui pequenos overrides `html.is-dark` de sobras claras de outros gestos do Ateliê (`--sq-off`, `--glide-track`, `--sk-bone`, etc.) — ao extrair, manter apenas os blocos do `dark-wipe`.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/19-dark-wipe.css` + `scripts/19-dark-wipe.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="dark-wipe"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-dk-toggle`, `data-dk-cue`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-dark`. Atributos ARIA dinâmicos: `aria-pressed`. Transições completas conforme a tabela da Seção 3: **Tema Claro** (`<html>` sem `.is-dark` + `aria-pressed="false"`); **Tema Escuro** (`html.is-dark` + `aria-pressed="true"`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Sincronização (`MutationObserver` no `<html>`): observa mudanças em `class` de `document.documentElement` (ex.: se o botão da capa do Ateliê trocar o tema) e mantém `aria-pressed` + `[data-dk-cue]` sempre sincronizados. Clique (`click` em `[data-dk-toggle]`): calcula o centro do botão `(x, y)` e o raio até o canto mais distante da viewport (`Math.hypot(maxX, maxY)`), define `--dk-x`, `--dk-y`, `--dk-r` em `<html>`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `animation: none;`; `animation: dk-wipe 1400ms cubic-bezier(0.45, 0.05, 0.28, 1) both;`; Keyframes: `@keyframes dk-wipe`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Cálculo geométrico do raio máximo via `Math.hypot` a partir do centro do botão..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { ::view-transition-old(root), ::view-transition-new(root) { animation: none; filter: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--dk-ink` (`var(--ink, #1c1714)`), `--dk-soft` (`var(--ink-soft, #5e564e)`), `--dk-paper` (`var(--white, #fffcf7)`), `--dk-accent` (`var(--terracotta, #c24b32)`), `--sq-off` (`#3a332e`), `--glide-track` (`#3a332e`), `--sk-bone` (`#3a332e`), `--sk-shine` (`#4a433c`), `--sx-mark` (`#5a332c`), `--dr-fill` (`#5a332c`). Adaptação ao escuro: `html.is-dark moram no 00-base, porque este demo pinta o livro inteiro. As sobras de fundo claro dos outros gestos ficam aqui, só para o teste não deixar um chip de papel no escuro.`; `html.is-dark [data-pattern="toggle-squash"] { --sq-off: #3a332e; }`; `html.is-dark [data-pattern="tap-pill-glide"] { --glide-track: #3a332e; }`; `html.is-dark [data-pattern="skeleton-handoff"] { --sk-bone: #3a332e; --sk-shine: #4a433c; }`; `html.is-dark [data-pattern="search-expand"] { --sx-mark: #5a332c; }`; `html.is-dark [data-pattern="date-range"] { --dr-fill: #5a332c; }`; `html.is-dark [data-pattern="charts"] .ch__switch, html.is-dark [data-pattern="select-modes"] .sm__chips, html.is-dark [data-pattern="select-modes"] .sm__chip { background: #3a332e;`; `html.is-dark [data-pattern="select-modes"] .sm__switch { background: #2c2723; }`; `html.is-dark [data-pattern="origin-aware-menu"] .oa__item:hover, html.is-dark [data-pattern="origin-aware-menu"] .oa__item:focus-visible, html.is-dark [data-pattern="search-expand"`; `html.is-dark [data-pattern="date-range"] .dr__day.is-out { color: #6f675f; }`

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`, `<strong>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-pressed`, `aria-hidden`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Navegadores sem `document.startViewTransition`: cai no `apply()` direto sem erro. Reduced motion: pula `startViewTransition` e troca `html.is-dark` na hora. O script não escreve em `localStorage` diretamente (deixa persistência para a casca/aplicação).

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/19-dark-wipe.css`, `scripts/19-dark-wipe.js` e o miolo HTML dentro de `<div data-pattern="dark-wipe">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="dark-wipe"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Tema Claro, Tema Escuro) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
