# Before and After Gallery (`W2-04`)

- **ID:** `before-after`
- **Segmento:** Website (`website`)
- **Categoria:** Carousels e Galerias (`galerias`)
- **Demonstração ao vivo:** `website/galerias.html#before-after`
- **Arquivos:** `website/styles/w2-galerias.css` · `website/scripts/w2-galerias.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Comparador visual antes/depois com recorte por `clip-path` controlado por arraste de ponteiro, teclado (`role="slider"`) e atalhos rápidos.
- **Quando usar:** Demonstrações de redesign, restauração, tratamento de imagem ou evolução de interface.
- **Quando evitar:** Não usar para comparar mais de duas versões ao mesmo tempo ou conteúdo puramente textual longo.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="before-after"]` → `.ba-stage-wrap` → `.ba-toolbar` (`.ba-presets`, `[data-ba-readout]`) + `.ba-stage[data-ba-stage]` (`.ba-layer--before`, `.ba-layer--after`, `.ba-divider`, `button[data-ba-handle]`).
- **Obrigatórios:** `data-ba-stage`, `data-ba-handle`, `role="slider"`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow`, `data-ba-preset`, `data-ba-readout`, `data-ba-status`.
- **HTML mínimo:**

```html
<div data-pattern="before-after">
  <div class="ba-stage" data-ba-stage style="--ba-pos: 50%">
    <div class="ba-layer ba-layer--before">...</div>
    <div class="ba-layer ba-layer--after">...</div>
    <button type="button" class="ba-handle" data-ba-handle role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">↔</button>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Qualquer movimento de ponteiro no palco ou tecla na alça recalcula a porcentagem `0..100`, escreve `--ba-pos` em `[data-ba-stage]`, atualiza `aria-valuenow`/`aria-valuetext`, sincroniza atalhos e anuncia em `[data-ba-status]`.
- **Estados:** Posição contínua `--ba-pos` (`0%` a `100%`); botão preset correspondente recebe `.is-active`.
- **Eventos:** `pointerdown`/`pointermove`/`pointerup`/`pointercancel` em `[data-ba-stage]`; `keydown` (`ArrowLeft`/`ArrowRight` ±5%, `Shift+Arrow` ±1%, `Home` 0%, `End` 100%) em `[data-ba-handle]`; `click` nos presets.

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="before-after"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--ba-bg: #fffdf9`, `--ba-surface: #f7f3ec`, `--ba-ink: #1c1714`, `--ba-accent: #c85236`, `--ba-pos: 50%`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` ajusta `--ba-bg: #1d1a17`, `--ba-surface: #26221e`, `--ba-ink: #f4efe8`, `--ba-accent: #e06a4f`.

---

## 5. Movimento e performance

- **Animações:** Atualização direta via `clip-path: inset(0 calc(100% - var(--ba-pos)) 0 0)` e `left: var(--ba-pos)` sem reflow nem CLS.
- **Reduced motion:** Como o recorte acompanha diretamente a entrada do usuário sem animações automáticas, já respeita movimento reduzido nativamente.

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** `role="slider"`, `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`, foco visível de 2px na alça e região viva `[data-ba-status]`.

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** `touch-action: none` no palco impede conflito de arraste no toque; alça tem área de toque `44×44px` e `aspect-ratio: 800 / 440` escala sem overflow.

---

## 8. Casos de borda e extração

- **Casos de borda:** Valores fora da largura do palco são limitados (`clamp 0..100`); `pointercancel` encerra o arraste sem deixar estado preso.
- **Extração mínima:** Extrair bloco `04. BEFORE AND AFTER GALLERY` de `website/styles/w2-galerias.css` e IIFE `04. Before and After Gallery` de `website/scripts/w2-galerias.js`; deixar de fora `00-base.css`, `00-shell.js` e `.pattern`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="before-after"]`; atributos obrigatórios: `data-ba-stage`, `data-ba-handle`, `role="slider"`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow`, `data-ba-preset`, `data-ba-readout`, `data-ba-status`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Posição contínua `--ba-pos` (`0%` a `100%`); botão preset correspondente recebe `.is-active`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `pointerdown`/`pointermove`/`pointerup`/`pointercancel` em `[data-ba-stage]`; `keydown` (`ArrowLeft`/`ArrowRight` ±5%, `Shift+Arrow` ±1%, `Home` 0%, `End` 100%) em `[data-ba-handle]`; `click` nos presets.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Atualização direta via `clip-path: inset(0 calc(100% - var(--ba-pos)) 0 0)` e `left: var(--ba-pos)` sem reflow nem CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Como o recorte acompanha diretamente a entrada do usuário sem animações automáticas, já respeita movimento reduzido nativamente.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--ba-bg: #fffdf9`, `--ba-surface: #f7f3ec`, `--ba-ink: #1c1714`, `--ba-accent: #c85236`, `--ba-pos: 50%`. Escuro: `html.is-dark` ajusta `--ba-bg: #1d1a17`, `--ba-surface: #26221e`, `--ba-ink: #f4efe8`, `--ba-accent: #e06a4f`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="slider"`, `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`, foco visível de 2px na alça e região viva `[data-ba-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `touch-action: none` no palco impede conflito de arraste no toque; alça tem área de toque `44×44px` e `aspect-ratio: 800 / 440` escala sem overflow.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Valores fora da largura do palco são limitados (`clamp 0..100`); `pointercancel` encerra o arraste sem deixar estado preso.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `04. BEFORE AND AFTER GALLERY` de `website/styles/w2-galerias.css` e IIFE `04. Before and After Gallery` de `website/scripts/w2-galerias.js`; deixar de fora `00-base.css`, `00-shell.js` e `.pattern`.
