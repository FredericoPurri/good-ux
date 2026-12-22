# Image, Product, Content & Testimonial Carousels (`W2-01`)

- **ID:** `carousel-showcase`
- **Segmento:** Website (`website`)
- **Categoria:** Carousels e Galerias (`galerias`)
- **Demonstração ao vivo:** `website/galerias.html#carousel-showcase`
- **Arquivos:** `website/styles/w2-galerias.css` · `website/scripts/w2-galerias.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Carrossel multi-modo (Imagem, Produto e Depoimento) com setas, indicadores clicáveis, autoplay com pausa obrigatória, arraste por ponteiro e navegação em loop infinito.
- **Quando usar:** Vitrines sequenciais onde o leitor navega por coleções visuais, cartões de produto ou depoimentos mantendo controle total do ritmo.
- **Quando evitar:** Não usar para avisos críticos que exigem leitura simultânea nem para listas longas onde uma grade filtrável seria mais direta.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="carousel-showcase"]` → `.cs-stage` → `.cs-toolbar` + `.cs-shell` (`[data-cs-viewport]` → `[data-cs-track]` → `article[data-cs-slide]`) + `.cs-nav`.
- **Obrigatórios:** `data-cs-viewport`, `data-cs-track`, `data-cs-slide`, `data-cs-prev`, `data-cs-next`, `data-cs-dot`, `data-cs-play`, `data-cs-loop`, `data-cs-mode`, `data-cs-panel`.
- **HTML mínimo:**

```html
<div data-pattern="carousel-showcase">
  <div class="cs-viewport" data-cs-viewport tabindex="0">
    <div class="cs-track" data-cs-track>
      <article class="cs-slide" data-cs-slide="0">...</article>
    </div>
  </div>
  <button type="button" data-cs-prev aria-label="Slide anterior">←</button>
  <button type="button" data-cs-next aria-label="Próximo slide">→</button>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** A IIFE controla o índice ativo, desloca `[data-cs-track]` via `translate3d(-index * 100%, 0, 0)`, sincroniza dots (`aria-current`), contador, loop modular, arraste por ponteiro (limiar 40px) e alternância de painéis `[data-cs-panel]`.
- **Estados:** Slide ativo (`aria-current="true"` no dot); `.is-dragging` no viewport durante arraste; `.is-on` e `aria-pressed="true"|"false"` em `[data-cs-play]` e `[data-cs-loop]`; `.is-active` + `aria-pressed` no modo selecionado; `disabled` nas setas quando loop está desligado nos extremos.
- **Eventos:** `click` em setas, dots, modos, play e loop; `keydown` (`ArrowLeft`, `ArrowRight`, `Home`, `End`) no viewport; `pointerdown`/`pointermove`/`pointerup`/`pointercancel` no viewport; `mouseenter`/`mouseleave`/`focusin`/`focusout` em `[data-cs-region]` pausando o autoplay.

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="carousel-showcase"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--cs-bg: #fffdf9`, `--cs-surface: #f7f3ec`, `--cs-ink: #1c1714`, `--cs-muted: #6e6258`, `--cs-accent: #c85236`, `--cs-accent-ink: #fffdf9`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` sobrescreve para `--cs-bg: #1d1a17`, `--cs-surface: #26221e`, `--cs-ink: #f4efe8`, `--cs-muted: #b4a99d`, `--cs-accent: #e06a4f`.

---

## 5. Movimento e performance

- **Animações:** `transform` em `360ms cubic-bezier(0.22, 1, 0.36, 1)` no trilho e `width`/`background-color` em `200ms` nos indicadores; largura do palco e altura do cabeçalho não sofrem CLS.
- **Reduced motion:** CSS remove transições com `transition: none`; JS detecta `prefers-reduced-motion: reduce` na inicialização e inicia o autoplay pausado (`autoplayOn = false`).

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** `role="region" aria-roledescription="carousel"`, slides com `role="group" aria-roledescription="slide"`, indicadores com `aria-current`, foco visível de 2px e região viva `[data-cs-status]` (`role="status" aria-live="polite"`).

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** Em `<= 720px`, padding do slide reduz para `12px`, cartão de produto passa para 1 coluna e `touch-action: pan-y` preserva rolagem vertical da página durante swipe horizontal.

---

## 8. Casos de borda e extração

- **Casos de borda:** Arraste curto (< 40px) retorna ao slide atual; `pointercancel` encerra o arraste sem travar `.is-dragging`; quando loop está off e autoplay atinge o último slide, o timer para automaticamente.
- **Extração mínima:** Extrair bloco `01. CAROUSEL SHOWCASE` de `website/styles/w2-galerias.css` e IIFE `01. Carousel Showcase` de `website/scripts/w2-galerias.js`; deixar de fora `00-base.css`, `00-shell.js` e a casca `.pattern`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="carousel-showcase"]`; atributos obrigatórios: `data-cs-viewport`, `data-cs-track`, `data-cs-slide`, `data-cs-prev`, `data-cs-next`, `data-cs-dot`, `data-cs-play`, `data-cs-loop`, `data-cs-mode`, `data-cs-panel`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Slide ativo (`aria-current="true"` no dot); `.is-dragging` no viewport durante arraste; `.is-on` e `aria-pressed="true"|"false"` em `[data-cs-play]` e `[data-cs-loop]`; `.is-active` + `aria-pressed` no modo selecionado; `disabled` nas setas quando loop está desligado nos extremos.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em setas, dots, modos, play e loop; `keydown` (`ArrowLeft`, `ArrowRight`, `Home`, `End`) no viewport; `pointerdown`/`pointermove`/`pointerup`/`pointercancel` no viewport; `mouseenter`/`mouseleave`/`focusin`/`focusout` em `[data-cs-region]` pausando o autoplay.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   `transform` em `360ms cubic-bezier(0.22, 1, 0.36, 1)` no trilho e `width`/`background-color` em `200ms` nos indicadores; largura do palco e altura do cabeçalho não sofrem CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS remove transições com `transition: none`; JS detecta `prefers-reduced-motion: reduce` na inicialização e inicia o autoplay pausado (`autoplayOn = false`).
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--cs-bg: #fffdf9`, `--cs-surface: #f7f3ec`, `--cs-ink: #1c1714`, `--cs-muted: #6e6258`, `--cs-accent: #c85236`, `--cs-accent-ink: #fffdf9`. Escuro: `html.is-dark` sobrescreve para `--cs-bg: #1d1a17`, `--cs-surface: #26221e`, `--cs-ink: #f4efe8`, `--cs-muted: #b4a99d`, `--cs-accent: #e06a4f`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="region" aria-roledescription="carousel"`, slides com `role="group" aria-roledescription="slide"`, indicadores com `aria-current`, foco visível de 2px e região viva `[data-cs-status]` (`role="status" aria-live="polite"`).
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, padding do slide reduz para `12px`, cartão de produto passa para 1 coluna e `touch-action: pan-y` preserva rolagem vertical da página durante swipe horizontal.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Arraste curto (< 40px) retorna ao slide atual; `pointercancel` encerra o arraste sem travar `.is-dragging`; quando loop está off e autoplay atinge o último slide, o timer para automaticamente.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `01. CAROUSEL SHOWCASE` de `website/styles/w2-galerias.css` e IIFE `01. Carousel Showcase` de `website/scripts/w2-galerias.js`; deixar de fora `00-base.css`, `00-shell.js` e a casca `.pattern`.
