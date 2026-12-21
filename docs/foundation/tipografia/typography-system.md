# Sistema Tipográfico

## 1. Identificação

- **Nome:** Sistema Tipográfico
- **ID / Escopo:** `typography-system` (`[data-pattern="typography-system"]`)
- **Categoria:** tipografia
- **Segmento:** `foundation`
- **Descrição:** Espécime tipográfico com pareamento display + corpo + mono, hierarquia H1–H6, escala modular fluida entre 320 e 1280 px, altura de linha, espaço entre letras e viewport simulada.
- **Objetivo:** Conferir como a hierarquia tipográfica se comporta em diferentes larguras, razões e pareamentos sem redimensionar a janela.
- **Casos de utilização:**
  - Montar a escala tipográfica de um produto ou página editorial.
  - Comparar pareamentos e razões modulares.
  - Obter a fórmula `clamp()` de um nível.
  - Quando **não** usar: para texto corrido real de produção; é um espécime de decisão, não um editor.

---

## 2. Estrutura

- **Anatomia:** controles: pareamento `[data-ty-pair]`, razão `[data-ty-ratio]`, viewport `[data-ty-vw]`, altura de linha `[data-ty-lh]`, espaço entre letras `[data-ty-ls]`, cada range com `<output>`; moldura `[data-ty-frame]` dentro de `.f1-viewport-sizer` (criado pelo script), barra com `[data-ty-frame-label]`, espécime com kicker, display, lista `[data-ty-heads]` (H1–H6), corpo, mono e pesos; status `[data-ty-status]`.
- **Hierarquia:** `.f1.f1-type` → `.f1-controls--grid` + `.f1-viewport-sizer` → `[data-ty-frame]` → `.f1-viewport__bar` + `[data-ty-specimen]`.
- **Relação:** `label for` liga cada controle; `output for` mostra o valor; `data-pair` na moldura troca as famílias; `--ty-w` guarda a largura simulada; cada linha de título tem `code[data-ty-code="H1"…"H6"]` e `span` com `--size`.
- **HTML:** trecho mínimo do miolo de `.pattern__stage`:

```html
<div class="f1 f1-type">
  <div class="f1-controls f1-controls--grid">
    <label for="ty-pair">Pareamento</label>
    <select id="ty-pair" data-ty-pair>…editorial | produto | classico…</select>
    <label for="ty-ratio">Razão modular</label>
    <select id="ty-ratio" data-ty-ratio>…1.125 a 1.5 (1.25 padrão)…</select>
    <label for="ty-vw">Viewport simulada <output data-ty-vw-out for="ty-vw">960 px</output></label>
    <input type="range" id="ty-vw" min="320" max="1280" step="10" value="960" data-ty-vw>
    <label for="ty-lh">Altura de linha do corpo <output data-ty-lh-out for="ty-lh">1.55</output></label>
    <input type="range" id="ty-lh" min="1.2" max="2" step="0.05" value="1.55" data-ty-lh>
    <label for="ty-ls">Espaço entre letras dos títulos <output data-ty-ls-out for="ty-ls">−0.02 em</output></label>
    <input type="range" id="ty-ls" min="-0.05" max="0.1" step="0.005" value="-0.02" data-ty-ls>
  </div>
  <div class="f1-viewport" data-ty-frame>
    <div class="f1-viewport__bar"><span data-ty-frame-label>960 px · razão 1.250</span></div>
    <div class="f1-specimen" data-ty-specimen>
      <p class="f1-specimen__kicker" data-ty-kicker>Display · família de destaque</p>
      <p class="f1-specimen__display" data-ty-display>Tipo com voz própria</p>
      <ol class="f1-specimen__heads" data-ty-heads></ol>
      <p class="f1-specimen__body" data-ty-body>…</p>
      <p class="f1-specimen__mono" data-ty-mono></p>
      <ul class="f1-weights" aria-label="Pesos">…300 a 700…</ul>
    </div>
  </div>
  <p class="f1-status" role="status" aria-live="polite" data-ty-status></p>
</div>
```

- **Obrigatórios:** `[data-pattern="typography-system"]`, `[data-ty-pair]`, `[data-ty-ratio]`, `[data-ty-vw]`, `[data-ty-lh]`, `[data-ty-ls]`, `[data-ty-frame]`, `[data-ty-specimen]`, `[data-ty-heads]`, `[data-ty-display]`, `[data-ty-body]`, `[data-ty-mono]`, `[data-ty-frame-label]`, `[data-ty-kicker]` e os `output`.
- **Opcionais:** lista de pesos `.f1-weights`, kicker.

---

## 3. Comportamento

- **Funcionamento:** o script cria as seis linhas H1–H6. Base 16 px; H6 = base × razão⁰ … H1 = base × razão⁵; display = base × razão⁶. Cada nível vira um `clamp(mín, intercepto + fluidez vw, máx)` entre 320 e 1280 px, com mínimo = 78% do máximo; o tamanho mostrado é o `clamp` avaliado na viewport simulada. O corpo usa no mínimo 15 px. O mono mostra a fórmula do H1.
- **Estados:** `data-pair="editorial|produto|classico"` na moldura troca `--ty-display`/`--ty-body`; `--ty-lh` e `--ty-ls` no espécime; a barra mostra «W px · razão R · Pareamento» e, quando a moldura é reduzida, «· escala X%».
- **Eventos:** `input` (atualiza sem anunciar) e `change` (anuncia) nos dois selects e três ranges; `ResizeObserver` no `.f1-viewport-sizer` refaz o ajuste.
- **Interações:** trocar pareamento muda famílias; trocar razão ou viewport recalcula todos os tamanhos e rótulos «Hn · X px»; ranges atualizam altura de linha e espaçamento.
- **Transições:** largura e `transform` da moldura transitam em 260 ms com `--f1-ease`. No ajuste, a transição é desligada por um instante para medir a largura real.
- **Regras:** a moldura ocupa `min(largura simulada, largura disponível)`. Se a maior palavra («Hierarquia», «própria») não couber, a moldura é alargada só o necessário (laço de até 6 passos medindo `scrollWidth - clientWidth`) e reduzida por `scale(disponível / largura)`, com a altura do sizer ajustada. Assim nenhuma palavra é cortada nem partida e o texto continua legível (390 px: escala 84%).
- **Exceções:** sem `ResizeObserver`, o ajuste ocorre nas mudanças de controle; razão inválida cai em 1,25; viewport inválida cai em 960.

---

## 4. Contrato Visual

- **Dimensões:** viewport simulada de 320 a 1280 px; linhas de título com coluna de rótulo de 104 px no desktop.
- **Proporções:** a escala mantém a proporção entre níveis dada pela razão.
- **Espaçamentos:** espécime com `padding: clamp(14px, 4%, 28px)` e gap de 10 px; corpo com `max-width: 68ch`.
- **Posicionamento:** `.f1-viewport-sizer` é `relative` com `overflow: hidden`; a moldura é `absolute`, centralizada (`left: 50%`, `translate: -50% 0`), `transform-origin: top center`.
- **Tipografia:** Editorial: Georgia/serif + Segoe UI; Produto: Segoe UI em display e corpo; Clássico: Palatino/Book Antiqua + Cambria. Display com `line-height: 1`, títulos 1,15, peso 560.
- **Cores:** tokens `--f1-*`; kicker em `--f1-accent`; rótulos em `--f1-muted`.
- **Bordas:** moldura com borda de 1 px `--f1-line-strong` e raio de 18 px.
- **Sombras:** nenhuma.
- **Animações:** `width` e `transform` 260 ms; sem mudança de conteúdo animada.
- **Foco:** `.f1 :focus-visible` com `outline: 2px solid var(--f1-accent)` e `outline-offset: 3px`.
- **Tokens locais comuns:** `--f1-ink`, `--f1-ink-soft`, `--f1-muted`, `--f1-surface`, `--f1-line`, `--f1-line-strong`, `--f1-accent`, `--f1-accent-ink`, `--f1-accent-soft`, `--f1-second`, `--f1-ok`, `--f1-bad`, `--f1-serif`, `--f1-sans`, `--f1-mono`, `--f1-r` (14px) e `--f1-ease` (`cubic-bezier(0.2, 0.7, 0.2, 1)`), todos com fallback literal; `html.is-dark` redefine os de cor.

---

## 5. Responsividade

- **Desktop:** controles em grade acima da moldura; moldura na largura simulada quando cabe.
- **Tablet:** a moldura encolhe até a largura disponível; só reduz por escala se uma palavra não couber.
- **Mobile:** até 720 px cada linha de título empilha rótulo sobre amostra; a moldura é alargada e reduzida por escala apenas o necessário (390 px → 84%, 360 px → 71%, 320 px de janela → 60%).
- **Alterações de estrutura:** linhas H1–H6 passam de duas colunas (104 px + amostra) para uma coluna.
- **Comportamentos em telas menores:** grupos segmentados quebram linha; em `pointer: coarse`, `.f1-seg__btn`, `.f1-btn` e `.f1-preset` recebem `min-height: 44px`. Nenhum palco gera rolagem horizontal da página (QA mobile 390 px: `scrollWidth` = 390).

---

## 6. Acessibilidade

- **Semântica:** `select`, `input type="range"`, `label`, `output`, `ol` para os níveis.
- **ARIA:** `output for` associado ao range; status `role="status"` `aria-live="polite"`; lista de pesos com `aria-label`.
- **Teclado:** `Tab` percorre selects e ranges; setas alteram selects e ranges (nativo).
- **Foco:** `.f1 :focus-visible` mostra contorno de 2 px com afastamento de 3 px; a ordem de tabulação segue o DOM. Não há armadilha de foco (nenhum diálogo).
- **Leitores de tela:** no `change`, anuncia «Viewport W px, razão R, pareamento P.»; no início, «Escala modular pronta…».
- **Reduced motion:** o CSS (`@media (prefers-reduced-motion: reduce)`) reduz transições e animações de `.f1 *` para 0.01ms e remove o deslocamento de hover; o JS lê `matchMedia("(prefers-reduced-motion: reduce)")`. transições da moldura ficam instantâneas pelo CSS.

---

## 7. Extração

- **Arquivos:** `foundation/styles/f1-foundation.css` e `foundation/scripts/f1-foundation.js` (o CSS é escopado por `[data-pattern]`, então pode ir inteiro) e o miolo `.f1` de `.pattern__stage` desta ficha.
- **Dependências:** zero dependência externa, zero bundler, zero `fetch()`, JS clássico sem módulos; funciona 100% em `file://`. As fontes são pilhas do sistema com fallback (Georgia, Segoe UI, Consolas).
- **Instalação:** colar o `<div class="f1 ...">` dentro de um elemento com `data-pattern="typography-system"`; incluir `<link rel="stylesheet" href=".../f1-foundation.css">` e `<script defer src=".../f1-foundation.js">`. O script inicializa sozinho ao carregar.
- **Adaptação visual:** sobrescrever os tokens `--f1-*` (e os tokens próprios da ficha) em `[data-pattern="typography-system"]`, sem editar a lógica.
- **O que não remover:** a cerca `data-pattern="typography-system"`, os atributos `data-*` citados na seção 2, `aria-pressed` nos grupos segmentados e o `<p class="f1-status" role="status" aria-live="polite">`.
- **Variáveis personalizáveis:** `--ty-w`, `--ty-display`, `--ty-body`, `--ty-mono`, `--ty-display-size`, `--ty-body-size`, `--ty-lh`, `--ty-ls`, `--size`.
- **O que substituir:** textos do espécime, opções de pareamento e famílias.

---

## 8. Cuidados

- **Erros comuns:** medir a largura durante a transição de `width` (a medida sai errada); reduzir sempre pela razão disponível/simulada (em 390 px cai a 21% e fica ilegível).
- **Implementações incorretas:** partir palavras com `overflow-wrap: anywhere` em títulos grandes; cortar com `overflow: hidden` sem ajuste.
- **Comportamentos a preservar:** tamanhos em px calculados para a viewport simulada; escala só quando necessária; rótulo com «escala X%».
- **Limitações:** as famílias dependem das fontes instaladas no sistema; a largura da janela de 320 px gera rolagem horizontal da página vinda do shell, fora desta ficha.

---

## 9. REPRODUCTION CONTRACT

Um agente que implementar este componente a partir deste documento deve ser capaz de responder objetivamente às 10 perguntas abaixo antes de considerar a entrega pronta:

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   `[data-pattern="typography-system"]`; obrigatórios `[data-ty-pair]`, `[data-ty-ratio]`, `[data-ty-vw]`, `[data-ty-lh]`, `[data-ty-ls]`, `[data-ty-frame]`, `[data-ty-specimen]`, `[data-ty-heads]`, `[data-ty-display]`, `[data-ty-body]`, `[data-ty-mono]`, `[data-ty-frame-label]`, `[data-ty-kicker]`. O script cria `.f1-viewport-sizer` e as linhas H1–H6.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Pareamento em `data-pair` na moldura; valores nos `<output>`; barra com largura, razão, pareamento e «escala X%» quando reduzida. Não há classes `.is-*`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `input` em select/range recalcula sem anunciar; `change` recalcula e anuncia; redimensionar o sizer refaz o ajuste da moldura.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animam `width` e `transform` da moldura (260 ms, `--f1-ease`). A altura do sizer acompanha a moldura reduzida para não deixar vão; os tamanhos de fonte não são animados.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS zera as transições; o JS não depende de tempo.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--f1-*` com fallback; `html.is-dark` redefine cores. As famílias não mudam com o tema.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Controles nativos com `label` e `output`; status `aria-live="polite"` anuncia no `change`; foco visível de 2 px.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Até 720 px rótulo acima da amostra; moldura alargada só o necessário para a maior palavra e reduzida por escala, sem corte nem rolagem horizontal; touch com alvos de 44 px.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Razão ou viewport inválida usa padrão; ausência de `ResizeObserver` não quebra; a transição é desligada durante a medição.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
   Copiar a cerca com `.f1.f1-type`, `f1-foundation.css` e `f1-foundation.js`. Deixar de fora cabeçalho, `.notes` e shell.
