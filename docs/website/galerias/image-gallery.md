# Image Galleries & Masonry Galleries (`W2-03`)

- **ID:** `image-gallery`
- **Segmento:** Website (`website`)
- **Categoria:** Carousels e Galerias (`galerias`)
- **Demonstração ao vivo:** `website/galerias.html#image-gallery`
- **Arquivos:** `website/styles/w2-galerias.css` · `website/scripts/w2-galerias.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Galeria em duas variações reais: grade uniforme com filtro por categoria + lightbox acessível e galeria Masonry responsiva com alturas variadas.
- **Quando usar:** Acervos visuais, catálogos de projeto e portfólios com ampliação detalhada sob demanda.
- **Quando evitar:** Não usar Masonry quando a ordem cronológica exata linha a linha for requisito obrigatório.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="image-gallery"]` → `.ig-stage` → `[data-variant-tabs]` + painéis `ig-grid` (`.ig-filters`, `.ig-grid` → `button[data-ig-open]`) e `ig-masonry` (`.ig-masonry` → `button[data-ig-open]`) + `.ig-lightbox[data-ig-lightbox]`.
- **Obrigatórios:** `data-ig-filter`, `data-ig-grid`, `data-ig-open`, `data-ig-cat`, `data-ig-title`, `data-ig-desc`, `data-ig-lightbox`, `data-ig-lb-close`, `data-ig-lb-prev`, `data-ig-lb-next`, `data-ig-lb-canvas`.
- **HTML mínimo:**

```html
<div data-pattern="image-gallery">
  <button type="button" data-ig-filter="arquitetura" aria-pressed="false">Arquitetura</button>
  <button type="button" data-ig-open data-ig-cat="arquitetura" data-ig-title="Pátio">...</button>
  <div class="ig-lightbox" data-ig-lightbox role="dialog" aria-modal="true" hidden>...</div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Filtros ocultam itens não correspondentes via `hidden` e anunciam a contagem; clicar em qualquer cartão visível (grade ou masonry) abre o lightbox clonando o SVG inline, permite navegar entre os itens visíveis do painel ativo e devolve o foco ao disparador ao fechar.
- **Estados:** Filtro ativo (`.is-active`, `aria-pressed="true"`); cartão oculto (`hidden`); lightbox aberto (`hidden = false`) ou fechado (`hidden = true`).
- **Eventos:** `click` nos filtros, nos botões `[data-ig-open]`, no backdrop/fechar `[data-ig-lb-close]` e em anterior/próxima; `keydown` (`Escape`, `ArrowLeft`, `ArrowRight`) quando o lightbox está aberto.

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="image-gallery"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--ig-bg: #fffdf9`, `--ig-surface: #f7f3ec`, `--ig-ink: #1c1714`, `--ig-muted: #6e6258`, `--ig-accent: #c85236`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` troca para `--ig-bg: #1d1a17`, `--ig-surface: #26221e`, `--ig-ink: #f4efe8`, `--ig-accent: #e06a4f`.

---

## 5. Movimento e performance

- **Animações:** `transform` (`translateY(-2px)`) e `border-color` em `180ms ease` no hover dos cartões; sem alteração de dimensões do grid.
- **Reduced motion:** CSS aplica `transition: none` em `.ig-item` e `.ig-tile`.

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** Cartões são `<button type="button">` focáveis; lightbox usa `role="dialog" aria-modal="true" aria-labelledby="ig-lb-title"`, foca o botão Fechar ao abrir e devolve o foco a `lastTrigger` ao fechar; `[data-ig-status]` anuncia contagens.

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** Em `<= 720px`, grade e masonry reduzem para 2 colunas; em `<= 440px`, 1 coluna; lightbox usa `width: min(760px, 100%)` com rolagem interna se necessário.

---

## 8. Casos de borda e extração

- **Casos de borda:** Filtrar antes de abrir o lightbox restringe `activeList` apenas aos itens visíveis; `Escape` com lightbox fechado não dispara efeitos.
- **Extração mínima:** Extrair bloco `03. IMAGE GALLERY & MASONRY + LIGHTBOX` de `website/styles/w2-galerias.css` e IIFE `03. Image Gallery` de `website/scripts/w2-galerias.js`; deixar de fora `00-base.css`, `00-shell.js` e `.pattern`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="image-gallery"]`; atributos obrigatórios: `data-ig-filter`, `data-ig-grid`, `data-ig-open`, `data-ig-cat`, `data-ig-title`, `data-ig-desc`, `data-ig-lightbox`, `data-ig-lb-close`, `data-ig-lb-prev`, `data-ig-lb-next`, `data-ig-lb-canvas`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Filtro ativo (`.is-active`, `aria-pressed="true"`); cartão oculto (`hidden`); lightbox aberto (`hidden = false`) ou fechado (`hidden = true`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` nos filtros, nos botões `[data-ig-open]`, no backdrop/fechar `[data-ig-lb-close]` e em anterior/próxima; `keydown` (`Escape`, `ArrowLeft`, `ArrowRight`) quando o lightbox está aberto.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   `transform` (`translateY(-2px)`) e `border-color` em `180ms ease` no hover dos cartões; sem alteração de dimensões do grid.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS aplica `transition: none` em `.ig-item` e `.ig-tile`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--ig-bg: #fffdf9`, `--ig-surface: #f7f3ec`, `--ig-ink: #1c1714`, `--ig-muted: #6e6258`, `--ig-accent: #c85236`. Escuro: `html.is-dark` troca para `--ig-bg: #1d1a17`, `--ig-surface: #26221e`, `--ig-ink: #f4efe8`, `--ig-accent: #e06a4f`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Cartões são `<button type="button">` focáveis; lightbox usa `role="dialog" aria-modal="true" aria-labelledby="ig-lb-title"`, foca o botão Fechar ao abrir e devolve o foco a `lastTrigger` ao fechar; `[data-ig-status]` anuncia contagens.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, grade e masonry reduzem para 2 colunas; em `<= 440px`, 1 coluna; lightbox usa `width: min(760px, 100%)` com rolagem interna se necessário.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Filtrar antes de abrir o lightbox restringe `activeList` apenas aos itens visíveis; `Escape` com lightbox fechado não dispara efeitos.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `03. IMAGE GALLERY & MASONRY + LIGHTBOX` de `website/styles/w2-galerias.css` e IIFE `03. Image Gallery` de `website/scripts/w2-galerias.js`; deixar de fora `00-base.css`, `00-shell.js` e `.pattern`.
