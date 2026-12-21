# 31 · Scrollspy navigation

> Contrato canônico de reprodução do Ateliê (`docs/application/navegacao/scrollspy.md`).
> Fonte de verdade: `styles/31-scrollspy.css`, `scripts/31-scrollspy.js` e `<section id="scrollspy">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Scrollspy navigation (`#31`)
- **ID / Escopo:** `scrollspy` (`[data-pattern="scrollspy"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `application`
- **Descrição:** O menu acompanha a seção que está na vista.
- **Objetivo:** Acompanhar em tempo real qual seção está visível dentro de um scroller próprio (por `scrollTop + faixa`, sem piscar na fronteira), destacando o item ativo no índice com indicador deslizante e suporte a árvore aninhada, sticky e offset.
- **Casos de utilização:**
  - Documentação técnica, artigos longos, páginas de configuração ou painéis com índice lateral/superior.
  - Navegação interna em containers com rolagem própria onde cliques no índice não devem rolar a página externa.
  - **Quando não usar:** Conteúdo curto de 1–2 telas onde um índice só adiciona ruído visual.
- **Relacionados:**
- `#sidebar-collapse` — **Sidebar collapse** (`docs/application/navegacao/sidebar-collapse.md`)
- `#nested-accordion` — **Nested accordion** (`docs/application/navegacao/nested-accordion.md`)
- `#breadcrumb-morph` — **Breadcrumb morph** (`docs/application/navegacao/breadcrumb-morph.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Controles de configuração: `[data-sy-sticky]`, `[data-sy-side]`, `[data-sy-smooth]`, `[data-sy-offset]`, `[data-sy-tree]`.
  - Demos `[data-sy-demo]` com viewport rolável `[data-sy-port]`, cabeçalho `[data-sy-head]`, navegação `[data-sy-nav]` (com indicador `[data-sy-mark]`, itens `[data-sy-go]`/`[data-sy-id]` e grupos dobráveis `[data-sy-group]`/`[data-sy-fold]`/`[data-sy-parent]`) e seções internas.
  - `p.cue[data-sy-cue][aria-live="polite"]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="scrollspy"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-sy-sticky`, `data-sy-side`, `data-sy-smooth`, `data-sy-offset`, `data-sy-tree`, `data-sy-demo`, `data-sy-port`, `data-sy-head`, `data-sy-nav`, `data-sy-mark`, `data-sy-go`, `data-sy-id`, `data-sy-group`, `data-sy-fold`, `data-sy-parent`, `data-sy-cue`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-pressed`, `aria-label`, `aria-hidden`, `aria-current`, `aria-expanded`, `aria-live`) e papéis (`role="group"`) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="scrollspy"]` e os seletores `data-*` consultados em `scripts/31-scrollspy.js` (`data-pattern`, `data-sy-cue`, `data-sy-demo`, `data-sy-id`, `data-sy-smooth`, `data-sy-head`, `data-sy-nav`, `data-sy-mark`, `data-sy-go`, `data-sy-tree`, `data-sy-parent`, `data-sy-group`, `data-sy-fold`, `data-sy-sticky`, `data-sy-side`, `data-sy-offset`, `data-sy-port`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="scrollspy"] -->
<div data-pattern="scrollspy">
<p class="stage__tag">Ao vivo</p>
              <div class="sy">
                <div class="sy__tools">
                  <button type="button" class="sy__toggle" data-sy-sticky aria-pressed="true">Grudado</button>
                  <div class="sy__group" role="group" aria-label="Lado do menu">
                    <button type="button" data-sy-side="start" aria-pressed="true">Esquerda</button>
                    <button type="button" data-sy-side="end" aria-pressed="false">Direita</button>
                  </div>
                  <button type="button" class="sy__toggle" data-sy-smooth aria-pressed="true">Suave</button>
                  <div class="sy__group" role="group" aria-label="Faixa do balcão">
                    <button type="button" data-sy-offset="0" aria-pressed="true">Sem faixa</button>
                    <button type="button" data-sy-offset="32" aria-pressed="false">Baixa</button>
                    <button type="button" data-sy-offset="64" aria-pressed="false">Alta</button>
                  </div>
                  <button type="button" class="sy__toggle" data-sy-tree aria-pressed="true">Grupos</button>
                </div>

                <div class="sy__demo" data-sy-demo="vertical">
                  <p class="sy__kind">Lateral</p>
                  <div class="sy__port" data-sy-port tabindex="0" aria-label="Ficha lateral">
                    <div class="sy__head" data-sy-head>Balcão</div>
                    <div class="sy__split">
                      <nav class="sy__nav" data-sy-nav aria-label="Seções laterais">
                        <span class="sy__mark" data-sy-mark aria-hidden="true"></span>
                        <button type="button" data-sy-go="armacao" aria-current="true">Armação</button>
                        <button type="button" data-sy-go="lente">Lente</button>
                        <button type="button" data-sy-go="grau">Grau</button>
                        <button type="button" data-sy-go="estojo">Estojo</button>
                        <button type="button" data-sy-go="caixa">Caixa</button>
                        <button type="button" data-sy-go="turno">Turno</button>
                      </nav>
                      <div class="sy__sheet">
                        <section class="sy__block" data-sy-id="armacao">
                          <h3>Armação</h3>
                          <p>O aro de acetato tartaruga espera no balcão, com a ponte marcada a lápis.</p>
                          <p class="sy__ex">Pedido 1842. A armação cabe no rosto da Helena e não aperta a haste.</p>
                        </section>
                        <section class="sy__block" data-sy-id="lente">
                          <h3>Lente</h3>
                          <p>A lente fumê entra depois do corte. O recorte segue o aro, sem folga.</p>
                          <p class="sy__ex">Fumê A12. O tom cobre o sol da calçada e ainda deixa ler o recibo.</p>
                        </section>
                        <section class="sy__block" data-sy-id="grau">
                          <h3>Grau</h3>
                          <p>OD −1.25 e OE −1.50. A oficina anota os dois antes de montar.</p>
                  
<!-- ... demais itens/seções seguem a mesma estrutura de data-* ... -->
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Cálculo de seção ativa (`currentSection(port)`): soma `port.scrollTop + coverOf(port)` (altura sticky + offset configurável) e percorre as seções para eleger a seção atual — sem flicker de `IntersectionObserver` na borda; ao chegar no fundo (`.is-end`), marca a última seção.
  - Pintura (`paint(port, quiet)`): aplica `.is-on` e `aria-current="location"` no botão correspondente, posiciona `[data-sy-mark]` via `placeMark(nav, button)` e garante visibilidade do item na nav (`reveal`).
  - Clique no índice (`go(port, id)`): rola exclusivamente `[data-sy-port]` (smooth se `[data-sy-smooth]` ativo e `!reduce.matches`) sem rolar a janela externa; aguarda `scrollend` (ou fallback timeout) para evitar saltos intermediários.
  - Teclado (`keydown`): `ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight` navegam entre botões visíveis da nav.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Item ativo | `.is-on` + `aria-current="location"` no botão | Destaque em `--sy-mark` e indicador `[data-sy-mark]` alinhado ao item. |
| Sticky ativo | `.is-sticky` em `[data-sy-port]` | Cabeçalho/nav permanece colado no topo do scroller com desconto em `coverOf(port)`. |
| Fim da rolagem | `.is-end` em `[data-sy-port]` | Garante que a última seção curta seja marcada ao encostar no fundo. |

- **Eventos:** `scrollend`, `click`, `keydown`, `scroll`, `resize` — registrados no escopo de `[data-pattern="scrollspy"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** Três cortes no mesmo palco. Lateral gruda e o traço acompanha o item. Horizontal fica no topo e, se o menu não cabe, o item ativo entra na vista. Aninhado marca o grupo e a subseção, e abre o grupo da seção visível. O espião olha o miolo do palco, não a página do livro. O clique rola o miolo. A faixa do balcão entra na conta. O fim do miolo ganha folga para a última seção chegar nessa faixa.
- **Transições:** `transition: translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1), height 220ms ease, width 220ms ease;`; `transition: rotate 180ms ease;`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
currentSection(port):
  if atBottom(port): return lastSection // .is-end
  y = port.scrollTop + coverOf(port)    // stickyHeight + offset
  return last section where section.offsetTop <= y

go(port, id):
  targetY = section.offsetTop - coverOf(port)
  port.scrollTo({ top: targetY, behavior: smoothOn() && !reduce.matches ? "smooth" : "auto" })
```

- **Regras:**
  - O cálculo usa `scrollTop + coverOf(port)` determinístico, nunca `IntersectionObserver` que oscila na linha de fronteira.
  - Clicar num item rola apenas `[data-sy-port]`, nunca a página inteira.
  - Usa `aria-current="location"` no item ativo e `aria-expanded` nos grupos dobráveis.
- **Exceções:**
  - Última seção muito curta: detecção de fim de scroll (`.is-end`) garante que o último item fique alcançável.
  - Redimensionamento (`resize`): recalcula `placeMark` e `stickHeight`.
  - Reduced motion: força rolagem instantânea (`behavior: 'auto'`) mesmo com `[data-sy-smooth]` ligado.

---

## 4. Contrato Visual

- **Dimensões:** `height: auto`, `min-height: 0`, `width: min(100%, 520px)`, `height: min(440px, 70dvh)`, `min-height: 32px`, `min-height: 64px`, `min-width: 0`, `width: 132px`, `width: auto`, `max-width: 100%`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 16px`, `gap: 8px`, `padding: 3px`, `padding: 6px 10px`, `margin: 0 0 8px`, `padding: 0 14px`, `padding: 10px`, `gap: 0`
- **Posicionamento:** `justify-content: flex-start`, `align-items: stretch`, `display: flex`, `align-items: center`, `display: inline-flex`, `position: relative`, `position: sticky`, `display: none`
- **Tipografia:** `font-size: 0.82rem`, `font-size: 0.72rem`, `letter-spacing: 0.14em`, `font-size: 0.78rem`, `letter-spacing: 0.08em`, `font-weight: 500`, `font-family: var(--serif, Georgia, serif)`, `font-weight: 520`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--sy-ink`, `--sy-soft`, `--sy-muted`, `--sy-paper`, `--sy-line`, `--sy-mark`.
  - Tema escuro: `html.is-dark [data-pattern="scrollspy"] .sy__port { box-shadow: 0 0 0 1px var(--sy-line); }`; `html.is-dark [data-pattern="scrollspy"] .sy__group, html.is-dark [data-pattern="scrollspy"] .sy__port.is-sticky .sy__nav { background: var(--sy-paper); }`; `html.is-dark [data-pattern="scrollspy"] .sy__group button[aria-pressed="true"], html.is-dark [data-pattern="scrollspy"] .sy__toggle[aria-pressed="true"] { box-shadow: none; }`
- **Bordas:** `border-radius: 999px`, `border: 0`, `border-radius: 18px`, `border-radius: 10px`, `border-radius: 0`, `border-radius: 99px`
- **Sombras:** `box-shadow: 0 4px 10px rgba(28, 23, 20, 0.06)`, `box-shadow: 0 0 0 1px var(--sy-line)`, `box-shadow: none`
- **Animações:** `transition: translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1), height 220ms ease, width 220ms ease;`; `transition: rotate 180ms ease;`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Possui media query explícita: `@media (max-width: 640px)`.
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<nav>`, `<span>`, `<section>`, `<h3>`, `<h4>`.
- **ARIA:** Papéis: `role="group"`. Atributos: `aria-pressed`, `aria-label`, `aria-hidden`, `aria-current`, `aria-expanded`, `aria-live`.
- **Teclado:** Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp`, `ArrowLeft`, `ArrowRight` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-expanded`, `aria-current`, `aria-pressed`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="scrollspy"] .sy__mark, [data-pattern="scrollspy"] .sy__fold::before { transition: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/31-scrollspy.css`
  - `scripts/31-scrollspy.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--sy-ink` | `var(--ink, #1c1714)` | `[data-pattern="scrollspy"]` |
| `--sy-soft` | `var(--ink-soft, #5e564e)` | `[data-pattern="scrollspy"]` |
| `--sy-muted` | `var(--muted, #8a8178)` | `[data-pattern="scrollspy"]` |
| `--sy-paper` | `var(--white, #fffcf7)` | `[data-pattern="scrollspy"]` |
| `--sy-line` | `var(--line, rgba(28, 23, 20, 0.12))` | `[data-pattern="scrollspy"]` |
| `--sy-mark` | `var(--terracotta, #c24b32)` | `[data-pattern="scrollspy"]` |

- **Instalação:**
  1. Copie `styles/31-scrollspy.css` e `scripts/31-scrollspy.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/31-scrollspy.css">` e `<script src="scripts/31-scrollspy.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="scrollspy">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="scrollspy"]` (e em `html.is-dark [data-pattern="scrollspy"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="scrollspy"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-sy-cue`, `data-sy-demo`, `data-sy-id`, `data-sy-smooth`, `data-sy-head`, `data-sy-nav`, `data-sy-mark`, `data-sy-go`, `data-sy-tree`, `data-sy-parent`, `data-sy-group`, `data-sy-fold`, `data-sy-sticky`, `data-sy-side`, `data-sy-offset`, `data-sy-port`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Usar `element.scrollIntoView()` no clique — rola também a página inteira fora do demo.
  - Não descontar a altura do cabeçalho sticky (`coverOf(port)`), fazendo a seção ativa trocar atrasada.
- **Implementações incorretas:**
  - Usar `IntersectionObserver` sem desempate determinístico (faz o destaque piscar entre duas seções).
- **Comportamentos a preservar:**
  - Conta determinística `scrollTop + coverOf(port)` + regra de fundo `.is-end`.
  - Suporte completo a modo sticky, posição da nav, smooth, offset, árvore dobrável e `@media (max-width: 640px)`.
- **Limitações:**
  - Ouvinte de `scrollend` usa fallback de timeout para navegadores que ainda não disparam `scrollend`.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/31-scrollspy.css` + `scripts/31-scrollspy.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="scrollspy"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-sy-cue`, `data-sy-demo`, `data-sy-id`, `data-sy-smooth`, `data-sy-head`, `data-sy-nav`, `data-sy-mark`, `data-sy-go`, `data-sy-tree`, `data-sy-parent`, `data-sy-group`, `data-sy-fold`, `data-sy-sticky`, `data-sy-side`, `data-sy-offset`, `data-sy-port`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-sticky`, `.is-on`, `.is-end`. Atributos ARIA dinâmicos: `aria-expanded`, `aria-current`, `aria-pressed`. Transições completas conforme a tabela da Seção 3: **Item ativo** (`.is-on` + `aria-current="location"` no botão); **Sticky ativo** (`.is-sticky` em `[data-sy-port]`); **Fim da rolagem** (`.is-end` em `[data-sy-port]`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `scrollend`, `click`, `keydown`, `scroll`, `resize`. Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp`, `ArrowLeft`, `ArrowRight` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Cálculo de seção ativa (`currentSection(port)`): soma `port.scrollTop + coverOf(port)` (altura sticky + offset configurável) e percorre as seções para eleger a seção atual — sem flicker de `IntersectionObserver` na borda; ao chegar no fundo (`.is-end`), marca a última seção. Pintura (`paint(port, quiet)`): aplica `.is-on` e `aria-current="location"` no botão correspondente, posiciona `[data-sy-mark]` via `placeMark(nav, button)` e garante visibilidade do item na nav (`reveal`).

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1), height 220ms ease, width 220ms ease;`; `transition: rotate 180ms ease;`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Conta determinística `scrollTop + coverOf(port)` + regra de fundo `.is-end`..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="scrollspy"] .sy__mark, [data-pattern="scrollspy"] .sy__fold::before { transition: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--sy-ink` (`var(--ink, #1c1714)`), `--sy-soft` (`var(--ink-soft, #5e564e)`), `--sy-muted` (`var(--muted, #8a8178)`), `--sy-paper` (`var(--white, #fffcf7)`), `--sy-line` (`var(--line, rgba(28, 23, 20, 0.12))`), `--sy-mark` (`var(--terracotta, #c24b32)`). Adaptação ao escuro: `html.is-dark [data-pattern="scrollspy"] .sy__port { box-shadow: 0 0 0 1px var(--sy-line); }`; `html.is-dark [data-pattern="scrollspy"] .sy__group, html.is-dark [data-pattern="scrollspy"] .sy__port.is-sticky .sy__nav { background: var(--sy-paper); }`; `html.is-dark [data-pattern="scrollspy"] .sy__group button[aria-pressed="true"], html.is-dark [data-pattern="scrollspy"] .sy__toggle[aria-pressed="true"] { box-shadow: none; }`

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<nav>`, `<span>`, `<section>`, `<h3>`, `<h4>`; papéis: `role="group"`; ARIA: `aria-pressed`, `aria-label`, `aria-hidden`, `aria-current`, `aria-expanded`, `aria-live`. Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp`, `ArrowLeft`, `ArrowRight` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Possui media query explícita: `@media (max-width: 640px)`. Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Última seção muito curta: detecção de fim de scroll (`.is-end`) garante que o último item fique alcançável. Redimensionamento (`resize`): recalcula `placeMark` e `stickHeight`. Reduced motion: força rolagem instantânea (`behavior: 'auto'`) mesmo com `[data-sy-smooth]` ligado. O cálculo usa `scrollTop + coverOf(port)` determinístico, nunca `IntersectionObserver` que oscila na linha de fronteira.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/31-scrollspy.css`, `scripts/31-scrollspy.js` e o miolo HTML dentro de `<div data-pattern="scrollspy">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="scrollspy"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Item ativo, Sticky ativo, Fim da rolagem) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
