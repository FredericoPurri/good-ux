# 25 · Carousel depth

> Contrato canônico de reprodução do Ateliê (`docs/application/dados/carousel-depth.md`).
> Fonte de verdade: `styles/25-carousel-depth.css`, `scripts/25-carousel-depth.js` e `<section id="carousel-depth">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Carousel depth (`#25`)
- **ID / Escopo:** `carousel-depth` (`[data-pattern="carousel-depth"]`)
- **Categoria:** `dados` (Dados)
- **Segmento:** `application`
- **Descrição:** Os cards vizinhos ficam menores e borrados. Só o destaque está nítido.
- **Objetivo:** Navegar por um conjunto de cartões com profundidade escalonada (`delta` relativo ao card em destaque), ocultando suavemente cartões com `|delta| > 2`.
- **Casos de utilização:**
  - Galerias de prévias, capas ou destaques onde o foco fica em um card central com contexto dos vizinhos.
  - Seleção visual navegável tanto por botões quanto por arraste horizontal curto.
  - **Quando não usar:** Comparação lado a lado de todos os itens simultaneamente (use grade estática).
- **Relacionados:**
- `#velocity-tilt` — **Velocity tilt** (`docs/application/interacoes/velocity-tilt.md`)
- `#hover-reveal` — **Hover reveal** (`docs/application/dados/hover-reveal.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.cr[data-cr]` contendo palco `[data-cr-stage]` e cartões `[data-cr-card][data-cr-name]` (um marcado com `[data-cr-start]`).
  - Controles `[data-cr-prev]` e `[data-cr-next]` com `aria-label`.
  - `p.cue[data-cr-cue]`: anuncia o item atual.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="carousel-depth"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-cr`, `data-cr-stage`, `data-cr-card`, `data-cr-name`, `data-cr-start`, `data-cr-prev`, `data-cr-next`, `data-cr-cue`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-label`, `aria-hidden`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="carousel-depth"]` e os seletores `data-*` consultados em `scripts/25-carousel-depth.js` (`data-pattern`, `data-cr-card`, `data-cr-cue`, `data-cr-stage`, `data-cr-prev`, `data-cr-next`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="carousel-depth"] -->
<div data-pattern="carousel-depth">
<p class="stage__tag">Ao vivo</p>
              <div class="cr" data-cr>
                <div class="cr__stage" data-cr-stage>
                  <article class="cr__card" data-cr-card data-cr-name="Pão">
                    <span>Manhã</span>
                    <strong>Pão</strong>
                  </article>
                  <article class="cr__card" data-cr-card data-cr-name="Café">
                    <span>Mesa</span>
                    <strong>Café</strong>
                  </article>
                  <article class="cr__card" data-cr-card data-cr-name="Geleia" data-cr-start="true">
                    <span>Agora</span>
                    <strong>Geleia</strong>
                  </article>
                  <article class="cr__card" data-cr-card data-cr-name="Fruta">
                    <span>Tarde</span>
                    <strong>Fruta</strong>
                  </article>
                  <article class="cr__card" data-cr-card data-cr-name="Casa">
                    <span>Noite</span>
                    <strong>Casa</strong>
                  </article>
                </div>
                <div class="cr__nav">
                  <button type="button" data-cr-prev aria-label="Anterior">‹</button>
                  <button type="button" data-cr-next aria-label="Próximo">›</button>
                </div>
              </div>
              <p class="cue" data-cr-cue>Geleia em destaque.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Inicialização: posiciona `index` no card com `[data-cr-start]` e executa `layout()`.
  - Posicionamento (`layout()`): para cada card, calcula `delta = i - index`; se `|delta| > 2`, oculta; aplica deslocamento, escala, opacidade e `z-index` proporcionais a `delta` (em `prefers-reduced-motion: reduce`, apenas destaca o card atual sem deslocamento 3D).
  - Navegação: cliques em `[data-cr-prev]`/`[data-cr-next]`, clique direto em card vizinho ou arraste curto (`pointerdown` → `pointerup` verificando `dx`) chamam `go(step)`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Card central (`delta === 0`) | Maior `z-index`, escala `1`, opacidade `1` | Cartão em foco principal no centro do palco. |
| Vizinhos (`|delta| <= 2`) | Escala e opacidade decrescentes | Empilhados lateralmente atrás do central, clicáveis para trazer ao foco. |
| Fora de alcance (`|delta| > 2`) | Opacidade `0` / `pointer-events: none` | Ocultos para não poluir a profundidade. |

- **Eventos:** `click`, `pointerdown`, `pointerup` — registrados no escopo de `[data-pattern="carousel-depth"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** O script coloca translate, scale, opacidade, blur e z-index pela distância ao destaque. Os botões e um arrasto curto andam. Quem está a mais de dois passos some. O palco corta o que sai da borda: o card fica atrás da ficha. Sem movimento, só o destaque fica visível, no lugar.
- **Transições:** `transition: translate 420ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 420ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 420ms ease, filter 420ms ease;`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
layout():
  cards.forEach((card, i) => {
    d = i - index
    if abs(d) > 2: hide(card)
    else if reduce.matches: showOnly(d === 0)
    else: applyDepthTransform(card, d) // translateX, scale, opacity, zIndex
  })
  announce(cards[index])
```

- **Regras:**
  - Sempre há botões explícitos `[data-cr-prev]` e `[data-cr-next]` — nunca depende apenas de swipe.
  - Cartões com `|delta| > 2` ficam não-interativos e invisíveis.
  - Reduced motion elimina o deslocamento lateral/profundidade.
- **Exceções:**
  - Limites da lista: `go(step)` respeita início/fim (ou wrap conforme código) sem índice inválido.
  - Arraste muito curto (clique acidental): abaixo do limiar de `dx`, não dispara troca indesejada.

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 420px)`, `width: 100%`, `height: 196px`, `width: 168px`, `height: 148px`, `width: 40px`, `height: 40px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 16px`, `margin: -74px 0 0 -84px`, `padding: 16px`, `gap: 8px`
- **Posicionamento:** `display: flex`, `align-items: center`, `position: relative`, `position: absolute`, `justify-content: flex-end`
- **Tipografia:** `font-family: var(--serif, Georgia, serif)`, `font-weight: 560`, `font-size: 1.55rem`, `letter-spacing: -0.03em`, `font-size: 0.78rem`, `letter-spacing: 0.08em`, `font-size: 1.1rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--cr-ink`, `--cr-paper`, `--cr-soft`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border-radius: 20px`, `border: 0`, `border-radius: 50%`
- **Sombras:** `box-shadow: 0 14px 30px rgba(28, 23, 20, 0.08)`
- **Animações:** `transition: translate 420ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 420ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 420ms ease, filter 420ms ease;`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<article>`, `<span>`, `<strong>`, `<button>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-label`, `aria-hidden`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-hidden`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="carousel-depth"] .cr__card { transition: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/25-carousel-depth.css`
  - `scripts/25-carousel-depth.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--cr-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="carousel-depth"]` |
| `--cr-paper` | `var(--white, #fffcf7)` | `/ [data-pattern="carousel-depth"]` |
| `--cr-soft` | `var(--ink-soft, #5e564e)` | `/ [data-pattern="carousel-depth"]` |

- **Instalação:**
  1. Copie `styles/25-carousel-depth.css` e `scripts/25-carousel-depth.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/25-carousel-depth.css">` e `<script src="scripts/25-carousel-depth.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="carousel-depth">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="carousel-depth"]` (e em `html.is-dark [data-pattern="carousel-depth"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="carousel-depth"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-cr-card`, `data-cr-cue`, `data-cr-stage`, `data-cr-prev`, `data-cr-next`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Esquecer `z-index` decrescente conforme `|delta|` — os cards de trás sobrepõem o card central.
  - Não desabilitar `pointer-events` nos cards ocultos (`|delta| > 2`).
- **Implementações incorretas:**
  - Autoplay contínuo que move o carrossel enquanto o usuário tenta ler.
- **Comportamentos a preservar:**
  - Regra `|delta| > 2` some.
  - Dupla entrada: botões prev/next + arraste curto.
- **Limitações:**
  - Otimizado para 3 a 9 cartões de mesmo tamanho.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/25-carousel-depth.css` + `scripts/25-carousel-depth.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="carousel-depth"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-cr-card`, `data-cr-cue`, `data-cr-stage`, `data-cr-prev`, `data-cr-next`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: Sem classes `.is-*` (estado controlado via estilos inline / atributos). Atributos ARIA dinâmicos: `aria-hidden`. Transições completas conforme a tabela da Seção 3: **Card central (`delta === 0`)** (Maior `z-index`, escala `1`, opacidade `1`); **Vizinhos (`|delta| <= 2`)** (Escala e opacidade decrescentes); **Fora de alcance (`|delta| > 2`)** (Opacidade `0` / `pointer-events: none`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `pointerdown`, `pointerup`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Inicialização: posiciona `index` no card com `[data-cr-start]` e executa `layout()`. Posicionamento (`layout()`): para cada card, calcula `delta = i - index`; se `|delta| > 2`, oculta; aplica deslocamento, escala, opacidade e `z-index` proporcionais a `delta` (em `prefers-reduced-motion: reduce`, apenas destaca o card atual sem deslocamento 3D).

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: translate 420ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 420ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 420ms ease, filter 420ms ease;`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Regra `|delta| > 2` some..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="carousel-depth"] .cr__card { transition: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--cr-ink` (`var(--ink, #1c1714)`), `--cr-paper` (`var(--white, #fffcf7)`), `--cr-soft` (`var(--ink-soft, #5e564e)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<article>`, `<span>`, `<strong>`, `<button>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-label`, `aria-hidden`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Limites da lista: `go(step)` respeita início/fim (ou wrap conforme código) sem índice inválido. Arraste muito curto (clique acidental): abaixo do limiar de `dx`, não dispara troca indesejada. Sempre há botões explícitos `[data-cr-prev]` e `[data-cr-next]` — nunca depende apenas de swipe.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/25-carousel-depth.css`, `scripts/25-carousel-depth.js` e o miolo HTML dentro de `<div data-pattern="carousel-depth">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="carousel-depth"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Card central (`delta === 0`), Vizinhos (`|delta| <= 2`), Fora de alcance (`|delta| > 2`)) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
