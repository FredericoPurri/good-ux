# A2-01 · Buttons & Button Groups

> Contrato canônico de reprodução do Ateliê (`docs/application/controles/buttons-groups.md`).
> Fonte de verdade: `application/styles/a2-controles-forms.css`, `application/scripts/a2-controles-forms.js` e `<section id="buttons-groups">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Buttons & Button Groups (`A2-01`)
- **ID / Escopo:** `buttons-groups` (`[data-pattern="buttons-groups"]`)
- **Categoria:** `controles` (Controles)
- **Segmento:** `application`
- **Descrição:** Hierarquia completa de botões (primário, secundário, fantasma, destrutivo, ícone + texto, desabilitado e carregando) combinada com toolbar segmentada acessível.
- **Objetivo:** Padronizar ações de tela com peso visual claro, estado de carregamento com aria-busy e alternância de modos numa toolbar navegável por setas.
- **Casos de utilização:**
  - Rodapés de formulários e modais com ação principal, secundária e destrutiva.
  - Barras de ferramentas compactas para alternar visualização (Lista, Grade, Quadro, Linha do tempo).
  - **Quando não usar:** Usar mais de um botão primário no mesmo bloco de decisão ou esconder ações críticas dentro de links sem semântica de botão.
- **Relacionados:**
- `index.html#magnetic-button` — **03 · Magnetic button** (`docs/application/controles/magnetic-button.md`)
- `index.html#button-to-progress` — **06 · Button to progress** (`docs/application/controles/button-to-progress.md`)
- `index.html#hold-to-confirm` — **02 · Hold to confirm** (`docs/application/controles/hold-to-confirm.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Botões `.bg-btn` com modificadores `.bg-btn--primary`, `.bg-btn--secondary`, `.bg-btn--ghost`, `.bg-btn--danger` e atributo `disabled`.
  - Botão de carregamento `[data-bg-loading]` contendo `.bg-btn__spinner` e `[data-bg-loading-label]`.
  - Grupo segmentado `.bg-toolbar[role="toolbar"]` contendo botões `.bg-seg[data-bg-seg]` e separador visual `.bg-sep`.
  - Legenda viva `p.cue[data-bg-cue][role="status"][aria-live="polite"]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="buttons-groups"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="buttons-groups"`, `data-bg-action`, `data-bg-loading`, `data-bg-loading-label`, `data-bg-seg`, `data-bg-cue`, `role="toolbar"`, `aria-busy`, `aria-pressed`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="buttons-groups"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-controles-forms.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="buttons-groups">
  <button type="button" class="bg-btn bg-btn--primary" data-bg-loading aria-busy="false">
    <span class="bg-btn__spinner" aria-hidden="true"></span>
    <span data-bg-loading-label>Salvar alterações</span>
  </button>
  <div class="bg-toolbar" role="toolbar" aria-label="Modo de visualização">
    <button type="button" class="bg-seg" data-bg-seg aria-pressed="true" tabindex="0">Lista</button>
    <button type="button" class="bg-seg" data-bg-seg aria-pressed="false" tabindex="-1">Grade</button>
  </div>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--bg-surface`, `--bg-surface-2`, `--bg-ink`, `--bg-soft`, `--bg-muted`, `--bg-line`, `--bg-accent`, `--bg-accent-ink`, `--bg-danger`, `--bg-danger-soft`, `--bg-radius`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="buttons-groups"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="buttons-groups"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Padrão / Hover / Focus-visible / Active (`translateY(1px)`).
- Desabilitado (`:disabled`, opacidade `0.45`, cursor `not-allowed`).
- Carregando (`.is-loading`, `aria-busy="true"`, spinner visível, texto `Salvando...`).
- Segmento ativo na toolbar (`aria-pressed="true"`, `tabindex="0"`; inativos `aria-pressed="false"`, `tabindex="-1"`).

---

## 5. Comportamento e Eventos

- `click` em `[data-bg-action]` anuncia a ação no `[data-bg-cue]`.
- `click` em `[data-bg-loading]` alterna `.is-loading`, `aria-busy` e rótulo.
- `click` ou `keydown` (`ArrowRight`, `ArrowLeft`, `Home`, `End`) em `[data-bg-seg]` move foco e atualiza `aria-pressed` + `tabindex`.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Transições de cor/borda de 160ms, `transform` de 140ms no clique e rotação contínua de 650ms no `.bg-btn__spinner` sem alterar largura/altura do botão.
- **Movimento reduzido:** CSS remove `transition` e substitui a animação giratória do spinner por borda pontilhada estática.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** Botões nativos `<button type="button">`, `aria-busy` dinâmico no carregamento, `role="toolbar"` com roving `tabindex` e anúncios em `role="status" aria-live="polite"`.
- **Responsividade (mobile `<= 720px`):** `.bg-row` e `.bg-toolbar` usam `flex-wrap: wrap` e `max-width: 100%`, mantendo altura mínima de 36–40px e 0px de overflow horizontal.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Cliques repetidos no botão de carregamento alternam o estado limpo sem timers órfãos; teclas fora das setas não interferem na rolagem da página.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="buttons-groups">` em `application/componentes.html` e o bloco `A2-01` de `application/styles/a2-controles-forms.css` + `application/scripts/a2-controles-forms.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="buttons-groups"]` com os ganchos `data-pattern="buttons-groups"`, `data-bg-action`, `data-bg-loading`, `data-bg-loading-label`, `data-bg-seg`, `data-bg-cue`, `role="toolbar"`, `aria-busy`, `aria-pressed`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Padrão / Hover / Focus-visible / Active (`translateY(1px)`). Desabilitado (`:disabled`, opacidade `0.45`, cursor `not-allowed`). Carregando (`.is-loading`, `aria-busy="true"`, spinner visível, texto `Salvando...`). Segmento ativo na toolbar (`aria-pressed="true"`, `tabindex="0"`; inativos `aria-pressed="false"`, `tabindex="-1"`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-bg-action]` anuncia a ação no `[data-bg-cue]`. `click` em `[data-bg-loading]` alterna `.is-loading`, `aria-busy` e rótulo. `click` ou `keydown` (`ArrowRight`, `ArrowLeft`, `Home`, `End`) em `[data-bg-seg]` move foco e atualiza `aria-pressed` + `tabindex`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Transições de cor/borda de 160ms, `transform` de 140ms no clique e rotação contínua de 650ms no `.bg-btn__spinner` sem alterar largura/altura do botão. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS remove `transition` e substitui a animação giratória do spinner por borda pontilhada estática.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--bg-surface`, `--bg-surface-2`, `--bg-ink`, `--bg-soft`, `--bg-muted`, `--bg-line`, `--bg-accent`, `--bg-accent-ink`, `--bg-danger`, `--bg-danger-soft`, `--bg-radius`), sobrescritos no seletor `html.is-dark [data-pattern="buttons-groups"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Botões nativos `<button type="button">`, `aria-busy` dinâmico no carregamento, `role="toolbar"` com roving `tabindex` e anúncios em `role="status" aria-live="polite"`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.bg-row` e `.bg-toolbar` usam `flex-wrap: wrap` e `max-width: 100%`, mantendo altura mínima de 36–40px e 0px de overflow horizontal.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Cliques repetidos no botão de carregamento alternam o estado limpo sem timers órfãos; teclas fora das setas não interferem na rolagem da página.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-01` de `application/styles/a2-controles-forms.css`, o bloco `A2-01` de `application/scripts/a2-controles-forms.js` e o miolo do `.pattern__stage` em `application/componentes.html#buttons-groups`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
