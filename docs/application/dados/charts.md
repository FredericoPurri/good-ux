# 11 · Charts

> Contrato canônico de reprodução do Ateliê (`docs/application/dados/charts.md`).
> Fonte de verdade: `styles/11-charts.css`, `scripts/11-charts.js` e `<section id="charts">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Charts (`#11`)
- **ID / Escopo:** `charts` (`[data-pattern="charts"]`)
- **Categoria:** `dados` (Dados)
- **Segmento:** `application`
- **Descrição:** Uma série, dois jeitos de ler. Linha para a tendência, barras para o tamanho de cada dia. O eixo não se mexe.
- **Objetivo:** Apresentar a mesma série numérica como linha ou barras em SVG puro, desenhada com traço progressivo e inspeção interativa por ponteiro ou teclado.
- **Casos de utilização:**
  - Gráficos leves de tendência semanal/mensal sem depender de bibliotecas externas.
  - Comparação entre visão de tendência (linha) e magnitude discreta (barras) sobre os mesmos dados.
  - **Quando não usar:** Grandes volumes de pontos, zoom/pan ou múltiplas séries complexas (use biblioteca de charts dedicada).
- **Relacionados:**
- `#number-odometer` — **Number odometer** (`docs/application/dados/number-odometer.md`)
- `#tap-pill-glide` — **Tap pill glide** (`docs/application/controles/tap-pill-glide.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.ch[data-ch]`: contêiner principal que recebe `.is-line` ou `.is-bar` e `.is-drawn`.
  - Alternador `[role="tablist"]` com botões `[role="tab"][data-ch-kind]` (`line` / `bar`).
  - `svg[data-ch-svg]` (`viewBox="0 0 320 168"`, `CEILING = 36`): gerado programaticamente via `document.createElementNS`.
  - `div.ch__tip[data-ch-tip]`: tooltip flutuante posicionada sobre o ponto destacado (`.is-hot`).
  - `p.cue[data-ch-cue]`: anúncio textual do ponto focado.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="charts"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-ch`, `data-ch-kind`, `data-ch-svg`, `data-ch-tip`, `data-ch-cue`, `data-pattern`, `data-index`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-label`, `aria-selected`) e papéis (`role="tablist"`, `role="tab"`) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="charts"]` e os seletores `data-*` consultados em `scripts/11-charts.js` (`data-pattern`, `data-ch`, `data-ch-svg`, `data-ch-tip`, `data-ch-cue`, `data-ch-kind`, `data-index`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="charts"] -->
<div data-pattern="charts">
<p class="stage__tag">Ao vivo</p>
              <div class="ch is-line" data-ch>
                <header class="ch__top">
                  <h3 class="ch__title">Visitas <span>nesta semana</span></h3>
                  <div class="ch__switch" role="tablist" aria-label="Tipo do gráfico">
                    <button type="button" role="tab" data-ch-kind="line" aria-selected="true">Linha</button>
                    <button type="button" role="tab" data-ch-kind="bar" aria-selected="false" tabindex="-1">Barras</button>
                  </div>
                </header>
                <div class="ch__plot">
                  <svg class="ch__svg" data-ch-svg viewBox="0 0 320 168"></svg>
                  <p class="ch__tip" data-ch-tip hidden></p>
                </div>
              </div>
              <p class="cue" data-ch-cue>Passe o ponteiro ou use as setas no gráfico.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Geração (`draw()`): constrói grade, rótulos, polyline/path com `pathLength="1"` e barras arredondadas (`roundedBar`) no mesmo eixo X (`xOf(index)`).
  - Revelação (`IntersectionObserver`): quando o gráfico entra na tela, aplica `.is-drawn` acionando o desenho progressivo de linha/barras.
  - Troca de modo (`click` em `[data-ch-kind]`): alterna `.is-line`/`.is-bar` e `aria-selected`, redesenhando com `drawToken`.
  - Inspeção (`pointermove`, `pointerleave`, `keydown` `ArrowLeft`/`ArrowRight`/`Home`/`End`): destaca o índice ativo com `.is-hot`, posiciona `[data-ch-tip]` e atualiza `[data-ch-cue]`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Modo Linha | `.is-line` em `[data-ch]` + `aria-selected="true"` | Mostra curva SVG com `--ch-line` desenhada via `stroke-dashoffset`. |
| Modo Barras | `.is-bar` em `[data-ch]` + `aria-selected="true"` | Mostra barras arredondadas em `--ch-bar` crescendo do eixo base. |
| Desenhado | `.is-drawn` em `[data-ch]` | Completa o traço/altura dos elementos SVG. |
| Ponto inspecionado | `.is-hot` no ponto/barra + `[data-ch-tip]` visível | Destaca o valor no gráfico, exibe tooltip e anuncia em `[data-ch-cue]`. |

- **Eventos:** `pointermove`, `pointerleave`, `keydown`, `click` — registrados no escopo de `[data-pattern="charts"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** O SVG nasce do script. A linha e as barras só desenham quando o cartão entra na tela, não quando a página carrega. Trocar o tipo, depois disso, desenha de novo. A linha usa pathLength="1" e stroke-dashoffset de 1 a 0. As barras crescem de baixo com scale. O interruptor é um fundo selecionado. A pílula que desliza mora no gesto 04.
- **Transições:** `transition: scale 520ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: stroke-dashoffset 800ms ease;`; `transition: opacity 200ms ease;`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
CEILING = 36; VB_W = 320; VB_H = 168
draw():
  cria grid + path(pathLength=1) + barras(roundedBar) via createElementNS
reveal():
  root.classList.add("is-drawn")
setKind(kind):
  toggle .is-line / .is-bar, atualiza aria-selected, dispara reveal()
highlight(index):
  marca .is-hot, posiciona tip(placeTip(index)), anuncia say(index)
```

- **Regras:**
  - Linha e barras compartilham exatamente a mesma função de coordenada `xOf(index)`.
  - Todos os nós SVG são criados com `document.createElementNS('http://www.w3.org/2000/svg', ...)` (sem `innerHTML`).
  - A inspeção funciona igualmente por mouse (`pointermove`) e por teclado (`ArrowLeft`/`ArrowRight`/`Home`/`End`).
- **Exceções:**
  - Reduced motion: aplica `.is-drawn` imediatamente sem animação de traço.
  - Saída do ponteiro (`pointerleave`): limpa `.is-hot` e esconde `[data-ch-tip]`.

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 400px)`, `width: 100%`, `height: auto`, `width: 2.4`, `width: 2`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `padding: 16px 16px 12px`, `gap: 12px`, `padding: 0 4px 8px`, `margin: 0`, `padding: 3px`, `padding: 6px 12px`, `padding: 4px 8px`
- **Posicionamento:** `display: flex`, `align-items: center`, `justify-content: space-between`, `display: block`, `display: inline-flex`, `position: relative`, `transform-origin: center bottom`, `position: absolute`
- **Tipografia:** `font-family: var(--serif, Georgia, serif)`, `font-size: 1.35rem`, `letter-spacing: -0.03em`, `font-family: var(--sans, "Segoe UI", sans-serif)`, `font-size: 0.78rem`, `letter-spacing: 0.08em`, `font-size: 11px`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--ch-ink`, `--ch-soft`, `--ch-muted`, `--ch-line`, `--ch-bar`, `--ch-paper`, `--ch-grid`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border-radius: 22px`, `border-radius: 999px`, `border: 0`
- **Sombras:** `box-shadow: 0 18px 44px rgba(28, 23, 20, 0.08)`, `box-shadow: 0 4px 10px rgba(28, 23, 20, 0.06)`
- **Animações:** `transition: scale 520ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: stroke-dashoffset 800ms ease;`; `transition: opacity 200ms ease;`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<header>`, `<h3>`, `<span>`, `<button>`, `<svg>`.
- **ARIA:** Papéis: `role="tablist"`, `role="tab"`. Atributos: `aria-label`, `aria-selected`.
- **Teclado:** Teclas tratadas explicitamente no JS: `Space`, `ArrowRight`, `ArrowLeft`, `Home`, `End` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-selected`, `aria-label`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="charts"] .ch__bars path, [data-pattern="charts"] .ch__stroke, [data-pattern="charts"] .ch__line, [data-pattern="charts"] .ch__bars { transition: none; scale: 1 1; stroke-dashoffset: 0; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/11-charts.css`
  - `scripts/11-charts.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--ch-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="charts"]` |
| `--ch-soft` | `var(--ink-soft, #5e564e)` | `/ [data-pattern="charts"]` |
| `--ch-muted` | `var(--muted, #8a8178)` | `/ [data-pattern="charts"]` |
| `--ch-line` | `var(--pine, #1e4a42)` | `/ [data-pattern="charts"]` |
| `--ch-bar` | `var(--terracotta, #c24b32)` | `/ [data-pattern="charts"]` |
| `--ch-paper` | `var(--white, #fffcf7)` | `/ [data-pattern="charts"]` |
| `--ch-grid` | `rgba(28, 23, 20, 0.1)` | `/ [data-pattern="charts"]` |

- **Instalação:**
  1. Copie `styles/11-charts.css` e `scripts/11-charts.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/11-charts.css">` e `<script src="scripts/11-charts.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="charts">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="charts"]` (e em `html.is-dark [data-pattern="charts"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="charts"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-ch`, `data-ch-svg`, `data-ch-tip`, `data-ch-cue`, `data-ch-kind`, `data-index`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Definir `CEILING` igual ao valor máximo da série, colando o pico no topo do `viewBox`.
  - Criar elementos SVG com `document.createElement` em vez de `createElementNS` (não renderizam).
- **Implementações incorretas:**
  - Exibir dados apenas no hover do mouse sem navegação por teclado e sem texto em `[data-ch-cue]`.
- **Comportamentos a preservar:**
  - `pathLength="1"` normalizando o traço da linha independente do comprimento real em pixels.
  - Alinhamento exato do eixo X entre linha e barras.
- **Limitações:**
  - A série `SERIES` e o teto `CEILING = 36` são definidos no JS — para dados dinâmicos, recalcular `CEILING` com folga acima do máximo.
  - Suporta uma série por instância.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/11-charts.css` + `scripts/11-charts.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="charts"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-ch`, `data-ch-svg`, `data-ch-tip`, `data-ch-cue`, `data-ch-kind`, `data-index`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-hot`, `.is-line`, `.is-bar`, `.is-drawn`. Atributos ARIA dinâmicos: `aria-selected`, `aria-label`. Transições completas conforme a tabela da Seção 3: **Modo Linha** (`.is-line` em `[data-ch]` + `aria-selected="true"`); **Modo Barras** (`.is-bar` em `[data-ch]` + `aria-selected="true"`); **Desenhado** (`.is-drawn` em `[data-ch]`); **Ponto inspecionado** (`.is-hot` no ponto/barra + `[data-ch-tip]` visível).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `pointermove`, `pointerleave`, `keydown`, `click`. Teclas tratadas explicitamente no JS: `Space`, `ArrowRight`, `ArrowLeft`, `Home`, `End` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Geração (`draw()`): constrói grade, rótulos, polyline/path com `pathLength="1"` e barras arredondadas (`roundedBar`) no mesmo eixo X (`xOf(index)`). Revelação (`IntersectionObserver`): quando o gráfico entra na tela, aplica `.is-drawn` acionando o desenho progressivo de linha/barras.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: scale 520ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: stroke-dashoffset 800ms ease;`; `transition: opacity 200ms ease;`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — `pathLength="1"` normalizando o traço da linha independente do comprimento real em pixels..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="charts"] .ch__bars path, [data-pattern="charts"] .ch__stroke, [data-pattern="charts"] .ch__line, [data-pattern="charts"] .ch__bars { transition: none; scale: 1 1; stroke-dashoffset: 0; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--ch-ink` (`var(--ink, #1c1714)`), `--ch-soft` (`var(--ink-soft, #5e564e)`), `--ch-muted` (`var(--muted, #8a8178)`), `--ch-line` (`var(--pine, #1e4a42)`), `--ch-bar` (`var(--terracotta, #c24b32)`), `--ch-paper` (`var(--white, #fffcf7)`), `--ch-grid` (`rgba(28, 23, 20, 0.1)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<header>`, `<h3>`, `<span>`, `<button>`, `<svg>`; papéis: `role="tablist"`, `role="tab"`; ARIA: `aria-label`, `aria-selected`. Teclas tratadas explicitamente no JS: `Space`, `ArrowRight`, `ArrowLeft`, `Home`, `End` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Reduced motion: aplica `.is-drawn` imediatamente sem animação de traço. Saída do ponteiro (`pointerleave`): limpa `.is-hot` e esconde `[data-ch-tip]`. Linha e barras compartilham exatamente a mesma função de coordenada `xOf(index)`.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/11-charts.css`, `scripts/11-charts.js` e o miolo HTML dentro de `<div data-pattern="charts">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="charts"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Modo Linha, Modo Barras, Desenhado, Ponto inspecionado) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
