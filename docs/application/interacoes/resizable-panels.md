# A2-13 · Resizable Panels & Keyboard Shortcuts

> Contrato canônico de reprodução do Ateliê (`docs/application/interacoes/resizable-panels.md`).
> Fonte de verdade: `application/styles/a2-dados-feedback.css`, `application/scripts/a2-dados-feedback.js` e `<section id="resizable-panels">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Resizable Panels & Keyboard Shortcuts (`A2-13`)
- **ID / Escopo:** `resizable-panels` (`[data-pattern="resizable-panels"]`)
- **Categoria:** `interacoes` (Interações)
- **Segmento:** `application`
- **Descrição:** Dois painéis redimensionáveis por divisória arrastável via PointerEvents e teclado (role="separator", limites 22%–78% e duplo clique para 50/50) com guia de atalhos.
- **Objetivo:** Permitir que cada operador ajuste a proporção entre lista e detalhe usando mouse, toque ou teclado com o mesmo nível de precisão.
- **Casos de utilização:**
  - Interfaces mestre-detalhe, editores lado a lado e painéis de inspeção.
  - **Quando não usar:** Permitir colapso total de um painel até 0% por arraste acidental ou implementar arraste apenas por mouse sem suporte a teclado.
- **Relacionados:**
- `index.html#drag-lift` — **22 · Drag lift** (`docs/application/interacoes/drag-lift.md`)
- `index.html#sidebar-collapse` — **17 · Sidebar collapse** (`docs/application/navegacao/sidebar-collapse.md`)
- `#command-menu` — **A2-08 · Command Menu** (`docs/application/navegacao/command-menu.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Grid `.rp-split[data-rp-split]` com `grid-template-columns: minmax(0, var(--rp-left, 50%)) 12px minmax(0, 1fr)`.
  - Divisória `.rp-handle[data-rp-handle][role="separator"][tabindex="0"]` com `aria-valuemin="22"`, `aria-valuemax="78"` e `aria-valuenow`.
  - Indicadores `[data-rp-left-out]`/`[data-rp-right-out]` e legenda `.rp-shortcuts` com `<kbd>`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="resizable-panels"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="resizable-panels"`, `data-rp-split`, `data-rp-handle`, `data-rp-left-out`, `data-rp-right-out`, `data-rp-cue`, `role="separator"`, `aria-orientation="vertical"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="resizable-panels"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-dados-feedback.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="resizable-panels">
  <div class="rp-split" data-rp-split>
    <div class="rp-pane"><span data-rp-left-out>50%</span></div>
    <div class="rp-handle" data-rp-handle role="separator" tabindex="0" aria-orientation="vertical" aria-valuemin="22" aria-valuemax="78" aria-valuenow="50"></div>
    <div class="rp-pane"><span data-rp-right-out>50%</span></div>
  </div>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--rp-surface`, `--rp-surface-2`, `--rp-ink`, `--rp-muted`, `--rp-line`, `--rp-accent`, `--rp-left`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="resizable-panels"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="resizable-panels"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Proporção contínua entre `22%` e `78%` refletida em `--rp-left` e `aria-valuenow`.
- Arraste ativo: `.rp-handle.is-dragging` destaca a alça em `--rp-accent`.

---

## 5. Comportamento e Eventos

- `pointerdown` ativa captura de ponteiro (`setPointerCapture`) e `.is-dragging`; `pointermove` recalcula porcentagem; `pointerup`/`pointercancel` encerram.
- `dblclick` na divisória reseta para `50%`.
- `keydown`: `ArrowLeft`/`ArrowRight` (±4%, ou ±10% com `Shift`), `Home` (22%), `End` (78%), `Enter`/`0` (50%).

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Redimensionamento direto via variável CSS `--rp-left` acompanhando 1:1 o ponteiro ou tecla, sem inércia artificial.
- **Movimento reduzido:** Já opera sem animações contínuas.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** `role="separator"`, `tabindex="0"`, `aria-orientation="vertical"`, `aria-valuemin`/`aria-valuemax`/`aria-valuenow` sincronizados e anúncio em `[data-rp-cue]`.
- **Responsividade (mobile `<= 720px`):** `touch-action: none` na alça de 12px evita conflito com scroll horizontal; painéis usam `min-width: 0` e padding reduzido abaixo de 720px.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Arrastar fora dos limites do container é clamped entre 22% e 78%; `pointercancel` limpa `.is-dragging` para não prender o arraste.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="resizable-panels">` em `application/componentes.html` e o bloco `A2-13` de `application/styles/a2-dados-feedback.css` + `application/scripts/a2-dados-feedback.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="resizable-panels"]` com os ganchos `data-pattern="resizable-panels"`, `data-rp-split`, `data-rp-handle`, `data-rp-left-out`, `data-rp-right-out`, `data-rp-cue`, `role="separator"`, `aria-orientation="vertical"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Proporção contínua entre `22%` e `78%` refletida em `--rp-left` e `aria-valuenow`. Arraste ativo: `.rp-handle.is-dragging` destaca a alça em `--rp-accent`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `pointerdown` ativa captura de ponteiro (`setPointerCapture`) e `.is-dragging`; `pointermove` recalcula porcentagem; `pointerup`/`pointercancel` encerram. `dblclick` na divisória reseta para `50%`. `keydown`: `ArrowLeft`/`ArrowRight` (±4%, ou ±10% com `Shift`), `Home` (22%), `End` (78%), `Enter`/`0` (50%).
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Redimensionamento direto via variável CSS `--rp-left` acompanhando 1:1 o ponteiro ou tecla, sem inércia artificial. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Já opera sem animações contínuas.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--rp-surface`, `--rp-surface-2`, `--rp-ink`, `--rp-muted`, `--rp-line`, `--rp-accent`, `--rp-left`), sobrescritos no seletor `html.is-dark [data-pattern="resizable-panels"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="separator"`, `tabindex="0"`, `aria-orientation="vertical"`, `aria-valuemin`/`aria-valuemax`/`aria-valuenow` sincronizados e anúncio em `[data-rp-cue]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `touch-action: none` na alça de 12px evita conflito com scroll horizontal; painéis usam `min-width: 0` e padding reduzido abaixo de 720px.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Arrastar fora dos limites do container é clamped entre 22% e 78%; `pointercancel` limpa `.is-dragging` para não prender o arraste.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-13` de `application/styles/a2-dados-feedback.css`, o bloco `A2-13` de `application/scripts/a2-dados-feedback.js` e o miolo do `.pattern__stage` em `application/componentes.html#resizable-panels`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
