# A2-02 · Checkboxes, Radio Buttons & Range Slider

> Contrato canônico de reprodução do Ateliê (`docs/application/controles/choice-controls.md`).
> Fonte de verdade: `application/styles/a2-controles-forms.css`, `application/scripts/a2-controles-forms.js` e `<section id="choice-controls">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Checkboxes, Radio Buttons & Range Slider (`A2-02`)
- **ID / Escopo:** `choice-controls` (`[data-pattern="choice-controls"]`)
- **Categoria:** `controles` (Controles)
- **Segmento:** `application`
- **Descrição:** Checkbox pai com estado indeterminado real (selecionar todos), grupo de radio buttons com descrição e range slider duplo mínimo/máximo acessível.
- **Objetivo:** Resolver seleção hierárquica, escolha exclusiva descritiva e filtro por faixa numérica sem cruzamento de limites.
- **Casos de utilização:**
  - Matriz de permissões com «Selecionar todas» refletindo seleção parcial.
  - Filtros de preço, orçamento ou faixa de medida em painéis de busca.
  - **Quando não usar:** Usar checkboxes para escolhas mutuamente exclusivas ou permitir que o polegar mínimo ultrapasse o máximo.
- **Relacionados:**
- `index.html#toggle-squash` — **01 · Toggle squash** (`docs/application/controles/toggle-squash.md`)
- `index.html#select-modes` — **16 · Select modes** (`docs/application/formularios/select-modes.md`)
- `index.html#date-range` — **12 · Date range** (`docs/application/formularios/date-range.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Grupo de checkboxes em `<fieldset>` com pai `[data-cc-all]` e filhos `[data-cc-child]`.
  - Grupo de radio buttons `.cc-radio` com `input[name="cc-plan"]`, `.cc-radio__title` e `.cc-radio__desc`.
  - Slider duplo `.cc-slider[data-cc-slider]` com `.cc-slider__track`, `.cc-slider__fill`, `[data-cc-min]`, `[data-cc-max]` e `<output data-cc-range-out>`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="choice-controls"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="choice-controls"`, `data-cc-all`, `data-cc-child`, `data-cc-slider`, `data-cc-min`, `data-cc-max`, `data-cc-range-out`, `data-cc-cue`, `aria-checked`, `aria-valuetext`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="choice-controls"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-controles-forms.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="choice-controls">
  <input type="checkbox" data-cc-all>
  <input type="checkbox" data-cc-child checked>
  <div class="cc-slider" data-cc-slider>
    <div class="cc-slider__track"></div>
    <div class="cc-slider__fill"></div>
    <input type="range" min="0" max="1000" step="10" value="200" data-cc-min aria-label="Valor mínimo">
    <input type="range" min="0" max="1000" step="10" value="750" data-cc-max aria-label="Valor máximo">
  </div>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--cc-surface`, `--cc-surface-2`, `--cc-ink`, `--cc-soft`, `--cc-muted`, `--cc-line`, `--cc-accent`, `--cc-accent-soft`, `--cc-min-pct`, `--cc-max-pct`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="choice-controls"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="choice-controls"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Checkbox pai: desmarcado (`checked=false, indeterminate=false, aria-checked="false"`), parcial (`indeterminate=true, aria-checked="mixed"`) e total (`checked=true, aria-checked="true"`).
- Radio selecionado destacado via `:has(input:checked)`.
- Trilha preenchida atualizada via `--cc-min-pct` e `--cc-max-pct` com distância mínima de 50 unidades.

---

## 5. Comportamento e Eventos

- `change` em `[data-cc-all]` propaga o booleano para todos `[data-cc-child]` e sincroniza.
- `change` em `[data-cc-child]` recalcula a contagem e define `indeterminate` + `aria-checked="mixed"` quando parcial.
- `input` em `[data-cc-min]` e `[data-cc-max]` aplica trava `min <= max - 50`, atualiza CSS vars, `aria-valuetext` e `<output>`.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Transição suave de 150ms apenas em `border-color` e `background-color` dos cartões de radio; trilha do range acompanha imediatamente o ponteiro sem atraso.
- **Movimento reduzido:** CSS desliga transições em `.cc-radio`; o slider já opera sem animação.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** `<fieldset>`/`<legend>` para grupos, `aria-checked="mixed"` no checkbox pai, `aria-label` e `aria-valuetext` dinâmicos em ambos os `<input type="range">` e `role="status"` para feedback.
- **Responsividade (mobile `<= 720px`):** Em `<= 720px`, `.cc-grid` colapsa de 2 colunas para 1 coluna e os polegares do range têm 20×20px dentro de faixa de 36px de altura.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Tentar arrastar o mínimo acima do máximo (ou vice-versa) trava a 50 unidades de distância sem cruzar nem travar o polegar oposto.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="choice-controls">` em `application/componentes.html` e o bloco `A2-02` de `application/styles/a2-controles-forms.css` + `application/scripts/a2-controles-forms.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="choice-controls"]` com os ganchos `data-pattern="choice-controls"`, `data-cc-all`, `data-cc-child`, `data-cc-slider`, `data-cc-min`, `data-cc-max`, `data-cc-range-out`, `data-cc-cue`, `aria-checked`, `aria-valuetext`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Checkbox pai: desmarcado (`checked=false, indeterminate=false, aria-checked="false"`), parcial (`indeterminate=true, aria-checked="mixed"`) e total (`checked=true, aria-checked="true"`). Radio selecionado destacado via `:has(input:checked)`. Trilha preenchida atualizada via `--cc-min-pct` e `--cc-max-pct` com distância mínima de 50 unidades.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `change` em `[data-cc-all]` propaga o booleano para todos `[data-cc-child]` e sincroniza. `change` em `[data-cc-child]` recalcula a contagem e define `indeterminate` + `aria-checked="mixed"` quando parcial. `input` em `[data-cc-min]` e `[data-cc-max]` aplica trava `min <= max - 50`, atualiza CSS vars, `aria-valuetext` e `<output>`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Transição suave de 150ms apenas em `border-color` e `background-color` dos cartões de radio; trilha do range acompanha imediatamente o ponteiro sem atraso. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS desliga transições em `.cc-radio`; o slider já opera sem animação.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--cc-surface`, `--cc-surface-2`, `--cc-ink`, `--cc-soft`, `--cc-muted`, `--cc-line`, `--cc-accent`, `--cc-accent-soft`, `--cc-min-pct`, `--cc-max-pct`), sobrescritos no seletor `html.is-dark [data-pattern="choice-controls"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<fieldset>`/`<legend>` para grupos, `aria-checked="mixed"` no checkbox pai, `aria-label` e `aria-valuetext` dinâmicos em ambos os `<input type="range">` e `role="status"` para feedback.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, `.cc-grid` colapsa de 2 colunas para 1 coluna e os polegares do range têm 20×20px dentro de faixa de 36px de altura.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Tentar arrastar o mínimo acima do máximo (ou vice-versa) trava a 50 unidades de distância sem cruzar nem travar o polegar oposto.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-02` de `application/styles/a2-controles-forms.css`, o bloco `A2-02` de `application/scripts/a2-controles-forms.js` e o miolo do `.pattern__stage` em `application/componentes.html#choice-controls`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
