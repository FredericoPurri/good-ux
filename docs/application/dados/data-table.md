# A2-10 · Data Table, Badges, Status & Empty States

> Contrato canônico de reprodução do Ateliê (`docs/application/dados/data-table.md`).
> Fonte de verdade: `application/styles/a2-dados-feedback.css`, `application/scripts/a2-dados-feedback.js` e `<section id="data-table">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Data Table, Badges, Status & Empty States (`A2-10`)
- **ID / Escopo:** `data-table` (`[data-pattern="data-table"]`)
- **Categoria:** `dados` (Dados)
- **Segmento:** `application`
- **Descrição:** Tabela funcional com ordenação por coluna (aria-sort), filtro textual e por status, seleção de linhas com checkbox mestre indeterminado, barra de ação em lote, badges semânticos e estado vazio recuperável.
- **Objetivo:** Fornecer a espinha dorsal de listagens operacionais com busca, ordenação acessível, seleção em lote e recuperação imediata de filtro vazio.
- **Casos de utilização:**
  - Filas de ordens de serviço, pedidos, usuários e faturamento.
  - **Quando não usar:** Deixar a tabela em branco sem explicação quando o filtro zera os resultados ou vazar rolagem horizontal para a página inteira.
- **Relacionados:**
- `#pagination-bar` — **A2-07 · Pagination** (`docs/application/navegacao/pagination-bar.md`)
- `index.html#hover-reveal` — **28 · Hover reveal** (`docs/application/dados/hover-reveal.md`)
- `index.html#delete-collapse` — **26 · Delete collapse** (`docs/application/interacoes/delete-collapse.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Barra `.dt-controls` com `[data-dt-search]` e `<select data-dt-status>`.
  - Barra em lote `.dt-bulk[data-dt-bulk][hidden]` com `[data-dt-bulk-text]` e `[data-dt-bulk-clear]`.
  - Container `.dt-scroller` contendo `<table>` com `[data-dt-all]`, botões `[data-dt-sort]` nos `<th>`, `<tbody data-dt-body>` e `.dt-empty[data-dt-empty]` com `[data-dt-reset]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="data-table"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="data-table"`, `data-dt-search`, `data-dt-status`, `data-dt-all`, `data-dt-sort`, `data-dt-body`, `data-dt-bulk`, `data-dt-bulk-text`, `data-dt-bulk-clear`, `data-dt-empty`, `data-dt-reset`, `data-dt-cue`, `aria-sort`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="data-table"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-dados-feedback.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="data-table">
  <input type="search" data-dt-search>
  <select data-dt-status><option value="all">Todos</option></select>
  <div class="dt-scroller">
    <table><thead><tr><th><input type="checkbox" data-dt-all></th><th aria-sort="ascending"><button data-dt-sort="id">Código</button></th></tr></thead><tbody data-dt-body></tbody></table>
    <div class="dt-empty" data-dt-empty hidden><button data-dt-reset>Limpar filtros</button></div>
  </div>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--dt-surface`, `--dt-surface-2`, `--dt-ink`, `--dt-muted`, `--dt-line`, `--dt-accent`, `--dt-ok-bg`, `--dt-ok-fg`, `--dt-warn-bg`, `--dt-warn-fg`, `--dt-err-bg`, `--dt-err-fg`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="data-table"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="data-table"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Ordenação: `aria-sort="ascending"` ou `"descending"` na coluna ativa e `"none"` nas demais.
- Seleção: checkbox mestre `checked`/`indeterminate` e barra `[data-dt-bulk]` visível quando contagem > 0.
- Empty state: `[data-dt-empty]` visível quando 0 linhas passam no filtro.

---

## 5. Comportamento e Eventos

- `click` em `[data-dt-sort]` alterna direção ou troca coluna ordenada.
- `input` em `[data-dt-search]` e `change` em `[data-dt-status]` filtram e re-renderizam.
- `change` em `[data-dt-all]` ou checkboxes de linha sincronizam seleção e barra em lote.
- `click` em `[data-dt-reset]` limpa busca e status restaurando todas as linhas.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Re-renderização instantânea sem animações que atrasem digitação na busca.
- **Movimento reduzido:** Sem animações dependentes de movimento.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** `aria-sort` dinâmico nos `<th>`, `aria-label` em todos os checkboxes e filtros, badges com texto + cor + ponto indicador e anúncio de contagem em `[data-dt-cue]`.
- **Responsividade (mobile `<= 720px`):** `.dt-scroller` encapsula `overflow-x: auto` da tabela (`min-width: 520px`) dentro da largura da tela, garantindo 0px de overflow na página.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Filtrar para um termo inexistente mostra `[data-dt-empty]` com botão «Limpar filtros»; desmarcar uma linha estando todas marcadas coloca o checkbox mestre em `indeterminate`.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="data-table">` em `application/componentes.html` e o bloco `A2-10` de `application/styles/a2-dados-feedback.css` + `application/scripts/a2-dados-feedback.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="data-table"]` com os ganchos `data-pattern="data-table"`, `data-dt-search`, `data-dt-status`, `data-dt-all`, `data-dt-sort`, `data-dt-body`, `data-dt-bulk`, `data-dt-bulk-text`, `data-dt-bulk-clear`, `data-dt-empty`, `data-dt-reset`, `data-dt-cue`, `aria-sort`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Ordenação: `aria-sort="ascending"` ou `"descending"` na coluna ativa e `"none"` nas demais. Seleção: checkbox mestre `checked`/`indeterminate` e barra `[data-dt-bulk]` visível quando contagem > 0. Empty state: `[data-dt-empty]` visível quando 0 linhas passam no filtro.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-dt-sort]` alterna direção ou troca coluna ordenada. `input` em `[data-dt-search]` e `change` em `[data-dt-status]` filtram e re-renderizam. `change` em `[data-dt-all]` ou checkboxes de linha sincronizam seleção e barra em lote. `click` em `[data-dt-reset]` limpa busca e status restaurando todas as linhas.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Re-renderização instantânea sem animações que atrasem digitação na busca. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Sem animações dependentes de movimento.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--dt-surface`, `--dt-surface-2`, `--dt-ink`, `--dt-muted`, `--dt-line`, `--dt-accent`, `--dt-ok-bg`, `--dt-ok-fg`, `--dt-warn-bg`, `--dt-warn-fg`, `--dt-err-bg`, `--dt-err-fg`), sobrescritos no seletor `html.is-dark [data-pattern="data-table"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `aria-sort` dinâmico nos `<th>`, `aria-label` em todos os checkboxes e filtros, badges com texto + cor + ponto indicador e anúncio de contagem em `[data-dt-cue]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.dt-scroller` encapsula `overflow-x: auto` da tabela (`min-width: 520px`) dentro da largura da tela, garantindo 0px de overflow na página.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Filtrar para um termo inexistente mostra `[data-dt-empty]` com botão «Limpar filtros»; desmarcar uma linha estando todas marcadas coloca o checkbox mestre em `indeterminate`.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-10` de `application/styles/a2-dados-feedback.css`, o bloco `A2-10` de `application/scripts/a2-dados-feedback.js` e o miolo do `.pattern__stage` em `application/componentes.html#data-table`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
