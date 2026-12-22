# Fullscreen Slider (`W2-02`)

- **ID:** `fullscreen-slider`
- **Segmento:** Website (`website`)
- **Categoria:** Carousels e Galerias (`galerias`)
- **Demonstração ao vivo:** `website/galerias.html#fullscreen-slider`
- **Arquivos:** `website/styles/w2-galerias.css` · `website/scripts/w2-galerias.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Slider em proporção cheia (16:9) com crossfade suave, contador `01 / 04`, legenda sobre scrim de alto contraste, miniaturas sincronizadas e modo expandido.
- **Quando usar:** Portfólios fotográficos, lançamentos visuais e ensaios onde uma cena ampla por vez conduz a atenção.
- **Quando evitar:** Não usar quando o usuário precisa comparar várias imagens lado a lado simultaneamente.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="fullscreen-slider"]` → `.fs-stage[data-fs-root]` → `.fs-viewport[data-fs-viewport]` (`.fs-topbar`, `.fs-slides` → `figure[data-fs-slide]`, setas) + `.fs-thumbs`.
- **Obrigatórios:** `data-fs-root`, `data-fs-viewport`, `data-fs-slide`, `data-fs-thumb`, `data-fs-prev`, `data-fs-next`, `data-fs-counter`, `data-fs-expand`, `data-fs-status`.
- **HTML mínimo:**

```html
<div data-pattern="fullscreen-slider">
  <div class="fs-stage" data-fs-root>
    <div class="fs-viewport" data-fs-viewport tabindex="0">
      <span data-fs-counter>01 / 04</span>
      <figure class="fs-slide is-active" data-fs-slide="0">...</figure>
    </div>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** A IIFE mantém o índice modular das cenas, alterna `.is-active` e `aria-hidden` nos slides, sincroniza miniaturas e contador, e permite expandir o palco em overlay fixo saindo por botão ou `Escape`.
- **Estados:** Slide ativo (`.is-active`, `aria-hidden="false"`) vs inativo (`aria-hidden="true"`); miniatura ativa (`.is-active`, `aria-current="true"`); palco expandido (`.is-expanded` em `[data-fs-root]` e `aria-pressed="true"` em `[data-fs-expand]`).
- **Eventos:** `click` em setas, miniaturas e `[data-fs-expand]`; `keydown` (`ArrowLeft`, `ArrowRight`, `Home`, `End`) no viewport e `Escape` global quando `.is-expanded` está ativo.

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="fullscreen-slider"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--fs-bg: #171513`, `--fs-surface: #f7f3ec`, `--fs-ink: #1c1714`, `--fs-accent: #c85236`, `--fs-scrim: linear-gradient(...)`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` ajusta `--fs-surface: #26221e`, `--fs-ink: #f4efe8`, `--fs-muted: #b4a99d` e `--fs-accent: #e06a4f`; o scrim escuro mantém contraste AA+ constante sobre a mídia.

---

## 5. Movimento e performance

- **Animações:** `opacity` em `420ms ease` entre camadas absolutas; proporção `aspect-ratio: 16 / 9` fixa evita qualquer CLS.
- **Reduced motion:** CSS aplica `transition: none` em `.fs-slide`; troca de cena passa a ser instantânea.

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** `role="region" aria-roledescription="carousel"`, `aria-hidden` nas cenas inativas, `aria-current` nas miniaturas, foco restaurado em `[data-fs-expand]` ao sair com `Escape` e anúncios em `[data-fs-status]`.

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** Em `<= 720px`, `aspect-ratio` ajusta para `4 / 3`, padding do scrim reduz para `30px 14px 14px` e miniaturas passam para grade de 2 colunas sem overflow.

---

## 8. Casos de borda e extração

- **Casos de borda:** `Escape` fora do modo expandido não interfere em outros elementos; navegação nos extremos faz loop modular seguro.
- **Extração mínima:** Extrair bloco `02. FULLSCREEN SLIDER` de `website/styles/w2-galerias.css` e IIFE `02. Fullscreen Slider` de `website/scripts/w2-galerias.js`; deixar de fora `00-base.css`, `00-shell.js` e `.pattern`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="fullscreen-slider"]`; atributos obrigatórios: `data-fs-root`, `data-fs-viewport`, `data-fs-slide`, `data-fs-thumb`, `data-fs-prev`, `data-fs-next`, `data-fs-counter`, `data-fs-expand`, `data-fs-status`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Slide ativo (`.is-active`, `aria-hidden="false"`) vs inativo (`aria-hidden="true"`); miniatura ativa (`.is-active`, `aria-current="true"`); palco expandido (`.is-expanded` em `[data-fs-root]` e `aria-pressed="true"` em `[data-fs-expand]`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em setas, miniaturas e `[data-fs-expand]`; `keydown` (`ArrowLeft`, `ArrowRight`, `Home`, `End`) no viewport e `Escape` global quando `.is-expanded` está ativo.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   `opacity` em `420ms ease` entre camadas absolutas; proporção `aspect-ratio: 16 / 9` fixa evita qualquer CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS aplica `transition: none` em `.fs-slide`; troca de cena passa a ser instantânea.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--fs-bg: #171513`, `--fs-surface: #f7f3ec`, `--fs-ink: #1c1714`, `--fs-accent: #c85236`, `--fs-scrim: linear-gradient(...)`. Escuro: `html.is-dark` ajusta `--fs-surface: #26221e`, `--fs-ink: #f4efe8`, `--fs-muted: #b4a99d` e `--fs-accent: #e06a4f`; o scrim escuro mantém contraste AA+ constante sobre a mídia.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="region" aria-roledescription="carousel"`, `aria-hidden` nas cenas inativas, `aria-current` nas miniaturas, foco restaurado em `[data-fs-expand]` ao sair com `Escape` e anúncios em `[data-fs-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, `aspect-ratio` ajusta para `4 / 3`, padding do scrim reduz para `30px 14px 14px` e miniaturas passam para grade de 2 colunas sem overflow.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   `Escape` fora do modo expandido não interfere em outros elementos; navegação nos extremos faz loop modular seguro.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `02. FULLSCREEN SLIDER` de `website/styles/w2-galerias.css` e IIFE `02. Fullscreen Slider` de `website/scripts/w2-galerias.js`; deixar de fora `00-base.css`, `00-shell.js` e `.pattern`.
