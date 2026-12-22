# A2-06 · Tabs ARIA

> Contrato canônico de reprodução do Ateliê (`docs/application/navegacao/tabs-aria.md`).
> Fonte de verdade: `application/styles/a2-nav-overlays.css`, `application/scripts/a2-nav-overlays.js` e `<section id="tabs-aria">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Tabs ARIA (`A2-06`)
- **ID / Escopo:** `tabs-aria` (`[data-pattern="tabs-aria"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `application`
- **Descrição:** Abas horizontais e verticais com semântica ARIA completa (tablist/tab/tabpanel), roving tabindex e navegação por setas, Home e End.
- **Objetivo:** Organizar visões paralelas da mesma entidade respeitando rigorosamente o padrão WAI-ARIA Tabs.
- **Casos de utilização:**
  - Detalhes de registro divididos em Visão geral, Especificações e Histórico.
  - Painéis de configuração com navegação lateral vertical.
  - **Quando não usar:** Usar abas quando o usuário precisa comparar dois painéis lado a lado simultaneamente.
- **Relacionados:**
- `index.html#tap-pill-glide` — **04 · Tap pill glide** (`docs/application/controles/tap-pill-glide.md`)
- `index.html#nested-accordion` — **27 · Nested accordion** (`docs/application/navegacao/nested-accordion.md`)
- `index.html#scrollspy` — **31 · Scrollspy** (`docs/application/navegacao/scrollspy.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Alternador de orientação `[data-ta-orient="horizontal|vertical"]`.
  - Container `.ta-shell[data-ta-shell]` contendo `[role="tablist"]`, botões `[role="tab"]` e painéis `[role="tabpanel"]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="tabs-aria"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="tabs-aria"`, `data-ta-orient`, `data-ta-shell`, `data-ta-cue`, `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-orientation`, `aria-selected`, `aria-controls`, `aria-labelledby`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="tabs-aria"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-nav-overlays.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="tabs-aria">
  <div class="ta-shell" data-ta-shell>
    <div role="tablist" aria-orientation="horizontal">
      <button type="button" role="tab" id="ta-tab-1" aria-selected="true" aria-controls="ta-panel-1" tabindex="0">Visão geral</button>
      <button type="button" role="tab" id="ta-tab-2" aria-selected="false" aria-controls="ta-panel-2" tabindex="-1">Especificações</button>
    </div>
    <div role="tabpanel" id="ta-panel-1" aria-labelledby="ta-tab-1">...</div>
    <div role="tabpanel" id="ta-panel-2" aria-labelledby="ta-tab-2" hidden>...</div>
  </div>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--ta-surface`, `--ta-surface-2`, `--ta-ink`, `--ta-muted`, `--ta-line`, `--ta-accent`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="tabs-aria"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="tabs-aria"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Aba ativa: `aria-selected="true"`, `tabindex="0"`, painel correspondente sem `hidden`.
- Abas inativas: `aria-selected="false"`, `tabindex="-1"`, painéis com `hidden`.
- Orientação vertical: `.ta-shell.is-vertical` + `aria-orientation="vertical"`.

---

## 5. Comportamento e Eventos

- `click` em `[role="tab"]` ativa a aba e exibe seu painel.
- `keydown` com `ArrowRight`/`ArrowLeft` (ou `ArrowDown`/`ArrowUp` em vertical), `Home` e `End` ativa a aba alvo com wrap-around e move o foco.
- `click` em `[data-ta-orient]` alterna horizontal/vertical.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Transição leve de 140ms apenas em cor, fundo e borda das abas, sem salto de layout.
- **Movimento reduzido:** CSS remove `transition` em `[role="tab"]`.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** Implementa integralmente o padrão WAI-ARIA Tabs: `aria-controls`, `aria-labelledby`, `aria-selected`, `aria-orientation`, roving `tabindex` e `hidden` nos painéis inativos.
- **Responsividade (mobile `<= 720px`):** Abaixo de 720px, o modo `.is-vertical` colapsa para layout em pilha horizontal para evitar estreitamento excessivo do painel.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Pressionar `ArrowRight` na última aba volta para a primeira; `ArrowLeft` na primeira vai para a última.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="tabs-aria">` em `application/componentes.html` e o bloco `A2-06` de `application/styles/a2-nav-overlays.css` + `application/scripts/a2-nav-overlays.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="tabs-aria"]` com os ganchos `data-pattern="tabs-aria"`, `data-ta-orient`, `data-ta-shell`, `data-ta-cue`, `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-orientation`, `aria-selected`, `aria-controls`, `aria-labelledby`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Aba ativa: `aria-selected="true"`, `tabindex="0"`, painel correspondente sem `hidden`. Abas inativas: `aria-selected="false"`, `tabindex="-1"`, painéis com `hidden`. Orientação vertical: `.ta-shell.is-vertical` + `aria-orientation="vertical"`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[role="tab"]` ativa a aba e exibe seu painel. `keydown` com `ArrowRight`/`ArrowLeft` (ou `ArrowDown`/`ArrowUp` em vertical), `Home` e `End` ativa a aba alvo com wrap-around e move o foco. `click` em `[data-ta-orient]` alterna horizontal/vertical.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Transição leve de 140ms apenas em cor, fundo e borda das abas, sem salto de layout. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS remove `transition` em `[role="tab"]`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--ta-surface`, `--ta-surface-2`, `--ta-ink`, `--ta-muted`, `--ta-line`, `--ta-accent`), sobrescritos no seletor `html.is-dark [data-pattern="tabs-aria"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Implementa integralmente o padrão WAI-ARIA Tabs: `aria-controls`, `aria-labelledby`, `aria-selected`, `aria-orientation`, roving `tabindex` e `hidden` nos painéis inativos.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Abaixo de 720px, o modo `.is-vertical` colapsa para layout em pilha horizontal para evitar estreitamento excessivo do painel.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Pressionar `ArrowRight` na última aba volta para a primeira; `ArrowLeft` na primeira vai para a última.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-06` de `application/styles/a2-nav-overlays.css`, o bloco `A2-06` de `application/scripts/a2-nav-overlays.js` e o miolo do `.pattern__stage` em `application/componentes.html#tabs-aria`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
