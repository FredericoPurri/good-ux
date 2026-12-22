# A2-11 · Statistics Cards & Progress Indicators

> Contrato canônico de reprodução do Ateliê (`docs/application/dados/kpi-progress-cards.md`).
> Fonte de verdade: `application/styles/a2-dados-feedback.css`, `application/scripts/a2-dados-feedback.js` e `<section id="kpi-progress-cards">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Statistics Cards & Progress Indicators (`A2-11`)
- **ID / Escopo:** `kpi-progress-cards` (`[data-pattern="kpi-progress-cards"]`)
- **Categoria:** `dados` (Dados)
- **Segmento:** `application`
- **Descrição:** Cartões de KPI com tendência (alta/baixa/estável) e troca de período (7d/30d/90d), barras lineares, anel circular SVG com stroke-dashoffset e indicador de passos.
- **Objetivo:** Resumir métricas operacionais e avanço de metas em um painel compacto 100% offline sem biblioteca de gráficos.
- **Casos de utilização:**
  - Topo de dashboards gerenciais, acompanhamento de SLA e metas de produção.
  - **Quando não usar:** Misturar períodos diferentes no mesmo bloco sem indicar claramente qual janela está ativa.
- **Relacionados:**
- `index.html#charts` — **11 · Charts** (`docs/application/dados/charts.md`)
- `index.html#number-odometer` — **20 · Number odometer** (`docs/application/dados/number-odometer.md`)
- `#data-table` — **A2-10 · Data Table** (`docs/application/dados/data-table.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Alternador de período `[data-kp-period="7d|30d|90d"]`.
  - Grade `.kp-cards` com 3 `<article class="kp-card">` (`[data-kp-val]`, `[data-kp-delta]`, `[data-kp-bar]`).
  - Bloco inferior `.kp-lower` com anel SVG `.kp-ring` (`[data-kp-ring]`, `[data-kp-ring-pct]`) e stepper `<ol class="kp-stepper">` (`[data-kp-step="1..4"]`).
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="kpi-progress-cards"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="kpi-progress-cards"`, `data-kp-period`, `data-kp-val`, `data-kp-delta`, `data-kp-bar`, `data-kp-ring`, `data-kp-ring-pct`, `data-kp-step`, `data-kp-cue`, `aria-pressed`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="kpi-progress-cards"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-dados-feedback.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="kpi-progress-cards">
  <button type="button" data-kp-period="7d" aria-pressed="true">7 dias</button>
  <article class="kp-card"><span data-kp-val="orders">148</span><span data-kp-delta="orders">+12%</span><div class="kp-linear"><div class="kp-linear__fill" data-kp-bar="orders"></div></div></article>
  <svg viewBox="0 0 78 78"><circle class="kp-ring__fill" cx="39" cy="39" r="31" data-kp-ring></circle></svg>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--kp-surface`, `--kp-surface-2`, `--kp-ink`, `--kp-muted`, `--kp-line`, `--kp-accent`, `--kp-up`, `--kp-down`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="kpi-progress-cards"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="kpi-progress-cards"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Período ativo: `aria-pressed="true"`.
- Tendência: `.kp-delta--up`, `.kp-delta--down` ou `.kp-delta--flat`.
- Passos: `.is-done` para marcos concluídos e `.is-active` para o marco atual.

---

## 5. Comportamento e Eventos

- `click` em `[data-kp-period]` atualiza os 3 KPIs, larguras das barras, `stroke-dashoffset` do anel SVG (`2 * π * 31`) e classes dos 4 passos.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Barras lineares transitam `width` em 240ms e o anel SVG transita `stroke-dashoffset` em 260ms; `tabular-nums` impede deslocamento horizontal.
- **Movimento reduzido:** CSS desliga `transition` em `.kp-linear__fill` e `.kp-ring__fill`.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** `aria-pressed` no seletor de período, `aria-label` no grupo, no anel e no stepper, e resumo anunciado via `[data-kp-cue]`.
- **Responsividade (mobile `<= 720px`):** Abaixo de 720px, `.kp-cards` e `.kp-lower` passam para 1 coluna e `.kp-stepper` usa 2 colunas.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Chave de período desconhecida faz fallback seguro para `7d` sem NaN no `stroke-dashoffset`.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="kpi-progress-cards">` em `application/componentes.html` e o bloco `A2-11` de `application/styles/a2-dados-feedback.css` + `application/scripts/a2-dados-feedback.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="kpi-progress-cards"]` com os ganchos `data-pattern="kpi-progress-cards"`, `data-kp-period`, `data-kp-val`, `data-kp-delta`, `data-kp-bar`, `data-kp-ring`, `data-kp-ring-pct`, `data-kp-step`, `data-kp-cue`, `aria-pressed`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Período ativo: `aria-pressed="true"`. Tendência: `.kp-delta--up`, `.kp-delta--down` ou `.kp-delta--flat`. Passos: `.is-done` para marcos concluídos e `.is-active` para o marco atual.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-kp-period]` atualiza os 3 KPIs, larguras das barras, `stroke-dashoffset` do anel SVG (`2 * π * 31`) e classes dos 4 passos.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Barras lineares transitam `width` em 240ms e o anel SVG transita `stroke-dashoffset` em 260ms; `tabular-nums` impede deslocamento horizontal. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS desliga `transition` em `.kp-linear__fill` e `.kp-ring__fill`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--kp-surface`, `--kp-surface-2`, `--kp-ink`, `--kp-muted`, `--kp-line`, `--kp-accent`, `--kp-up`, `--kp-down`), sobrescritos no seletor `html.is-dark [data-pattern="kpi-progress-cards"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `aria-pressed` no seletor de período, `aria-label` no grupo, no anel e no stepper, e resumo anunciado via `[data-kp-cue]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Abaixo de 720px, `.kp-cards` e `.kp-lower` passam para 1 coluna e `.kp-stepper` usa 2 colunas.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Chave de período desconhecida faz fallback seguro para `7d` sem NaN no `stroke-dashoffset`.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-11` de `application/styles/a2-dados-feedback.css`, o bloco `A2-11` de `application/scripts/a2-dados-feedback.js` e o miolo do `.pattern__stage` em `application/componentes.html#kpi-progress-cards`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
