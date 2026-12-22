# A2-07 · Pagination

> Contrato canônico de reprodução do Ateliê (`docs/application/navegacao/pagination-bar.md`).
> Fonte de verdade: `application/styles/a2-nav-overlays.css`, `application/scripts/a2-nav-overlays.js` e `<section id="pagination-bar">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Pagination (`A2-07`)
- **ID / Escopo:** `pagination-bar` (`[data-pattern="pagination-bar"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `application`
- **Descrição:** Paginação numerada com reticências inteligentes, botões anterior/próxima, seletor de itens por página (10/25/50) e resumo vivo «Mostrando X–Y de Z».
- **Objetivo:** Navegar grandes volumes de registros com salto direto por página e controle explícito de densidade.
- **Casos de utilização:**
  - Rodapé de tabelas de dados, resultados de busca e logs auditáveis.
  - **Quando não usar:** Renderizar dezenas de botões de página simultâneos sem reticências ou esquecer de recalcular a página atual ao aumentar o tamanho da página.
- **Relacionados:**
- `#data-table` — **A2-10 · Data Table** (`docs/application/dados/data-table.md`)
- `index.html#breadcrumb-morph` — **29 · Breadcrumb morph** (`docs/application/navegacao/breadcrumb-morph.md`)
- `#tabs-aria` — **A2-06 · Tabs ARIA** (`docs/application/navegacao/tabs-aria.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Cabeçalho `.pg-top` com resumo `[data-pg-summary]` e `<select data-pg-size>` (10, 25, 50).
  - Navegação `<nav class="pg-nav" data-pg-nav aria-label="Paginação de registros">` com botões `.pg-btn` e `.pg-ellipsis`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="pagination-bar"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="pagination-bar"`, `data-pg-summary`, `data-pg-size`, `data-pg-nav`, `data-pg-cue`, `aria-current="page"`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="pagination-bar"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-nav-overlays.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="pagination-bar">
  <div class="pg-box">
    <p class="pg-summary" data-pg-summary>Mostrando 1–10 de 128 registros</p>
    <select data-pg-size><option value="10">10</option><option value="25">25</option><option value="50">50</option></select>
    <nav class="pg-nav" data-pg-nav aria-label="Paginação de registros"></nav>
  </div>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--pg-surface`, `--pg-surface-2`, `--pg-ink`, `--pg-muted`, `--pg-line`, `--pg-accent`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="pagination-bar"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="pagination-bar"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Página atual marcada com `aria-current="page"` e destaque `--pg-accent`.
- Botão `Anterior` desabilitado na página 1; `Próxima` desabilitado na última página.
- Reticências `…` inseridas automaticamente quando `totalPages > 7`.

---

## 5. Comportamento e Eventos

- `click` nos botões de número, `Anterior` ou `Próxima` altera `current` e re-renderiza.
- `change` em `[data-pg-size]` atualiza `pageSize`, reseta `current = 1` e recalcula faixa e total de páginas.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Sem animações bloqueantes; re-renderização determinística imediata com `tabular-nums` para evitar jitter de largura.
- **Movimento reduzido:** Componente já opera sem movimento contínuo.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** `<nav aria-label>`, `aria-current="page"`, `aria-label="Página N"` em cada número, `aria-hidden="true"` nas reticências e anúncio vivo em `[data-pg-cue]`.
- **Responsividade (mobile `<= 720px`):** `.pg-top` e `.pg-nav` usam `flex-wrap: wrap`; botões mantêm área mínima de 36×36px.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Trocar de 10 para 50 itens por página estando na página 10 reajusta `current` para não apontar para página inexistente.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="pagination-bar">` em `application/componentes.html` e o bloco `A2-07` de `application/styles/a2-nav-overlays.css` + `application/scripts/a2-nav-overlays.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="pagination-bar"]` com os ganchos `data-pattern="pagination-bar"`, `data-pg-summary`, `data-pg-size`, `data-pg-nav`, `data-pg-cue`, `aria-current="page"`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Página atual marcada com `aria-current="page"` e destaque `--pg-accent`. Botão `Anterior` desabilitado na página 1; `Próxima` desabilitado na última página. Reticências `…` inseridas automaticamente quando `totalPages > 7`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` nos botões de número, `Anterior` ou `Próxima` altera `current` e re-renderiza. `change` em `[data-pg-size]` atualiza `pageSize`, reseta `current = 1` e recalcula faixa e total de páginas.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Sem animações bloqueantes; re-renderização determinística imediata com `tabular-nums` para evitar jitter de largura. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Componente já opera sem movimento contínuo.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--pg-surface`, `--pg-surface-2`, `--pg-ink`, `--pg-muted`, `--pg-line`, `--pg-accent`), sobrescritos no seletor `html.is-dark [data-pattern="pagination-bar"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<nav aria-label>`, `aria-current="page"`, `aria-label="Página N"` em cada número, `aria-hidden="true"` nas reticências e anúncio vivo em `[data-pg-cue]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.pg-top` e `.pg-nav` usam `flex-wrap: wrap`; botões mantêm área mínima de 36×36px.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Trocar de 10 para 50 itens por página estando na página 10 reajusta `current` para não apontar para página inexistente.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-07` de `application/styles/a2-nav-overlays.css`, o bloco `A2-07` de `application/scripts/a2-nav-overlays.js` e o miolo do `.pattern__stage` em `application/componentes.html#pagination-bar`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
