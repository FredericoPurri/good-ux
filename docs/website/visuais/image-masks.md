# Image Masks & Transitions

## 1. Identificação
- **ID:** `image-masks`
- **Número:** `W3-06`
- **Segmento / Categoria:** `website` / `visuais` (Elementos Visuais Complementares)
- **Demo:** `website/visuais.html#image-masks`
- **Arquivos:** `website/styles/w3-visuais.css` · `website/scripts/w3-visuais.js`
- **Variações:** Máscaras de imagem (`im-masks`: arco, diagonal, orgânica), Transições de seção (`im-transitions`: onda SVG, corte diagonal, cartão sobreposto)

## 2. Estrutura
- Raiz `[data-pattern="image-masks"]` com abas `[data-variant-tabs]`.
- Painel `im-masks`: botões `[data-im-mask="arch"|"diagonal"|"organic"]` e contêiner `[data-im-art]` envolvendo ilustração SVG inline offline.
- Painel `im-transitions`: botões `[data-im-trans="wave"|"slant"|"overlap"]` controlando `[data-im-trans-panel]`.

## 3. Comportamento
- Clique em `[data-im-mask]` atualiza `aria-pressed` e `data-mask` em `[data-im-art]`, mudando o `clip-path` CSS.
- Clique em `[data-im-trans]` alterna `hidden` entre os 3 divisores de seção e anuncia em `[data-im-status]`.

## 4. Contrato Visual
- Tokens locais `--im-surface`, `--im-bg`, `--im-ink`, `--im-ink-2`, `--im-line`, `--im-accent`, `--im-band-dark`, `--im-band-light` com suporte a `html.is-dark`.
- Divisores SVG usam `fill="currentColor"` e `preserveAspectRatio="none"` para colar perfeitamente na cor da seção inferior.

## 5. Responsividade
- Em `<= 720px`, `.im-showcase` colapsa de 2 colunas para `1fr` mantendo `aspect-ratio: 4 / 3` na ilustração sem distorção ou overflow.

## 6. Acessibilidade
- Ilustração principal usa `<svg role="img" aria-label>`; divisores SVG decorativos usam `aria-hidden="true"`; grupos de seletores usam `role="group"` e `aria-pressed`; status em `role="status" aria-live="polite"`.

## 7. Extração
- Extrair `[data-pattern="image-masks"]` de `website/styles/w3-visuais.css`, IIFE `06. Image Masks & Section Transitions` de `website/scripts/w3-visuais.js` e o bloco de máscara ou divisor escolhido.

## 8. Cuidados
- Evitar `margin-top: -1px` sem testar subpixel; o divisor `.im-divider` mantém `background: var(--im-band-dark)` e `color: var(--im-band-light)` para eliminar frestas em qualquer zoom.

## 9. REPRODUCTION CONTRACT
1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Raiz `[data-pattern="image-masks"]`; atributos `[data-im-art]`, `[data-im-mask]`, `[data-im-trans]`, `[data-im-trans-panel]` e `[data-im-status]`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   `[data-im-art]` alterna `data-mask="arch"|"diagonal"|"organic"`; seletores alternam `aria-pressed="true"|"false"`; painéis de transição alternam `hidden`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique/Enter/Espaço em `[data-im-mask]` muda o recorte `clip-path` e anuncia; clique/Enter/Espaço em `[data-im-trans]` exibe o divisor correspondente e oculta os demais.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   `clip-path` e `border-radius` em `0.35s ease` dentro de `aspect-ratio: 4 / 3` fixo, sem alterar dimensões externas do bloco.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS aplica `transition: none` em `.im-art`; o JS faz troca instantânea de atributos sem animação.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--im-surface`, `--im-bg`, `--im-band-dark` e `--im-band-light` mudam em `html.is-dark`, e os divisores SVG acompanham automaticamente via `currentColor`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="group"`, `aria-pressed`, `<svg role="img" aria-label>` na ilustração, `aria-hidden="true"` nos divisores, `:focus-visible` de 2px e `role="status" aria-live="polite"`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.im-showcase` vira 1 coluna, chips fazem wrap com `min-height: 36px` e divisores SVG escalam para 100% da largura com 0px de overflow.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Reclicar no mesmo chip mantém o estado ativo de forma idempotente; todos os seletores verificam existência antes de mutar o DOM.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="image-masks"]` de `website/styles/w3-visuais.css`, IIFE `06. Image Masks & Section Transitions` de `website/scripts/w3-visuais.js` e o HTML dos painéis; omitir `00-base.css`, `00-shell.js` e `.pattern`.
