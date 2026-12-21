# Grids, Flex & Containers

## 1. Identificação

- **Nome:** Grids, Flex & Containers
- **ID / Escopo:** `layout-systems` (`[data-pattern="layout-systems"]`)
- **Categoria:** layouts
- **Segmento:** `foundation`
- **Descrição:** Moldura de página com breakpoints simulados (Mobile 390, Tablet 768, Desktop 1200), modos Grid 12 colunas, Flex e Auto-fit/minmax, alinhamento flex, sobreposição de colunas e redução proporcional quando o palco é menor que a moldura.
- **Objetivo:** Planejar a estrutura de página e ver como a grade colapsa conforme a largura do contêiner, não da janela.
- **Casos de utilização:**
  - Decidir entre grid, flex e auto-fit.
  - Conferir o colapso de colunas por breakpoint.
  - Demonstrar wrapper e container.
  - Quando **não** usar: para layouts de componente pequeno; usar espaçamento e fluxo simples.

---

## 2. Estrutura

- **Anatomia:** grupos de breakpoint `[data-ly-bp]`, modo `[data-ly-mode]`, caixa «Sobrepor colunas» `[data-ly-overlay]`; linha de alinhamento `[data-ly-align-row]` com `[data-ly-justify]`; `.f1-canvas-wrap` → `.f1-canvas-sizer` (criado pelo script) → moldura `[data-ly-canvas]` com `.f1-page`, barra com `[data-ly-canvas-label]`, corpo `[data-ly-body]`, sobreposição `.f1-overlay` (12 faixas) e áreas hero, conteúdo, lateral e cards A–D; status `[data-ly-status]`.
- **Hierarquia:** `.f1.f1-layout` → barras de controle + `.f1-canvas-wrap` → `.f1-canvas-sizer` → `[data-ly-canvas]` → `.f1-page` → `.f1-page__body`.
- **Relação:** `data-bp`, `data-mode`, `data-justify` e `data-overlay` ficam na moldura; `data-scale` registra a escala aplicada; `aria-pressed` nos botões.
- **HTML:** trecho mínimo do miolo de `.pattern__stage`:

```html
<div class="f1 f1-layout">
  <div class="f1-toolbar">
    <div class="f1-seg" role="group" aria-label="Breakpoint simulado">
      <button type="button" class="f1-seg__btn" data-ly-bp="mobile" aria-pressed="false">Mobile · 390</button>
      <button type="button" class="f1-seg__btn" data-ly-bp="tablet" aria-pressed="false">Tablet · 768</button>
      <button type="button" class="f1-seg__btn" data-ly-bp="desktop" aria-pressed="true">Desktop · 1200</button>
    </div>
    <div class="f1-seg" role="group" aria-label="Modo de layout">
      <button type="button" class="f1-seg__btn" data-ly-mode="grid" aria-pressed="true">Grid 12</button>
      <button type="button" class="f1-seg__btn" data-ly-mode="flex" aria-pressed="false">Flex</button>
      <button type="button" class="f1-seg__btn" data-ly-mode="auto" aria-pressed="false">Auto-fit</button>
    </div>
    <label class="f1-check"><input type="checkbox" data-ly-overlay checked> Sobrepor colunas</label>
  </div>
  <div class="f1-toolbar f1-toolbar--sub" data-ly-align-row>…start | center | space-between | end…</div>
  <div class="f1-canvas-wrap">
    <div class="f1-canvas" data-ly-canvas data-bp="desktop" data-mode="grid" data-justify="start" data-overlay="on">
      <div class="f1-page">…hero, conteúdo, lateral, cards A–D…</div>
    </div>
  </div>
  <p class="f1-status" role="status" aria-live="polite" data-ly-status></p>
</div>
```

- **Obrigatórios:** `[data-pattern="layout-systems"]`, `[data-ly-canvas]`, `[data-ly-bp]`, `[data-ly-mode]`, `[data-ly-justify]`, `[data-ly-align-row]`, `[data-ly-overlay]`, `[data-ly-canvas-label]`.
- **Opcionais:** sobreposição visual `.f1-overlay`, rótulo «wrapper · container 1120 px».

---

## 3. Comportamento

- **Funcionamento:** o script envolve a moldura em `.f1-canvas-sizer`. A moldura recebe a largura do breakpoint (390/768/1200) e, se o sizer for menor, `scale(disponível / alvo)`; a altura do sizer vira altura × escala. Colunas: < 600 px → 4, < 900 px → 8, senão 12.
- **Estados:** `data-bp="mobile|tablet|desktop"`, `data-mode="grid|flex|auto"`, `data-justify="start|center|between|end"`, `data-overlay="on|off"`; a linha de alinhamento fica `hidden` fora do modo flex; rótulo «W px · N col · escala X%» quando reduzida.
- **Eventos:** `click` nos grupos; `change` na caixa de sobreposição; `resize` da janela; `ResizeObserver` no sizer.
- **Interações:** trocar breakpoint muda a largura e recalcula após 360 ms (0 com movimento reduzido) e também na hora; trocar modo muda a disposição; alinhamento só aparece em flex; caixa liga/desliga a sobreposição.
- **Transições:** largura da moldura transiciona em 320 ms; `transform` também.
- **Regras:** a moldura é um contêiner de consulta (`container-type: inline-size`); abaixo de 600 px tudo ocupa a linha, entre 600 e 900 px a lateral vai para baixo.
- **Exceções:** sem `ResizeObserver`, `resize` da janela refaz o ajuste; movimento reduzido não espera os 360 ms.

---

## 4. Contrato Visual

- **Dimensões:** moldura de 390, 768 ou 1200 px; container de 1120 px.
- **Proporções:** grade de 12 colunas com hero 12, conteúdo 8, lateral 4 e 4 cards.
- **Espaçamentos:** gaps da grade locais.
- **Posicionamento:** sizer `relative` com `overflow: hidden`; moldura `absolute`, `top: 0`, centralizada, `transform-origin: top center`.
- **Tipografia:** `--f1-sans`, rótulos em `--f1-mono`.
- **Cores:** tokens `--f1-*`; faixas da sobreposição com tom do acento.
- **Bordas:** moldura com borda e raio locais.
- **Sombras:** nenhuma relevante.
- **Animações:** largura 320 ms e `transform`.
- **Foco:** `.f1 :focus-visible` com `outline: 2px solid var(--f1-accent)` e `outline-offset: 3px`.
- **Tokens locais comuns:** `--f1-ink`, `--f1-ink-soft`, `--f1-muted`, `--f1-surface`, `--f1-line`, `--f1-line-strong`, `--f1-accent`, `--f1-accent-ink`, `--f1-accent-soft`, `--f1-second`, `--f1-ok`, `--f1-bad`, `--f1-serif`, `--f1-sans`, `--f1-mono`, `--f1-r` (14px) e `--f1-ease` (`cubic-bezier(0.2, 0.7, 0.2, 1)`), todos com fallback literal; `html.is-dark` redefine os de cor.

---

## 5. Responsividade

- **Desktop:** moldura desktop reduzida por escala se o palco for menor que 1200 px.
- **Tablet:** tablet 768 px; 8 colunas.
- **Mobile:** mobile 390 px; 4 colunas; no palco estreito a moldura é reduzida por escala, sem rolagem horizontal.
- **Alterações de estrutura:** colapso por container query; linha de alinhamento aparece só em flex.
- **Comportamentos em telas menores:** grupos segmentados quebram linha; em `pointer: coarse`, `.f1-seg__btn`, `.f1-btn` e `.f1-preset` recebem `min-height: 44px`. Nenhum palco gera rolagem horizontal da página (QA mobile 390 px: `scrollWidth` = 390).

---

## 6. Acessibilidade

- **Semântica:** `button`, `input type="checkbox"` com `label`, `aside` para a lateral.
- **ARIA:** `role="group"` com `aria-label`; `aria-pressed`; sobreposição `aria-hidden`.
- **Teclado:** `Tab` percorre botões e caixa; `Enter`/`Space` acionam; `Space` alterna a caixa.
- **Foco:** `.f1 :focus-visible` mostra contorno de 2 px com afastamento de 3 px; a ordem de tabulação segue o DOM. Não há armadilha de foco (nenhum diálogo).
- **Leitores de tela:** status anuncia «Breakpoint · Modo · moldura com W px, grade de N colunas.» e o estado da sobreposição e do justify.
- **Reduced motion:** o CSS (`@media (prefers-reduced-motion: reduce)`) reduz transições e animações de `.f1 *` para 0.01ms e remove o deslocamento de hover; o JS lê `matchMedia("(prefers-reduced-motion: reduce)")`. JS usa espera 0 em vez de 360 ms; CSS zera transições.

---

## 7. Extração

- **Arquivos:** `foundation/styles/f1-foundation.css` e `foundation/scripts/f1-foundation.js` (o CSS é escopado por `[data-pattern]`, então pode ir inteiro) e o miolo `.f1` de `.pattern__stage` desta ficha.
- **Dependências:** zero dependência externa, zero bundler, zero `fetch()`, JS clássico sem módulos; funciona 100% em `file://`. As fontes são pilhas do sistema com fallback (Georgia, Segoe UI, Consolas).
- **Instalação:** colar o `<div class="f1 ...">` dentro de um elemento com `data-pattern="layout-systems"`; incluir `<link rel="stylesheet" href=".../f1-foundation.css">` e `<script defer src=".../f1-foundation.js">`. O script inicializa sozinho ao carregar.
- **Adaptação visual:** sobrescrever os tokens `--f1-*` (e os tokens próprios da ficha) em `[data-pattern="layout-systems"]`, sem editar a lógica.
- **O que não remover:** a cerca `data-pattern="layout-systems"`, os atributos `data-*` citados na seção 2, `aria-pressed` nos grupos segmentados e o `<p class="f1-status" role="status" aria-live="polite">`.
- **Variáveis personalizáveis:** `--f1-*`; escala guardada em `data-scale`.
- **O que substituir:** rótulos das áreas (Hero, Conteúdo, Lateral, Cards).

---

## 8. Cuidados

- **Erros comuns:** usar media queries da janela em vez de container queries na moldura simulada.
- **Implementações incorretas:** deixar a moldura maior que o palco sem escala, gerando corte.
- **Comportamentos a preservar:** escala proporcional com rótulo «escala X%»; contagem de colunas pela largura da moldura.
- **Limitações:** a simulação mostra a estrutura, não conteúdo real.

---

## 9. REPRODUCTION CONTRACT

Um agente que implementar este componente a partir deste documento deve ser capaz de responder objetivamente às 10 perguntas abaixo antes de considerar a entrega pronta:

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   `[data-pattern="layout-systems"]`; obrigatórios `[data-ly-canvas]`, `[data-ly-bp]`, `[data-ly-mode]`, `[data-ly-justify]`, `[data-ly-align-row]`, `[data-ly-overlay]`, `[data-ly-canvas-label]`. O script cria `.f1-canvas-sizer`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   `data-bp`, `data-mode`, `data-justify`, `data-overlay` na moldura; `aria-pressed` nos botões; `hidden` na linha de alinhamento fora do flex; `data-scale` com a escala.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique em breakpoint → `data-bp`, novo ajuste e anúncio após a transição; clique em modo → `data-mode`; alinhamento → `data-justify`; caixa → `data-overlay`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animam largura (320 ms) e `transform`. A altura do sizer acompanha a moldura escalada, sem salto.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS zera transições; JS não espera 360 ms.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--f1-*`; `html.is-dark` ajusta as faixas da sobreposição.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Botões e checkbox nativos; `role="group"`, `aria-pressed`; status `aria-live="polite"`; foco visível.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Moldura reduzida por escala quando o palco é menor; colapso por container query; touch com alvos de 44 px.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Redimensionar refaz o ajuste por `ResizeObserver` e `resize`; ausência de `ResizeObserver` não quebra.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
   Copiar a cerca com `.f1.f1-layout`, `f1-foundation.css` e `f1-foundation.js`; deixar de fora cabeçalho, `.notes` e shell.
