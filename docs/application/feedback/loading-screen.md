# 15 · Loading screen

> Contrato canônico de reprodução do Ateliê (`docs/application/feedback/loading-screen.md`).
> Fonte de verdade: `styles/15-loading-screen.css`, `scripts/15-loading-screen.js` e `<section id="loading-screen">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Loading screen (`#15`)
- **ID / Escopo:** `loading-screen` (`[data-pattern="loading-screen"]`)
- **Categoria:** `feedback` (Feedback)
- **Segmento:** `application`
- **Descrição:** O véu nasce em gradiente, do centro até as bordas. A barra corre. O véu recolhe do mesmo jeito.
- **Objetivo:** Envolver uma transição de tela pesada com um véu radial que nasce do centro, corre uma barra de progresso contínua e recolhe de volta ao centro.
- **Casos de utilização:**
  - Inicialização de aplicação, troca de workspace ou carregamento de cena pesada.
  - Momentos em que o usuário precisa de sinalização clara de que o palco inteiro está preparando conteúdo.
  - **Quando não usar:** Carregamento parcial de um card (use `skeleton-handoff` #05) ou ação de um botão (use `button-to-progress` #06).
- **Relacionados:**
- `#skeleton-handoff` — **Skeleton handoff** (`docs/application/feedback/skeleton-handoff.md`)
- `#button-to-progress` — **Button to progress** (`docs/application/controles/button-to-progress.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.ld[data-ld]`: palco de carregamento com véu controlado pela variável `--ld-r` (`0%` → `260%` → `0%`).
  - `div.ld__bar[data-ld-bar]`: barra de progresso horizontal animada durante `.is-running`.
  - `button[data-ld-replay]`: botão para disparar a sequência novamente.
  - `p.cue[data-ld-status]`: informa a fase atual.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="loading-screen"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-ld`, `data-ld-replay`, `data-ld-bar`, `data-ld-status`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (Sem ARIA adicional além da semântica HTML nativa) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="loading-screen"]` e os seletores `data-*` consultados em `scripts/15-loading-screen.js` (`data-pattern`, `data-ld`, `data-ld-bar`, `data-ld-status`, `data-ld-replay`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="loading-screen"] -->
<div data-pattern="loading-screen">
<p class="stage__tag">Ao vivo</p>
              <div class="ld" data-ld>
                <div class="ld__ready">
                  <p class="ld__kicker">Pronto</p>
                  <p>Os gestos já estão na mesa.</p>
                  <button type="button" class="ld__replay" data-ld-replay>Ver de novo</button>
                </div>
                <div class="ld__screen">
                  <p class="ld__mark">Atelier</p>
                  <div class="ld__track"><span class="ld__bar" data-ld-bar></span></div>
                  <p class="ld__status" data-ld-status>Separando os gestos</p>
                </div>
              </div>
              <p class="cue">No produto, este véu cobre a viewport. Aqui ele fica no palco.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Entrada na tela (`IntersectionObserver`): dispara `play()` automaticamente na primeira visualização.
  - Fase 1 — Cobrir (`.is-cover`, `COVER_MS = 480ms`): `--ld-r` expande de `0%` para `260%` cobrindo o palco.
  - Fase 2 — Progresso (`.is-running`, `BAR_MS = 1200ms`): `[data-ld-bar]` percorre de 0% a 100%.
  - Fase 3 — Recolher (`.is-closing`, `CLOSE_MS = 540ms`): `--ld-r` recolhe para `0%` e conclui com `.is-done` (aguardando `transitionend` com fallback de timeout).
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Cobrindo | `.is-cover` em `[data-ld]` | Véu radial abre `--ld-r: 260%` em 480ms. |
| Carregando | `.is-running` em `[data-ld]` | Barra `[data-ld-bar]` preenche em 1200ms. |
| Recolhendo | `.is-closing` em `[data-ld]` | Véu recolhe `--ld-r: 0%` em 540ms. |
| Concluído | `.is-done` em `[data-ld]` | Palco liberado e pronto para replay. |

- **Eventos:** `transitionend`, `click` — registrados no escopo de `[data-pattern="loading-screen"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** Uma máscara radial cresce do centro (--ld-r) e a barra é scaleX em 1,2 s. No fim a máscara recolhe e .is-done tira a tela do caminho. O palco entra na tela e a primeira corrida dispara. Cobrir o catálogo inteiro deixaria a referência inutilizável. No produto, o mesmo bloco usa position: fixed e cobre o viewport.
- **Transições:** `transition: --ld-r 480ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: --ld-r 540ms cubic-bezier(0.4, 0, 0.2, 1);`; `transition: transform 1200ms cubic-bezier(0.4, 0, 0.2, 1);`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
COVER_MS = 480; BAR_MS = 1200; CLOSE_MS = 540
play():
  token = ++phase
  reset classes; add .is-cover
  wait(COVER_MS) -> add .is-running (enche barra em BAR_MS)
  wait(BAR_MS)   -> beginClose(token) (add .is-closing)
  wait(transitionend || CLOSE_MS) -> settle(token) (add .is-done)
```

- **Regras:**
  - Um contador `phase` (token) cancela fases antigas se `[data-ld-replay]` for clicado no meio da execução.
  - Todos os `transitionend` possuem fallback de `setTimeout` para nunca travar o palco.
  - Com `prefers-reduced-motion: reduce`, reduz ou elimina a expansão radial mantendo a sinalização de estado.
- **Exceções:**
  - Clique em Replay durante a execução: incrementa `phase`, limpa `timer` e reinicia limpo.
  - Reduced motion: CSS zera transições do véu e da barra.

---

## 4. Contrato Visual

- **Dimensões:** `height: 1.05`, `height: 1`, `width: 128px`, `height: 2px`, `width: 100%`, `height: 100%`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 8px`, `margin: 0`, `inset: 0`, `gap: 18px`
- **Posicionamento:** `display: flex`, `align-items: center`, `position: absolute`, `justify-content: center`, `position: center`, `display: block`, `transform-origin: left center`
- **Tipografia:** `font-size: 0.72rem`, `letter-spacing: 0.16em`, `font-family: var(--serif, Georgia, serif)`, `font-size: 1.8rem`, `letter-spacing: -0.03em`, `line-height: 1.05`, `font-weight: 520`, `font-size: 3rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--ld-ink`, `--ld-paper`, `--ld-bar`, `--ld-r`, `--ld-r`, `--ld-r`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`, `border-radius: inherit`, `border-radius: 999px`
- **Sombras:** Sem elevação pesada em repouso; foco e elevação usam sombras sutis.
- **Animações:** `transition: --ld-r 480ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: --ld-r 540ms cubic-bezier(0.4, 0, 0.2, 1);`; `transition: transform 1200ms cubic-bezier(0.4, 0, 0.2, 1);`; `transition: none;`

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
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: Sem ARIA adicional além da semântica HTML nativa.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="loading-screen"] .ld.is-cover, [data-pattern="loading-screen"] .ld.is-cover.is-closing, [data-pattern="loading-screen"] .ld.is-running .ld__bar { transition: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/15-loading-screen.css`
  - `scripts/15-loading-screen.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--ld-ink` | `var(--ink, #1c1714)` | `[data-pattern="loading-screen"]` |
| `--ld-paper` | `var(--white, #fffcf7)` | `[data-pattern="loading-screen"]` |
| `--ld-bar` | `var(--terracotta, #c24b32)` | `[data-pattern="loading-screen"]` |
| `--ld-r` | `0%` | `[data-pattern="loading-screen"] .ld` |
| `--ld-r` | `260%` | `[data-pattern="loading-screen"] .ld.is-cover` |
| `--ld-r` | `0%` | `[data-pattern="loading-screen"] .ld.is-cover.is-closing` |

- **Instalação:**
  1. Copie `styles/15-loading-screen.css` e `scripts/15-loading-screen.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/15-loading-screen.css">` e `<script src="scripts/15-loading-screen.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="loading-screen">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="loading-screen"]` (e em `html.is-dark [data-pattern="loading-screen"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="loading-screen"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-ld`, `data-ld-bar`, `data-ld-status`, `data-ld-replay`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Não usar token de geração ao reiniciar — um timeout da execução anterior encerra a nova no meio.
  - Usar `clip-path: circle(100%)` em vez de `260%` (em retângulos largos, 100% não alcança os cantos).
- **Implementações incorretas:**
  - Bloquear a página inteira por tempo fixo sem fallback de saída.
- **Comportamentos a preservar:**
  - Raio `--ld-r: 260%` garantindo cobertura total dos cantos do contêiner.
  - Coreografia de 3 tempos (480ms → 1200ms → 540ms) com token anti-corrida.
- **Limitações:**
  - Demonstração contida no palco `[data-ld]`; em tela cheia, aplicar `position: fixed; inset: 0`.
  - Tempos simulados por constantes `COVER_MS`/`BAR_MS`/`CLOSE_MS`.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/15-loading-screen.css` + `scripts/15-loading-screen.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="loading-screen"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-ld`, `data-ld-bar`, `data-ld-status`, `data-ld-replay`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-cover`, `.is-closing`, `.is-running`, `.is-done`. Atributos ARIA dinâmicos: sem ARIA mutado por JS. Transições completas conforme a tabela da Seção 3: **Cobrindo** (`.is-cover` em `[data-ld]`); **Carregando** (`.is-running` em `[data-ld]`); **Recolhendo** (`.is-closing` em `[data-ld]`); **Concluído** (`.is-done` em `[data-ld]`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `transitionend`, `click`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Entrada na tela (`IntersectionObserver`): dispara `play()` automaticamente na primeira visualização. Fase 1 — Cobrir (`.is-cover`, `COVER_MS = 480ms`): `--ld-r` expande de `0%` para `260%` cobrindo o palco.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: --ld-r 480ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: --ld-r 540ms cubic-bezier(0.4, 0, 0.2, 1);`; `transition: transform 1200ms cubic-bezier(0.4, 0, 0.2, 1);`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Raio `--ld-r: 260%` garantindo cobertura total dos cantos do contêiner..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="loading-screen"] .ld.is-cover, [data-pattern="loading-screen"] .ld.is-cover.is-closing, [data-pattern="loading-screen"] .ld.is-running .ld__bar { transition: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--ld-ink` (`var(--ink, #1c1714)`), `--ld-paper` (`var(--white, #fffcf7)`), `--ld-bar` (`var(--terracotta, #c24b32)`), `--ld-r` (`0%`), `--ld-r` (`260%`), `--ld-r` (`0%`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: Sem ARIA adicional além da semântica HTML nativa. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Clique em Replay durante a execução: incrementa `phase`, limpa `timer` e reinicia limpo. Reduced motion: CSS zera transições do véu e da barra. Um contador `phase` (token) cancela fases antigas se `[data-ld-replay]` for clicado no meio da execução.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/15-loading-screen.css`, `scripts/15-loading-screen.js` e o miolo HTML dentro de `<div data-pattern="loading-screen">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="loading-screen"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Cobrindo, Carregando, Recolhendo, Concluído) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
