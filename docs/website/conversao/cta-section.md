# CTA Section

## 1. Identificação
- **ID:** `cta-section`
- **Número:** `W3-01`
- **Segmento / Categoria:** `website` / `conversao` (Conversão e Comunicação)
- **Demo:** `website/conversao.html#cta-section`
- **Arquivos:** `website/styles/w3-conversao.css` · `website/scripts/w3-conversao.js`
- **Variações:** Centrado de alto contraste (`cta-center`), Cartão promocional (`cta-promo`), Dividido com garantias (`cta-split`)

## 2. Estrutura
- Raiz `<section class="pattern" id="cta-section" data-pattern="cta-section" data-category="conversao">`.
- Abas `[data-variant-tabs]` alternando `[data-variant-panel="cta-center"|"cta-promo"|"cta-split"]`.
- Cada painel contém `.cta-box` (`.cta-box--center`, `.cta-box--promo` com `.cta-promo-card`, ou `.cta-box--split` com lista `.cta-guarantees`), botões `[data-cta-action]` e região viva `[data-cta-status]`.

## 3. Comportamento
- A troca de abas é gerida por `00-shell.js` via `aria-selected` e `hidden`.
- A IIFE `01. CTA Section` escuta `click` em `[data-cta-action]` e anuncia em `[data-cta-status]` a ação selecionada sem navegar nem recarregar a página.

## 4. Contrato Visual
- Escopo total em `[data-pattern="cta-section"]` com tokens locais e fallback: `--cta-bg`, `--cta-surface`, `--cta-ink`, `--cta-ink-2`, `--cta-line`, `--cta-accent`, `--cta-accent-hover`, `--cta-dark-bg`, `--cta-dark-ink`, `--cta-dark-muted`, `--cta-badge-bg`.
- Variação centrada mantém fundo escuro de alto contraste nos dois temas; variações promocional e dividida adaptam superfície via `html.is-dark`.

## 5. Responsividade
- Em `<= 720px`, `.cta-box--promo` e `.cta-box--split` colapsam para `1fr`, padding reduz para `20px 16px` e `.cta-btn` assume `width: 100%` com `min-height: 42px`, sem overflow horizontal.

## 6. Acessibilidade
- Botões nativos `<button type="button">`, foco visível de `2px solid var(--cta-accent)`, lista semântica `<ul>` nas garantias, ícones decorativos com `aria-hidden="true"` e feedback em `role="status" aria-live="polite"`.

## 7. Extração
- Copiar o bloco `.cta-box` desejado, as regras sob `[data-pattern="cta-section"]` de `website/styles/w3-conversao.css` e a IIFE `01. CTA Section` de `website/scripts/w3-conversao.js`.

## 8. Cuidados
- Manter apenas 1 CTA primário (`.cta-btn--primary`) por seção para não diluir hierarquia visual; não usar `<a href="#">` sem destino real quando a ação for botão.

## 9. REPRODUCTION CONTRACT
1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="cta-section"]`; atributos obrigatórios para o script: `[data-cta-action]` nos botões interativos e `[data-cta-status]` na região viva de retorno.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Troca de variação via `aria-selected="true"|"false"` nas abas `[data-variant-target]` e atributo `hidden` nos painéis `[data-variant-panel]`; botões possuem estados `:hover` e `:focus-visible`; texto de `[data-cta-status]` registra a última ação acionada.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique ou Enter/Espaço em `[data-variant-target]` alterna o painel visível; clique ou Enter/Espaço em `[data-cta-action]` lê `data-cta-action` e atualiza `textContent` de `[data-cta-status]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Apenas `transform`, `background-color` e `border-color` em `0.16s ease` nos botões; largura, altura e fluxo do contêiner nunca mudam no hover (zero CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS zera `transition: none` e remove `transform: translateY(-1px)` no hover; o JS não dispara animações e apenas atualiza o texto de status instantaneamente.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   No claro usa `--cta-surface: #ffffff`, `--cta-ink: #1c1714` e `--cta-accent: #c74a30`; em `html.is-dark` troca para `--cta-surface: #24201c`, `--cta-ink: #f4efe8` e `--cta-accent: #e06a4f`, todos com fallback local independente de `00-base.css`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="tablist"`/`role="tab"`/`aria-selected`, `<button type="button">`, `<ul>` para garantias, `aria-hidden="true"` em marcadores visuais, `:focus-visible` de 2px e `role="status" aria-live="polite"` em `[data-cta-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Grades de 2 colunas viram 1 coluna (`grid-template-columns: 1fr`), padding reduz para `20px 16px` e os botões expandem para `width: 100%` com `min-height: 42px`, garantindo alvo touch confortável e 0px de overflow.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Cliques repetidos no mesmo CTA apenas reescrevem o texto de status sem duplicar listeners; ausência de `[data-cta-status]` é protegida por guarda `if (status)`.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="cta-section"]` de `website/styles/w3-conversao.css`, a IIFE `01. CTA Section` de `website/scripts/w3-conversao.js` e o HTML interno de `.cta-shell`; deixar de fora `00-base.css`, `00-shell.js` e a moldura `.pattern`.
