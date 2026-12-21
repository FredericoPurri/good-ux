# 28 · Hover reveal

> Contrato canônico de reprodução do Ateliê (`docs/application/dados/hover-reveal.md`).
> Fonte de verdade: `styles/28-hover-reveal.css`, `scripts/28-hover-reveal.js` e `<section id="hover-reveal">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Hover reveal (`#28`)
- **ID / Escopo:** `hover-reveal` (`[data-pattern="hover-reveal"]`)
- **Categoria:** `dados` (Dados)
- **Segmento:** `application`
- **Descrição:** O detalhe entra no item. A lista em volta fica no lugar.
- **Objetivo:** Manter linhas de lista limpas em repouso e revelar ações secundárias no hover/foco (desktop) ou toque/Enter (touch e teclado), mantendo-as `inert` enquanto ocultas.
- **Casos de utilização:**
  - Listas de arquivos, mensagens, contatos ou registros onde ações repetidas em todas as linhas poluiriam a leitura.
  - Tabelas ou feeds híbridos (desktop + touch) que exigem paridade de acesso.
  - **Quando não usar:** Ações primárias que precisam ser descobertas imediatamente sem exploração ou listas puramente touch com swipe (use `swipe-actions` #23).
- **Relacionados:**
- `#carousel-depth` — **Carousel depth** (`docs/application/dados/carousel-depth.md`)
- `#text-decode` — **Text decode** (`docs/application/dados/text-decode.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.hr[data-hr]` com seletor de estilo/modo `[data-hr-kind]`.
  - Linhas `[data-hr-row]` com gatilho principal `[data-hr-hit][aria-expanded][aria-controls]` e barra de ações `[data-hr-acts]` contendo botões `[data-hr-act]`.
  - `p.cue[data-hr-cue]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="hover-reveal"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-hr`, `data-hr-kind`, `data-hr-row`, `data-hr-hit`, `data-hr-acts`, `data-hr-act`, `data-hr-cue`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-expanded`, `aria-controls`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="hover-reveal"]` e os seletores `data-*` consultados em `scripts/28-hover-reveal.js` (`data-pattern`, `data-hr-cue`, `data-hr-row`, `data-hr-kind`, `data-hr-hit`, `data-hr-acts`, `data-hr-act`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="hover-reveal"] -->
<div data-pattern="hover-reveal">
<p class="stage__tag">Ao vivo</p>
              <div class="hr" data-hr>
                <div>
                  <p class="hr__kind">Na linha</p>
                  <ul class="hr__list" data-hr-kind="inline">
                    <li class="hr__row" data-hr-row>
                      <div class="hr__face">
                        <button type="button" class="hr__hit" data-hr-hit aria-expanded="false">
                          <span class="hr__title">Lente fumê</span>
                          <span class="hr__meta">4 un</span>
                        </button>
                      </div>
                    </li>
                    <li class="hr__row" data-hr-row>
                      <div class="hr__face">
                        <button type="button" class="hr__hit" data-hr-hit aria-expanded="false">
                          <span class="hr__title">Armação tartaruga</span>
                          <span class="hr__meta">pronta</span>
                        </button>
                      </div>
                    </li>
                    <li class="hr__row" data-hr-row>
                      <div class="hr__face">
                        <button type="button" class="hr__hit" data-hr-hit aria-expanded="false">
                          <span class="hr__title">Estojo rígido</span>
                          <span class="hr__meta">bancada</span>
                        </button>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <p class="hr__kind">Embaixo</p>
                  <ul class="hr__list" data-hr-kind="below">
                    <li class="hr__row" data-hr-row>
                      <div class="hr__face">
                        <button type="button" class="hr__hit" data-hr-hit aria-expanded="false" aria-controls="hr-b1">
                          <span class="hr__title">Lente fumê</span>
                        </button>
                      </div>
                      <div class="hr__more" id="hr-b1">
                        <div class="hr__clip"><p class="hr__copy">Aro acetato. O grau ainda espera.</p></div>
                      </div>
                    </li>
                    <li class="hr__row" data-hr-row>
                      <div class="hr__face">
                        <button type="button" class="hr__hit" data-hr-hit aria-expanded="false" aria-controls="hr-b2">
                          <span class="hr__title">Armação tartaruga</span>
                        </button>
                      </div>
                      <div class="hr__more" id="hr-b2">
                        <div class="hr__clip"><p class="hr__copy">Tartaruga, ponte 18.</p></div>
                      </div>
                    </li>
                    <li class="hr__row" data-hr-row>
                      <div class="hr__face">
                        <button type="button" class="hr__hit" data-hr-hit aria-expanded="false" aria-controls="hr-b3">
                          <span class="hr__title">Estojo rígido</span>
                        </button>
                      </div>
                      <div class="hr__more" id="hr-b3">
                   
<!-- ... demais itens/seções seguem a mesma estrutura de data-* ... -->
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Hover e foco (desktop): CSS revela `[data-hr-acts]` em `:hover` e `:focus-within`; JS sincroniza o atributo `inert` via `paint(row)` nos eventos `mouseover`, `mouseout`, `focusin`, `focusout`.
  - Toque e Enter: `click` em `[data-hr-hit]` prende `.is-on` na linha (fechando outras linhas presas), garantindo uso pleno em telas touch sem hover.
  - Teclado: `ArrowDown`/`ArrowUp` percorrem linhas; `Escape` fecha a linha aberta e devolve foco; clique fora (`pointerdown`) limpa `.is-on`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Repouso | `[data-hr-acts]` com `inert = true` e `aria-expanded="false"` | Ações invisíveis e fora da ordem de tabulação. |
| Revelada (hover/foco) | `:hover` / `:focus-within` + `inert = false` | Ações deslizam/aparecem e ficam clicáveis. |
| Presa (toque/Enter) | `.is-on` em `[data-hr-row]` + `aria-expanded="true"` | Ações permanecem abertas mesmo sem ponteiro fino. |

- **Eventos:** `click`, `mouseover`, `mouseout`, `focusin`, `focusout`, `keydown`, `pointerdown` — registrados no escopo de `[data-pattern="hover-reveal"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** Três cortes no mesmo palco. Na linha, o meta já tem lugar e só aparece. Embaixo, a frase vai de 0fr a 1fr e as outras descem só isso. Nas ações, Ver, Editar e Excluir entram pela direita. Hover, foco ou toque. O toque prende .is-on. Tirar o ponteiro recolhe, se a linha não estiver presa. Escape solta. As ações nascem inert. O verbo só fala: a linha continua.
- **Transições:** `transition: background-color 180ms ease;`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1), max-width 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: grid-template-rows 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
paint(row):
  open = row.classList.contains("is-on") || isHovered(row) || isFocusedWithin(row)
  acts.inert = !open
  hit.setAttribute("aria-expanded", String(open))

onClick(hit):
  toggle .is-on (fecha outras linhas); paintAll()
```

- **Regras:**
  - A barra `[data-hr-acts]` fica `inert` sempre que a linha não está aberta, impedindo cliques/tabs fantasmas.
  - Nunca depende exclusivamente de hover — toque e `Enter` prendem `.is-on`.
  - Tema escuro ajusta `--hr-wash` e sombra/borda da lista.
- **Exceções:**
  - Reduced motion: tratado no CSS (`@media (prefers-reduced-motion: reduce)` desliga transições das ações).

---

## 4. Contrato Visual

- **Dimensões:** `height: auto`, `min-height: 0`, `width: min(100%, 460px)`, `min-height: 48px`, `min-width: 0`, `max-width: 0`, `max-width: 6.5rem`, `max-width: 220px`, `max-width: 100%`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 22px`, `margin: 0 0 8px 4px`, `margin: 0`, `padding: 6px`, `gap: 8px`, `padding: 6px 10px`, `gap: 10px`, `padding: 0`
- **Posicionamento:** `justify-content: flex-start`, `align-items: stretch`, `display: flex`, `align-items: center`, `align-items: baseline`, `display: grid`, `grid-template-rows: 0fr`, `grid-template-rows: 1fr`
- **Tipografia:** `font-size: 0.72rem`, `letter-spacing: 0.14em`, `font-weight: 500`, `font-size: 0.82rem`, `font-variant-numeric: tabular-nums`, `font-size: 0.78rem`, `font-size: 0.92rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--hr-ink`, `--hr-soft`, `--hr-muted`, `--hr-paper`, `--hr-line`, `--hr-mark`, `--hr-wash`, `--hr-wash`.
  - Tema escuro: `html.is-dark [data-pattern="hover-reveal"] { --hr-wash: rgba(244, 239, 232, 0.06); }`; `html.is-dark [data-pattern="hover-reveal"] .hr__list { box-shadow: 0 0 0 1px var(--hr-line); }`; `html.is-dark [data-pattern="hover-reveal"] .hr__acts button:hover, html.is-dark [data-pattern="hover-reveal"] .hr__acts button:focus-visible { background: rgba(244, 239, 232, 0.08)`
- **Bordas:** `border-radius: 20px`, `border-radius: 14px`, `border: 0`, `border-radius: 999px`
- **Sombras:** `box-shadow: 0 0 0 1px var(--hr-line)`
- **Animações:** `transition: background-color 180ms ease;`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1), max-width 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: grid-template-rows 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<ul>`, `<li>`, `<button>`, `<span>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-expanded`, `aria-controls`.
- **Teclado:** Teclas tratadas explicitamente no JS: `Escape`, `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-expanded`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="hover-reveal"] .hr__row, [data-pattern="hover-reveal"] .hr__meta, [data-pattern="hover-reveal"] .hr__acts, [data-pattern="hover-reveal"] .hr__copy, [data-pattern="hover-reveal"] .hr__more { transition: none; } }
  - **JS:** Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por `@media (prefers-reduced-motion: reduce)`.

---

## 7. Extração

- **Arquivos:**
  - `styles/28-hover-reveal.css`
  - `scripts/28-hover-reveal.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--hr-ink` | `var(--ink, #1c1714)` | `[data-pattern="hover-reveal"]` |
| `--hr-soft` | `var(--ink-soft, #5e564e)` | `[data-pattern="hover-reveal"]` |
| `--hr-muted` | `var(--muted, #8a8178)` | `[data-pattern="hover-reveal"]` |
| `--hr-paper` | `var(--white, #fffcf7)` | `[data-pattern="hover-reveal"]` |
| `--hr-line` | `var(--line, rgba(28, 23, 20, 0.12))` | `[data-pattern="hover-reveal"]` |
| `--hr-mark` | `var(--terracotta, #c24b32)` | `[data-pattern="hover-reveal"]` |
| `--hr-wash` | `rgba(28, 23, 20, 0.045)` | `[data-pattern="hover-reveal"]` |
| `--hr-wash` | `rgba(244, 239, 232, 0.06)` | `html.is-dark [data-pattern="hover-reveal"]` |

- **Instalação:**
  1. Copie `styles/28-hover-reveal.css` e `scripts/28-hover-reveal.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/28-hover-reveal.css">` e `<script src="scripts/28-hover-reveal.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="hover-reveal">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="hover-reveal"]` (e em `html.is-dark [data-pattern="hover-reveal"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="hover-reveal"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-hr-cue`, `data-hr-row`, `data-hr-kind`, `data-hr-hit`, `data-hr-acts`, `data-hr-act`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Esconder ações com `opacity: 0` sem `inert` (ou `visibility: hidden`), deixando botões invisíveis na fila do `Tab`.
  - Ignorar dispositivos touch que não têm `:hover` contínuo.
- **Implementações incorretas:**
  - Colocar ações críticas sem nenhum indicador de que a linha tem ações (o gatilho `[data-hr-hit]` com `aria-expanded` resolve).
- **Comportamentos a preservar:**
  - Sincronia de `inert` com estado aberto.
  - Modo `.is-on` para touch e teclado + `Escape` para fechar.
- **Limitações:**
  - Depende de suporte ao atributo `inert` (suportado em todos os navegadores modernos).

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/28-hover-reveal.css` + `scripts/28-hover-reveal.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="hover-reveal"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-hr-cue`, `data-hr-row`, `data-hr-kind`, `data-hr-hit`, `data-hr-acts`, `data-hr-act`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-on`. Atributos ARIA dinâmicos: `aria-expanded`. Transições completas conforme a tabela da Seção 3: **Repouso** (`[data-hr-acts]` com `inert = true` e `aria-expanded="false"`); **Revelada (hover/foco)** (`:hover` / `:focus-within` + `inert = false`); **Presa (toque/Enter)** (`.is-on` em `[data-hr-row]` + `aria-expanded="true"`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `mouseover`, `mouseout`, `focusin`, `focusout`, `keydown`, `pointerdown`. Teclas tratadas explicitamente no JS: `Escape`, `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Hover e foco (desktop): CSS revela `[data-hr-acts]` em `:hover` e `:focus-within`; JS sincroniza o atributo `inert` via `paint(row)` nos eventos `mouseover`, `mouseout`, `focusin`, `focusout`. Toque e Enter: `click` em `[data-hr-hit]` prende `.is-on` na linha (fechando outras linhas presas), garantindo uso pleno em telas touch sem hover.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: background-color 180ms ease;`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1), max-width 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: grid-template-rows 280ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Sincronia de `inert` com estado aberto..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="hover-reveal"] .hr__row, [data-pattern="hover-reveal"] .hr__meta, [data-pattern="hover-reveal"] .hr__acts, [data-pattern="hover-reveal"] .hr__copy, [data-pattern="hover-reveal"] .hr__more { transition: none; } }
   - **JS:** Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por `@media (prefers-reduced-motion: reduce)`.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--hr-ink` (`var(--ink, #1c1714)`), `--hr-soft` (`var(--ink-soft, #5e564e)`), `--hr-muted` (`var(--muted, #8a8178)`), `--hr-paper` (`var(--white, #fffcf7)`), `--hr-line` (`var(--line, rgba(28, 23, 20, 0.12))`), `--hr-mark` (`var(--terracotta, #c24b32)`), `--hr-wash` (`rgba(28, 23, 20, 0.045)`), `--hr-wash` (`rgba(244, 239, 232, 0.06)`). Adaptação ao escuro: `html.is-dark [data-pattern="hover-reveal"] { --hr-wash: rgba(244, 239, 232, 0.06); }`; `html.is-dark [data-pattern="hover-reveal"] .hr__list { box-shadow: 0 0 0 1px var(--hr-line); }`; `html.is-dark [data-pattern="hover-reveal"] .hr__acts button:hover, html.is-dark [data-pattern="hover-reveal"] .hr__acts button:focus-visible { background: rgba(244, 239, 232, 0.08)`

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<ul>`, `<li>`, `<button>`, `<span>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-expanded`, `aria-controls`. Teclas tratadas explicitamente no JS: `Escape`, `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Reduced motion: tratado no CSS (`@media (prefers-reduced-motion: reduce)` desliga transições das ações). A barra `[data-hr-acts]` fica `inert` sempre que a linha não está aberta, impedindo cliques/tabs fantasmas.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/28-hover-reveal.css`, `scripts/28-hover-reveal.js` e o miolo HTML dentro de `<div data-pattern="hover-reveal">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="hover-reveal"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Repouso, Revelada (hover/foco), Presa (toque/Enter)) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
