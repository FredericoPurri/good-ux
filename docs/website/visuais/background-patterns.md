# Background Patterns

## 1. Identificação
- **ID:** `background-patterns`
- **Número:** `W3-05`
- **Segmento / Categoria:** `website` / `visuais` (Elementos Visuais Complementares)
- **Demo:** `website/visuais.html#background-patterns`
- **Arquivos:** `website/styles/w3-visuais.css` · `website/scripts/w3-visuais.js`
- **Variações:** Geométricos CSS (`bp-geo`: grade, pontos, diagonais), Blobs SVG (`bp-blobs`), Gradiente mesh (`bp-mesh`)

## 2. Estrutura
- Raiz `[data-pattern="background-patterns"]` com abas `[data-variant-tabs]` e barra de controle com `<input type="range" min="15" max="100" value="65" data-bp-range>` e leitura `[data-bp-range-val]`.
- Painel `bp-geo` inclui seletor `[data-bp-geo="grid"|"dots"|"diag"]` e palco `[data-bp-geo-stage]`.
- Todos os palcos mantêm camada decorativa `aria-hidden="true"` com `pointer-events: none` atrás de uma placa de leitura `.bp-content`.

## 3. Comportamento
- Clique em `[data-bp-geo]` atualiza `aria-pressed` e `data-geo` no palco geométrico.
- Evento `input` em `[data-bp-range]` atualiza a custom property `--bp-intensity` (de `0.15` a `1.00`), o indicador `[data-bp-range-val]` e o status `[data-bp-status]`.

## 4. Contrato Visual
- Tokens locais `--bp-surface`, `--bp-bg`, `--bp-ink`, `--bp-ink-2`, `--bp-line`, `--bp-accent`, `--bp-pat-color`, `--bp-intensity`.
- A placa `.bp-content` usa fundo translúcido de alta opacidade (`rgba(255,255,255,0.82)` no claro, `rgba(27,24,21,0.84)` no escuro) garantindo contraste AA mesmo com intensidade 100%.

## 5. Responsividade
- Controles fazem wrap limpo em `<= 720px`, padding do palco reduz para `16px 14px` e o palco tem `overflow: hidden` para impedir vazamento de blobs.

## 6. Acessibilidade
- `<label for="bp-intensity-range">`, `role="group"` com `aria-label`, `aria-pressed` nos seletores geométricos, camadas decorativas com `aria-hidden="true"` e feedback em `role="status" aria-live="polite"`.

## 7. Extração
- Extrair `[data-pattern="background-patterns"]` de `website/styles/w3-visuais.css`, IIFE `05. Background Patterns` de `website/scripts/w3-visuais.js` e o `.bp-stage` desejado.

## 8. Cuidados
- Nunca posicionar texto direto sobre gradiente ou padrão forte sem placa de leitura ou verificação de contraste em ambos os temas.

## 9. REPRODUCTION CONTRACT
1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Raiz `[data-pattern="background-patterns"]`; atributos `[data-bp-geo-stage]`, `[data-bp-geo]`, `[data-bp-range]`, `[data-bp-range-val]` e `[data-bp-status]`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   `[data-bp-geo-stage]` alterna `data-geo="grid"|"dots"|"diag"`; botões alternam `aria-pressed="true"|"false"`; raiz recebe `--bp-intensity` inline entre `0.15` e `1.00`; abas alternam `aria-selected` e `hidden`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique/Enter/Espaço em `[data-bp-geo]` troca o padrão CSS; arrastar ou usar setas em `[data-bp-range]` dispara `input`, recalcula `--bp-intensity` e atualiza `[data-bp-range-val]` e `[data-bp-status]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Apenas `opacity` das camadas decorativas varia em resposta direta ao range; dimensões do palco e posição do texto nunca mudam (zero CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Por usar texturas estáticas controladas pelo usuário, não gera movimento automático e funciona de forma idêntica sob `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   `--bp-surface`, `--bp-ink`, `--bp-pat-color` e o fundo de `.bp-content` possuem fallback claro e override escuro em `html.is-dark`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<input type="range">` com `<label for>`, `role="group"`, `aria-pressed`, `aria-hidden="true"` em todas as camadas decorativas, `:focus-visible` de 2px e `role="status" aria-live="polite"`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.bp-controls` e `.bp-pills` quebram linha com `flex-wrap`, botões têm `min-height: 34px`, range tem `width: 130px` e `.bp-stage` aplica `overflow: hidden`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Valor inicial do range é sincronizado no carregamento (`syncIntensity()`); `Number(range.value) || 0` protege contra valores vazios.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="background-patterns"]` de `website/styles/w3-visuais.css`, IIFE `05. Background Patterns` de `website/scripts/w3-visuais.js` e o HTML de `.bp-stage` + controles; omitir `00-base.css`, `00-shell.js` e `.pattern`.
