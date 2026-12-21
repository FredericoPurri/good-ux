# Paletas & Escalas

## 1. Identificação

- **Nome:** Paletas & Escalas
- **ID / Escopo:** `color-palettes` (`[data-pattern="color-palettes"]`)
- **Categoria:** cores
- **Segmento:** `foundation`
- **Descrição:** Palco de cor com três escalas tonais (primária terracota, secundária pinho, neutra papel) de 50 a 950, cores semânticas, superfícies, gradientes, prévia local clara/escura e um verificador de contraste WCAG ao vivo.
- **Objetivo:** Dar uma referência única e copiável de cor, e permitir conferir se um par texto/fundo passa AA/AAA antes de levá-lo para Website ou Application.
- **Casos de utilização:**
  - Definir ou auditar a paleta de um produto.
  - Escolher o passo tonal certo para texto, fundo ou borda conferindo o contraste.
  - Comparar a mesma paleta em prévia clara e escura.
  - Quando **não** usar: para escolher cor de estado sozinha; a cor nunca deve ser o único sinal (combinar com texto ou ícone).

---

## 2. Estrutura

- **Anatomia:** barra com o grupo «Prévia clara / Prévia escura» e a dica de cópia; prévia `[data-cp-preview]` com as escalas `[data-cp-scales]` (botões `.f1-swatch` com passo e hex), lista de semânticas `[data-cp-semantic]`, superfícies `[data-cp-surfaces]`, gradientes `.f1-grads`; verificador `.f1-contrast` com predefinidos `[data-cp-presets]`, campos de texto e seletores de cor, botão «Trocar texto ↔ fundo», amostra `[data-cp-sample]`, razão `[data-cp-ratio]`, selos `[data-cp-badge]` e status `[data-cp-status]`.
- **Hierarquia:** `[data-pattern="color-palettes"]` → `.pattern__stage` → `.f1.f1-colors` → `.f1-toolbar` + `.f1-preview[data-cp-preview]` (escalas, semânticas, superfícies, gradientes) + `section.f1-contrast` (controles, resultado, status).
- **Relação:** `data-cp-theme` nos botões de prévia escreve `data-theme` em `[data-cp-preview]`; cada amostra tem `data-cp-copy="#hex"` e `aria-label` com escala, passo e valor; os campos `data-cp-fg`/`data-cp-bg` apontam a mensagem de erro por `aria-describedby` (`cp-fg-err`, `cp-bg-err`) e ficam pareados aos `input type="color"` `data-cp-fg-pick`/`data-cp-bg-pick`; os selos são identificados por `data-cp-badge="aa-normal|aa-large|aaa-normal|aaa-large"`.
- **HTML:** trecho mínimo do miolo de `.pattern__stage`:

```html
<div class="f1 f1-colors">
  <div class="f1-toolbar">
    <div class="f1-seg" role="group" aria-label="Tema da prévia de cores">
      <button type="button" class="f1-seg__btn" data-cp-theme="light" aria-pressed="true">Prévia clara</button>
      <button type="button" class="f1-seg__btn" data-cp-theme="dark" aria-pressed="false">Prévia escura</button>
    </div>
  </div>
  <div class="f1-preview" data-cp-preview data-theme="light">
    <div class="f1-scales" data-cp-scales></div>
    <ul class="f1-sem" data-cp-semantic></ul>
    <ul class="f1-surfaces" data-cp-surfaces></ul>
  </div>
  <section class="f1-contrast" aria-labelledby="cp-contrast-title">
    <h3 id="cp-contrast-title">Verificador de contraste WCAG</h3>
    <div class="f1-presets" role="group" aria-label="Pares predefinidos" data-cp-presets></div>
    <input type="color" data-cp-fg-pick aria-label="Seletor da cor do texto">
    <input type="text" data-cp-fg value="#1c1714" aria-describedby="cp-fg-err">
    <p class="f1-err" id="cp-fg-err" data-cp-fg-err hidden>Use hexadecimal #rgb ou #rrggbb.</p>
    <input type="color" data-cp-bg-pick aria-label="Seletor da cor do fundo">
    <input type="text" data-cp-bg value="#f3eee6" aria-describedby="cp-bg-err">
    <p class="f1-err" id="cp-bg-err" data-cp-bg-err hidden>Use hexadecimal #rgb ou #rrggbb.</p>
    <button type="button" data-cp-swap>Trocar texto ↔ fundo</button>
    <div class="f1-contrast__sample" data-cp-sample>…</div>
    <span data-cp-ratio>15.60</span>
    <ul class="f1-badges">
      <li data-cp-badge="aa-normal"><span>AA normal</span><b>≥ 4.5</b></li>
      <li data-cp-badge="aa-large"><span>AA grande</span><b>≥ 3</b></li>
      <li data-cp-badge="aaa-normal"><span>AAA normal</span><b>≥ 7</b></li>
      <li data-cp-badge="aaa-large"><span>AAA grande</span><b>≥ 4.5</b></li>
    </ul>
    <p class="f1-status" role="status" aria-live="polite" data-cp-status></p>
  </section>
</div>
```

- **Obrigatórios:** `[data-pattern="color-palettes"]`, `[data-cp-preview]`, `[data-cp-scales]`, `[data-cp-semantic]`, `[data-cp-surfaces]`, os botões `[data-cp-theme]`, `[data-cp-fg]`, `[data-cp-bg]`, `[data-cp-fg-pick]`, `[data-cp-bg-pick]`, `[data-cp-fg-err]`, `[data-cp-bg-err]`, `[data-cp-swap]`, `[data-cp-sample]`, `[data-cp-ratio]`, `[data-cp-presets]` e os quatro `[data-cp-badge]`.
- **Opcionais:** dica `.f1-hint`, gradientes `.f1-grads`, títulos `.f1-sub__title`.

---

## 3. Comportamento

- **Funcionamento:** ao carregar, o script cria as três escalas (11 amostras cada) com `--c` (cor), `--t` (texto legível escolhido por contraste entre `#1c1714` e `#fffcf7`), cria semânticas e superfícies, lê a cor calculada das superfícies para escrever o hex, cria os cinco predefinidos e calcula o contraste inicial (15,38:1 para `#1c1714` sobre `#f3eee6`).
- **Estados:** prévia `data-theme="light|dark"` com `aria-pressed` no botão ativo; selo aprovado `.is-pass` («Passa») ou reprovado `.is-fail` («Falha»); hex inválido mostra `.f1-err` (antes `hidden`) e põe `aria-invalid="true"` no campo; predefinido correspondente ao par atual recebe `aria-pressed="true"`.
- **Eventos:** `click` nos botões de tema (`pressGroup`), `click` delegado na cerca para `[data-cp-copy]`, `input` e `blur` nos campos de texto, `input` nos seletores de cor, `click` em `[data-cp-swap]` e `click` delegado nos predefinidos.
- **Interações:** clicar numa amostra copia o hex (`navigator.clipboard` em contexto seguro, senão `textarea` + `execCommand("copy")`) e anuncia «Copiado #hex.» ou «Valor #hex.» se a cópia falhar; digitar hex de 3 ou 6 dígitos (com ou sem #) recalcula; hex inválido mantém o último valor válido; `blur` normaliza para `#rrggbb`; «Trocar» inverte texto e fundo; predefinido aplica o par.
- **Transições:** só transição de cor e o leve `translateY(-2px)` no hover da amostra (160 ms); os rótulos das superfícies são relidos em `requestAnimationFrame` depois da troca de tema.
- **Regras:** contraste = (L1 + 0,05) / (L2 + 0,05) com luminância relativa sRGB linearizada (WCAG 2.x); a razão exibida é truncada em duas casas e usa vírgula; limites AA normal ≥ 4,5, AA grande ≥ 3, AAA normal ≥ 7, AAA grande ≥ 4,5; a prévia escura é local ao palco e não troca o tema da página.
- **Exceções:** cópia indisponível cai no fallback e, se falhar, só mostra o valor; valor inválido não zera o resultado; cliques repetidos apenas recalculam.

---

## 4. Contrato Visual

- **Dimensões:** amostra com `min-height: 64px` e `padding: 6px`; passo a 0,74rem e hex a 0,7rem em mono.
- **Proporções:** 11 amostras por linha no desktop; até 900 px, `repeat(auto-fill, minmax(74px, 1fr))`, o que dá amostras de pelo menos 74 px e mantém o hex `#xxxxxx` inteiro.
- **Espaçamentos:** gap de 3 px entre amostras (4 px até 900 px); selos em grade `minmax(0,1fr) auto auto` com 8 px de coluna.
- **Posicionamento:** fluxo normal; nada posicionado fora do palco.
- **Tipografia:** `--f1-sans` nos rótulos, `--f1-mono` nos hex e na razão.
- **Cores:** tokens da prévia `--pv-bg`, `--pv-surface`, `--pv-surface-2`, `--pv-surface-3`, `--pv-ink`, `--pv-muted`, `--pv-line`, `--pv-ok`, `--pv-warn`, `--pv-bad`, `--pv-info` e fundos suaves, redefinidos por `.f1-preview[data-theme="dark"]`; escalas fixas no script (ex.: primária 500 `#c24b32`, secundária 500 `#2f7a6c`, neutra 950 `#1c1714`).
- **Bordas:** amostras com `border-radius: 7px`; superfícies e selos com raio local.
- **Sombras:** sem sombra relevante; a amostra sobe 2 px no hover.
- **Animações:** transição de cor e `transform` de 160 ms na amostra; sem animação de layout.
- **Foco:** `.f1 :focus-visible` com `outline: 2px solid var(--f1-accent)` e `outline-offset: 3px`.
- **Tokens locais comuns:** `--f1-ink`, `--f1-ink-soft`, `--f1-muted`, `--f1-surface`, `--f1-line`, `--f1-line-strong`, `--f1-accent`, `--f1-accent-ink`, `--f1-accent-soft`, `--f1-second`, `--f1-ok`, `--f1-bad`, `--f1-serif`, `--f1-sans`, `--f1-mono`, `--f1-r` (14px) e `--f1-ease` (`cubic-bezier(0.2, 0.7, 0.2, 1)`), todos com fallback literal; `html.is-dark` redefine os de cor.

---

## 5. Responsividade

- **Desktop:** 11 colunas por escala; verificador em duas colunas (controles | resultado).
- **Tablet:** até 900 px as escalas passam a `auto-fill` com mínimo de 74 px.
- **Mobile:** até 720 px o verificador empilha em uma coluna e os selos ficam em uma coluna; as amostras seguem o `auto-fill` de 74 px (2 por linha em 390 px), com hex inteiro.
- **Alterações de estrutura:** grade das amostras muda o número de colunas; grade do verificador e dos selos passa a uma coluna.
- **Comportamentos em telas menores:** grupos segmentados quebram linha; em `pointer: coarse`, `.f1-seg__btn`, `.f1-btn` e `.f1-preset` recebem `min-height: 44px`. Nenhum palco gera rolagem horizontal da página (QA mobile 390 px: `scrollWidth` = 390).

---

## 6. Acessibilidade

- **Semântica:** `button` para amostras, temas, predefinidos e troca; `input type="color"` e `input type="text"` com `label`; `section` nomeada para o verificador; listas `ul`.
- **ARIA:** `role="group"` com `aria-label` nos temas e predefinidos; `aria-pressed` atualizado; `aria-label` descritivo em cada amostra e seletor; `aria-invalid` e `aria-describedby` no erro; `role="status"` `aria-live="polite"`.
- **Teclado:** `Tab`/`Shift+Tab` percorrem amostras, campos e botões; `Enter`/`Space` acionam botões; campos e seletores usam o teclado nativo.
- **Foco:** `.f1 :focus-visible` mostra contorno de 2 px com afastamento de 3 px; a ordem de tabulação segue o DOM. Não há armadilha de foco (nenhum diálogo).
- **Leitores de tela:** o status anuncia a prévia aplicada, a cópia e «Contraste X:1 entre … . N de 4 critérios atendidos.»; os selos trazem o texto «Passa»/«Falha» por `::after`, além da cor.
- **Reduced motion:** o CSS (`@media (prefers-reduced-motion: reduce)`) reduz transições e animações de `.f1 *` para 0.01ms e remove o deslocamento de hover; o JS lê `matchMedia("(prefers-reduced-motion: reduce)")`. Nada específico no JS desta ficha.

---

## 7. Extração

- **Arquivos:** `foundation/styles/f1-foundation.css` e `foundation/scripts/f1-foundation.js` (o CSS é escopado por `[data-pattern]`, então pode ir inteiro) e o miolo `.f1` de `.pattern__stage` desta ficha.
- **Dependências:** zero dependência externa, zero bundler, zero `fetch()`, JS clássico sem módulos; funciona 100% em `file://`. As fontes são pilhas do sistema com fallback (Georgia, Segoe UI, Consolas).
- **Instalação:** colar o `<div class="f1 ...">` dentro de um elemento com `data-pattern="color-palettes"`; incluir `<link rel="stylesheet" href=".../f1-foundation.css">` e `<script defer src=".../f1-foundation.js">`. O script inicializa sozinho ao carregar.
- **Adaptação visual:** sobrescrever os tokens `--f1-*` (e os tokens próprios da ficha) em `[data-pattern="color-palettes"]`, sem editar a lógica.
- **O que não remover:** a cerca `data-pattern="color-palettes"`, os atributos `data-*` citados na seção 2, `aria-pressed` nos grupos segmentados e o `<p class="f1-status" role="status" aria-live="polite">`.
- **Variáveis personalizáveis:** `--pv-*` da prévia (fundo, superfícies, tinta, semânticas) e `--c`/`--t` por amostra; `--f1-*` comuns.
- **O que substituir:** as três escalas e seus nomes, semânticas, predefinidos e textos de exemplo.

---

## 8. Cuidados

- **Erros comuns:** esquecer `data-cp-copy` (a cópia deixa de funcionar); usar hex sem validar; arredondar a razão para cima e aprovar contraste reprovado.
- **Implementações incorretas:** trocar o tema da página inteira em vez da prévia local; indicar aprovação só por cor; usar `innerHTML` para montar amostras.
- **Comportamentos a preservar:** texto da amostra escolhido pelo maior contraste; último valor válido mantido em erro; razão truncada.
- **Limitações:** a cópia depende de permissão do navegador; em `file://` usa o fallback `execCommand`. As escalas são fixas no script, não geradas a partir de uma cor digitada.

---

## 9. REPRODUCTION CONTRACT

Um agente que implementar este componente a partir deste documento deve ser capaz de responder objetivamente às 10 perguntas abaixo antes de considerar a entrega pronta:

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   `[data-pattern="color-palettes"]`; obrigatórios `[data-cp-preview]`, `[data-cp-scales]`, `[data-cp-semantic]`, `[data-cp-surfaces]`, `[data-cp-theme]`, `[data-cp-fg]`, `[data-cp-bg]`, `[data-cp-fg-pick]`, `[data-cp-bg-pick]`, `[data-cp-fg-err]`, `[data-cp-bg-err]`, `[data-cp-swap]`, `[data-cp-sample]`, `[data-cp-ratio]`, `[data-cp-presets]`, `[data-cp-badge]`. As amostras recebem `data-cp-copy` ao serem criadas.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Prévia clara/escura: `data-theme` em `[data-cp-preview]` e `aria-pressed` nos botões. Selos: `.is-pass` ou `.is-fail`. Erro: `.f1-err` sem `hidden` e `aria-invalid="true"`. Predefinido ativo: `aria-pressed="true"`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique ou Enter/Space em tema → `data-theme`; clique numa amostra → copia o hex e anuncia; `input` em texto ou seletor → recalcula contraste, selos e predefinidos; `blur` → normaliza o hex; «Trocar» → inverte; predefinido → aplica o par.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animam cor e `transform` (160 ms, hover da amostra). Não mudam o tamanho das amostras nem a grade ao trocar tema ou valores.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS zera durações de transição/animação e o deslocamento de hover; o JS desta ficha não tem espera dependente de movimento.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   A página segue `html.is-dark` pelos tokens `--f1-*`. A prévia tem tema próprio por `data-theme`, com tokens `--pv-*`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `button`, `label`+`input`, `section` nomeada; `aria-pressed`, `aria-invalid`, `aria-describedby`, `role="group"`; Tab na ordem do DOM; status `aria-live="polite"` anuncia prévia, cópia e contraste.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Até 900 px as amostras usam `auto-fill` com mínimo 74 px (hex inteiro); até 720 px verificador e selos em uma coluna; touch com alvos de 44 px.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Hex inválido mantém o último valor válido e mostra erro; cópia bloqueada mostra só o valor; cliques repetidos só recalculam.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
   Copiar a cerca com o `.f1.f1-colors`, `f1-foundation.css` e `f1-foundation.js`. Deixar de fora o cabeçalho da ficha, `.notes`, trilho e barra de segmentos do Ateliê.
