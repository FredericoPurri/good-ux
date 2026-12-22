# A2-09 · Popovers, Tooltips & Contextual Dialog

> Contrato canônico de reprodução do Ateliê (`docs/application/sobreposicoes/popovers-tooltips.md`).
> Fonte de verdade: `application/styles/a2-nav-overlays.css`, `application/scripts/a2-nav-overlays.js` e `<section id="popovers-tooltips">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Popovers, Tooltips & Contextual Dialog (`A2-09`)
- **ID / Escopo:** `popovers-tooltips` (`[data-pattern="popovers-tooltips"]`)
- **Categoria:** `sobreposicoes` (Sobreposições)
- **Segmento:** `application`
- **Descrição:** Tooltip acessível por hover e foco (Escape fecha), popover clicável com ações e dialog de confirmação leve role="alertdialog" com foco preso e devolvido.
- **Objetivo:** Separar corretamente informação passiva (tooltip), ação ancorada (popover) e confirmação bloqueante (alertdialog).
- **Casos de utilização:**
  - Dicas de atalhos em botões de ícone, ajustes rápidos em linhas de tabela e confirmação de exclusão.
  - **Quando não usar:** Colocar botões clicáveis dentro de um tooltip ou abrir um alertdialog sem prender e devolver o foco.
- **Relacionados:**
- `index.html#origin-aware-menu` — **07 · Origin aware menu** (`docs/application/sobreposicoes/origin-aware-menu.md`)
- `index.html#modal-open` — **13 · Modal open** (`docs/application/sobreposicoes/modal-open.md`)
- `index.html#offcanvas` — **30 · Offcanvas** (`docs/application/navegacao/offcanvas.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Tooltip: `[data-pt-tip-btn][aria-describedby]` + `<span role="tooltip" data-pt-tip hidden>`.
  - Popover: `[data-pt-pop-btn][aria-expanded]` + `<div role="dialog" data-pt-pop hidden>` com `[data-pt-pop-close]` e `[data-pt-pop-apply]`.
  - Alertdialog: `[data-pt-dlg-btn]` + backdrop `[data-pt-dlg-backdrop][hidden]` contendo `[role="alertdialog"]` com `[data-pt-dlg-cancel]` e `[data-pt-dlg-confirm]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="popovers-tooltips"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="popovers-tooltips"`, `data-pt-tip-btn`, `data-pt-tip`, `data-pt-pop-btn`, `data-pt-pop`, `data-pt-pop-close`, `data-pt-pop-apply`, `data-pt-dlg-btn`, `data-pt-dlg-backdrop`, `data-pt-dlg-cancel`, `data-pt-dlg-confirm`, `data-pt-cue`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="popovers-tooltips"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-nav-overlays.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="popovers-tooltips">
  <span class="pt-anchor">
    <button type="button" class="pt-btn" data-pt-tip-btn aria-describedby="pt-tip-id">Tooltip</button>
    <span id="pt-tip-id" class="pt-tooltip" role="tooltip" data-pt-tip hidden>Dica rápida</span>
  </span>
  <button type="button" class="pt-btn" data-pt-dlg-btn>Confirmar</button>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--pt-surface`, `--pt-surface-2`, `--pt-ink`, `--pt-muted`, `--pt-line`, `--pt-accent`, `--pt-tip-bg`, `--pt-tip-ink`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="popovers-tooltips"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="popovers-tooltips"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Tooltip visível em hover/focus e oculto em blur/mouseleave/`Escape`.
- Popover alterna `hidden` e `aria-expanded="true|false"`; fecha em clique fora ou `Escape`.
- Alertdialog alterna `hidden`, prende foco (`Tab`/`Shift+Tab`) entre Cancelar e Confirmar e devolve foco a `[data-pt-dlg-btn]`.

---

## 5. Comportamento e Eventos

- `mouseenter`/`mouseleave`/`focus`/`blur`/`Escape` no tooltip.
- `click` no gatilho, nos botões internos, fora do popover ou `Escape` para o popover.
- `click` no gatilho, Cancelar, Confirmar, backdrop ou `Escape`/`Tab` no alertdialog.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Aparição imediata para evitar atraso em leitura de dica ou confirmação crítica.
- **Movimento reduzido:** Sem animações dependentes de movimento.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** `role="tooltip"` ligado por `aria-describedby`, `aria-expanded`/`aria-controls` no popover e `role="alertdialog" aria-modal="true" aria-labelledby aria-describedby` com focus trap.
- **Responsividade (mobile `<= 720px`):** Tooltip usa `max-width: min(260px, 80vw)`, popover `width: min(270px, 84vw)` e dialog `width: min(400px, 100%)` sem overflow.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Pressionar `Escape` fecha qualquer camada aberta sem deixar `aria-expanded="true"` órfão; clique no backdrop cancela o alertdialog.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="popovers-tooltips">` em `application/componentes.html` e o bloco `A2-09` de `application/styles/a2-nav-overlays.css` + `application/scripts/a2-nav-overlays.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="popovers-tooltips"]` com os ganchos `data-pattern="popovers-tooltips"`, `data-pt-tip-btn`, `data-pt-tip`, `data-pt-pop-btn`, `data-pt-pop`, `data-pt-pop-close`, `data-pt-pop-apply`, `data-pt-dlg-btn`, `data-pt-dlg-backdrop`, `data-pt-dlg-cancel`, `data-pt-dlg-confirm`, `data-pt-cue`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Tooltip visível em hover/focus e oculto em blur/mouseleave/`Escape`. Popover alterna `hidden` e `aria-expanded="true|false"`; fecha em clique fora ou `Escape`. Alertdialog alterna `hidden`, prende foco (`Tab`/`Shift+Tab`) entre Cancelar e Confirmar e devolve foco a `[data-pt-dlg-btn]`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `mouseenter`/`mouseleave`/`focus`/`blur`/`Escape` no tooltip. `click` no gatilho, nos botões internos, fora do popover ou `Escape` para o popover. `click` no gatilho, Cancelar, Confirmar, backdrop ou `Escape`/`Tab` no alertdialog.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Aparição imediata para evitar atraso em leitura de dica ou confirmação crítica. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Sem animações dependentes de movimento.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--pt-surface`, `--pt-surface-2`, `--pt-ink`, `--pt-muted`, `--pt-line`, `--pt-accent`, `--pt-tip-bg`, `--pt-tip-ink`), sobrescritos no seletor `html.is-dark [data-pattern="popovers-tooltips"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="tooltip"` ligado por `aria-describedby`, `aria-expanded`/`aria-controls` no popover e `role="alertdialog" aria-modal="true" aria-labelledby aria-describedby` com focus trap.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Tooltip usa `max-width: min(260px, 80vw)`, popover `width: min(270px, 84vw)` e dialog `width: min(400px, 100%)` sem overflow.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Pressionar `Escape` fecha qualquer camada aberta sem deixar `aria-expanded="true"` órfão; clique no backdrop cancela o alertdialog.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-09` de `application/styles/a2-nav-overlays.css`, o bloco `A2-09` de `application/scripts/a2-nav-overlays.js` e o miolo do `.pattern__stage` em `application/componentes.html#popovers-tooltips`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
