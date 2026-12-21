# Espaçamento & Dimensões

## 1. Identificação

- **Nome:** Espaçamento & Dimensões
- **ID / Escopo:** `spacing-dimensions` (`[data-pattern="spacing-dimensions"]`)
- **Categoria:** espacamento
- **Segmento:** `foundation`
- **Descrição:** Escala de espaçamento baseada em 4 ou 8 px (space-1 a space-8), com densidade Compacto, Padrão e Amplo, um cartão de demonstração com medidas reais lidas do estilo calculado e exemplos de `min-width` e `max-width`.
- **Objetivo:** Fixar o ritmo de espaçamento e comparar densidades sem perder a mesma escala de tokens.
- **Casos de utilização:**
  - Definir tokens de espaçamento de um produto.
  - Comparar densidade de tabela compacta e página editorial.
  - Conferir padding, margem e gap reais de um cartão.
  - Quando **não** usar: para posicionamento fino fora da escala (valores soltos como 7 px ou 13 px quebram o alinhamento).

---

## 2. Estrutura

- **Anatomia:** grupos «Densidade» (`[data-sp-density]`) e «Base da escala» (`[data-sp-base]`); escala `[data-sp-scale]` com 8 itens (barra, valor, nome); demonstração `[data-sp-demo]` com caixa de margem, cartão `[data-sp-card]`, etiquetas de margem e padding e lista `.f1-measures` (padding, margin, gap, largura, altura, botão); bloco `.f1-dims` com `min-width: 12rem` e `max-width: 32rem`; status `[data-sp-status]`.
- **Hierarquia:** `.f1.f1-space` → `.f1-toolbar` + `[data-sp-scale]` + `[data-sp-demo]` → `.f1-demo__margin` → `[data-sp-card]` + `.f1-dims` + status.
- **Relação:** `data-density` e `data-base` em `.f1-space` definem `--sp-density` e `--sp-base`; `data-density` também vai para `[data-sp-demo]`; `aria-pressed` marca os botões ativos; as medidas são escritas em `[data-sp-m-*]`.
- **HTML:** trecho mínimo do miolo de `.pattern__stage`:

```html
<div class="f1 f1-space">
  <div class="f1-toolbar">
    <div class="f1-seg" role="group" aria-label="Densidade">
      <button type="button" class="f1-seg__btn" data-sp-density="compact" aria-pressed="false">Compacto</button>
      <button type="button" class="f1-seg__btn" data-sp-density="default" aria-pressed="true">Padrão</button>
      <button type="button" class="f1-seg__btn" data-sp-density="roomy" aria-pressed="false">Amplo</button>
    </div>
    <div class="f1-seg" role="group" aria-label="Base da escala">
      <button type="button" class="f1-seg__btn" data-sp-base="4" aria-pressed="true">Base 4 px</button>
      <button type="button" class="f1-seg__btn" data-sp-base="8" aria-pressed="false">Base 8 px</button>
    </div>
  </div>
  <ol class="f1-scale" data-sp-scale aria-label="Escala de espaçamento"></ol>
  <div class="f1-demo" data-sp-demo data-density="default">
    <div class="f1-demo__margin">
      <article class="f1-card" data-sp-card>… <dl class="f1-measures">…data-sp-m-pad2, data-sp-m-margin2, data-sp-m-gap, data-sp-m-w, data-sp-m-h, data-sp-m-btn…</dl></article>
    </div>
  </div>
  <div class="f1-dims">…min-width: 12rem · max-width: 32rem…</div>
  <p class="f1-status" role="status" aria-live="polite" data-sp-status></p>
</div>
```

- **Obrigatórios:** `[data-pattern="spacing-dimensions"]`, `.f1-space`, `[data-sp-scale]`, `[data-sp-demo]`, `[data-sp-card]`, `.f1-demo__margin`, botões `[data-sp-density]` e `[data-sp-base]`, e os alvos `[data-sp-m-pad]`, `[data-sp-m-pad2]`, `[data-sp-m-margin]`, `[data-sp-m-margin2]`, `[data-sp-m-gap]`, `[data-sp-m-w]`, `[data-sp-m-h]`, `[data-sp-m-btn]`.
- **Opcionais:** etiquetas `.f1-demo__tag`, bloco `.f1-dims`, botões de exemplo do cartão.

---

## 3. Comportamento

- **Funcionamento:** o script cria os 8 itens da escala. Valor de space-n = base × n × multiplicador de densidade (Compacto 0,75, Padrão 1, Amplo 1,35). Depois de cada troca mede o cartão: padding e margem por `getComputedStyle`, gap por `rowGap`, largura, altura e altura do botão por `getBoundingClientRect`.
- **Estados:** `data-density="compact|default|roomy"` e `data-base="4|8"`; `aria-pressed="true"` no botão escolhido de cada grupo.
- **Eventos:** `click` nos botões (via `pressGroup`); `resize` da janela remede.
- **Interações:** escolher densidade ou base repinta a escala, aplica os atributos, mede na hora e mede de novo após 280 ms (0 ms com movimento reduzido), quando a transição terminou.
- **Transições:** padding e margem transitam em 240 ms; a segunda medição espera esse tempo.
- **Regras:** medidas exibidas vêm do estilo calculado, não de valores fixos; valores formatados com vírgula decimal.
- **Exceções:** redimensionar remede; movimento reduzido mede sem espera.

---

## 4. Contrato Visual

- **Dimensões:** escala de 8 passos; base 4 px (padrão) ou 8 px.
- **Proporções:** barras proporcionais ao valor (`--w`).
- **Espaçamentos:** o próprio objeto da ficha: padding do cartão, margem externa e gap entre blocos.
- **Posicionamento:** etiquetas de medida sobre a caixa de margem e o cartão.
- **Tipografia:** `--f1-sans` e `--f1-mono` nas medidas.
- **Cores:** tokens `--f1-*`; `--sp-base` e `--sp-density` controlam a escala.
- **Bordas:** cartão com borda e raio locais.
- **Sombras:** cartão com sombra; no escuro `0 10px 26px rgba(0,0,0,.35)`.
- **Animações:** padding e margin em 240 ms.
- **Foco:** `.f1 :focus-visible` com `outline: 2px solid var(--f1-accent)` e `outline-offset: 3px`.
- **Tokens locais comuns:** `--f1-ink`, `--f1-ink-soft`, `--f1-muted`, `--f1-surface`, `--f1-line`, `--f1-line-strong`, `--f1-accent`, `--f1-accent-ink`, `--f1-accent-soft`, `--f1-second`, `--f1-ok`, `--f1-bad`, `--f1-serif`, `--f1-sans`, `--f1-mono`, `--f1-r` (14px) e `--f1-ease` (`cubic-bezier(0.2, 0.7, 0.2, 1)`), todos com fallback literal; `html.is-dark` redefine os de cor.

---

## 5. Responsividade

- **Desktop:** escala em 8 colunas.
- **Tablet:** escala acompanha a largura disponível.
- **Mobile:** até 720 px a escala passa a 4 colunas com `row-gap: 14px`.
- **Alterações de estrutura:** grade da escala de 8 para 4 colunas.
- **Comportamentos em telas menores:** grupos segmentados quebram linha; em `pointer: coarse`, `.f1-seg__btn`, `.f1-btn` e `.f1-preset` recebem `min-height: 44px`. Nenhum palco gera rolagem horizontal da página (QA mobile 390 px: `scrollWidth` = 390).

---

## 6. Acessibilidade

- **Semântica:** `button` nos grupos, `ol` para a escala, `article` para o cartão, `dl` para medidas.
- **ARIA:** `role="group"` com `aria-label`; `aria-pressed`; escala com `aria-label`; barras `aria-hidden`.
- **Teclado:** `Tab`/`Shift+Tab` entre botões; `Enter`/`Space` acionam.
- **Foco:** `.f1 :focus-visible` mostra contorno de 2 px com afastamento de 3 px; a ordem de tabulação segue o DOM. Não há armadilha de foco (nenhum diálogo).
- **Leitores de tela:** status anuncia «Densidade X · base N px.»
- **Reduced motion:** o CSS (`@media (prefers-reduced-motion: reduce)`) reduz transições e animações de `.f1 *` para 0.01ms e remove o deslocamento de hover; o JS lê `matchMedia("(prefers-reduced-motion: reduce)")`. o JS mede sem esperar os 280 ms quando a preferência está ativa.

---

## 7. Extração

- **Arquivos:** `foundation/styles/f1-foundation.css` e `foundation/scripts/f1-foundation.js` (o CSS é escopado por `[data-pattern]`, então pode ir inteiro) e o miolo `.f1` de `.pattern__stage` desta ficha.
- **Dependências:** zero dependência externa, zero bundler, zero `fetch()`, JS clássico sem módulos; funciona 100% em `file://`. As fontes são pilhas do sistema com fallback (Georgia, Segoe UI, Consolas).
- **Instalação:** colar o `<div class="f1 ...">` dentro de um elemento com `data-pattern="spacing-dimensions"`; incluir `<link rel="stylesheet" href=".../f1-foundation.css">` e `<script defer src=".../f1-foundation.js">`. O script inicializa sozinho ao carregar.
- **Adaptação visual:** sobrescrever os tokens `--f1-*` (e os tokens próprios da ficha) em `[data-pattern="spacing-dimensions"]`, sem editar a lógica.
- **O que não remover:** a cerca `data-pattern="spacing-dimensions"`, os atributos `data-*` citados na seção 2, `aria-pressed` nos grupos segmentados e o `<p class="f1-status" role="status" aria-live="polite">`.
- **Variáveis personalizáveis:** `--sp-base` (4px/8px) e `--sp-density` (0.75/1/1.35), além de `--f1-*`.
- **O que substituir:** textos do cartão («Pedido 4821», «Lente oftálmica») e botões de exemplo.

---

## 8. Cuidados

- **Erros comuns:** medir antes do fim da transição e mostrar valor antigo; usar valores fora da escala.
- **Implementações incorretas:** escrever medidas fixas no HTML em vez de ler o estilo calculado.
- **Comportamentos a preservar:** dupla medição (imediata e após a transição); multiplicadores de densidade.
- **Limitações:** medidas arredondadas em px; a altura do cartão depende do conteúdo e da largura.

---

## 9. REPRODUCTION CONTRACT

Um agente que implementar este componente a partir deste documento deve ser capaz de responder objetivamente às 10 perguntas abaixo antes de considerar a entrega pronta:

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   `[data-pattern="spacing-dimensions"]`; obrigatórios `.f1-space`, `[data-sp-scale]`, `[data-sp-demo]`, `[data-sp-card]`, `.f1-demo__margin`, `[data-sp-density]`, `[data-sp-base]` e os `[data-sp-m-*]`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Densidade em `data-density="compact|default|roomy"`, base em `data-base="4|8"`, botão ativo com `aria-pressed="true"`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique ou Enter/Space num botão → marca `aria-pressed`, grava `data-density`/`data-base`, repinta a escala e mede; `resize` → remede.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animam `padding` e `margin` (240 ms). A grade da escala não muda de colunas ao trocar densidade.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS zera transições; JS mede com espera 0 em vez de 280 ms.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--f1-*`; `html.is-dark` ajusta a sombra do cartão e a cor da etiqueta de margem.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `button`, `ol`, `dl`; `role="group"`, `aria-pressed`; status `aria-live="polite"`; foco visível.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Até 720 px escala em 4 colunas; touch com alvos de 44 px; sem overflow horizontal.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Redimensionar durante a transição é tratado pela nova medição; movimento reduzido não deixa medida antiga.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
   Copiar a cerca com `.f1.f1-space`, `f1-foundation.css` e `f1-foundation.js`; deixar de fora cabeçalho, `.notes` e shell.
