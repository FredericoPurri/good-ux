# Pricing & Comparison Sections (`W2-10`)

- **ID:** `pricing-comparison`
- **Segmento:** Website (`website`)
- **Categoria:** Apresentação de Conteúdo (`conteudo`)
- **Demonstração ao vivo:** `website/conteudo.html#pricing-comparison`
- **Arquivos:** `website/styles/w2-conteudo.css` · `website/scripts/w2-conteudo.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Grade de 3 planos com alternador Mensal/Anual ao vivo, destaque do plano recomendado e tabela comparativa responsiva de recursos.
- **Quando usar:** Páginas de planos, assinaturas e licenças que exigem comparação clara de preços e escopo.
- **Quando evitar:** Não destacar mais de um plano como recomendado nem esconder a condição de cobrança anual.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="pricing-comparison"]` → `.pc-stage` → `.pc-billing-bar` (`button[data-pc-billing]`, `[data-pc-note]`) + `.pc-plans` (`.pc-plan` com `[data-pc-price]`) + `.pc-table-wrap` → `table.pc-table`.
- **Obrigatórios:** `data-pc-billing`, `data-pc-price`, `data-monthly`, `data-annual`, `data-pc-note`, `data-pc-choose`, `data-pc-status`.
- **HTML mínimo:**

```html
<div data-pattern="pricing-comparison">
  <button type="button" data-pc-billing="monthly" aria-pressed="true">Mensal</button>
  <button type="button" data-pc-billing="annual" aria-pressed="false">Anual -20%</button>
  <strong data-pc-price data-monthly="R$ 349" data-annual="R$ 279">R$ 349</strong>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Alternar `[data-pc-billing]` atualiza o texto de todos os `[data-pc-price]` com base em `data-monthly`/`data-annual`, troca a nota `[data-pc-note]` e anuncia os novos valores em `[data-pc-status]`.
- **Estados:** Ciclo `monthly` vs `annual` (`.is-active`, `aria-pressed="true"`); cartão recomendado (`.pc-plan--featured`).
- **Eventos:** `click` nos botões `[data-pc-billing]` e `[data-pc-choose]`.

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="pricing-comparison"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--pc-bg: #fffdf9`, `--pc-surface: #f7f3ec`, `--pc-ink: #1c1714`, `--pc-muted: #6e6258`, `--pc-accent: #c85236`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` usa `--pc-bg: #1d1a17`, `--pc-surface: #26221e`, `--pc-ink: #f4efe8`, `--pc-accent: #e06a4f`.

---

## 5. Movimento e performance

- **Animações:** Troca instantânea de valores com `font-variant-numeric: tabular-nums` evitando salto horizontal nos dígitos.
- **Reduced motion:** Sem animações contínuas; totalmente compatível com `prefers-reduced-motion: reduce`.

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** `role="group"` no seletor de ciclo, `aria-pressed`, tabela com `<caption>`, `<th scope="col">`, `<th scope="row">`, wrapper rolável focável (`tabindex="0" role="region"`) e `[data-pc-status]`.

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** Em `<= 720px`, `.pc-plans` passa para 1 coluna e `.pc-table-wrap` provê rolagem interna contida (`max-width: 100%; overflow-x: auto`), mantendo 0px de overflow na página em 390px.

---

## 8. Casos de borda e extração

- **Casos de borda:** Reclicar no ciclo ativo mantém os valores corretos; escolha de plano anuncia tanto o nome do plano quanto o ciclo atual.
- **Extração mínima:** Extrair bloco `10. PRICING & COMPARISON SECTIONS` de `website/styles/w2-conteudo.css` e IIFE `10. Pricing & Comparison Sections` de `website/scripts/w2-conteudo.js`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="pricing-comparison"]`; atributos obrigatórios: `data-pc-billing`, `data-pc-price`, `data-monthly`, `data-annual`, `data-pc-note`, `data-pc-choose`, `data-pc-status`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Ciclo `monthly` vs `annual` (`.is-active`, `aria-pressed="true"`); cartão recomendado (`.pc-plan--featured`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` nos botões `[data-pc-billing]` e `[data-pc-choose]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Troca instantânea de valores com `font-variant-numeric: tabular-nums` evitando salto horizontal nos dígitos.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Sem animações contínuas; totalmente compatível com `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--pc-bg: #fffdf9`, `--pc-surface: #f7f3ec`, `--pc-ink: #1c1714`, `--pc-muted: #6e6258`, `--pc-accent: #c85236`. Escuro: `html.is-dark` usa `--pc-bg: #1d1a17`, `--pc-surface: #26221e`, `--pc-ink: #f4efe8`, `--pc-accent: #e06a4f`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="group"` no seletor de ciclo, `aria-pressed`, tabela com `<caption>`, `<th scope="col">`, `<th scope="row">`, wrapper rolável focável (`tabindex="0" role="region"`) e `[data-pc-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, `.pc-plans` passa para 1 coluna e `.pc-table-wrap` provê rolagem interna contida (`max-width: 100%; overflow-x: auto`), mantendo 0px de overflow na página em 390px.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Reclicar no ciclo ativo mantém os valores corretos; escolha de plano anuncia tanto o nome do plano quanto o ciclo atual.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `10. PRICING & COMPARISON SECTIONS` de `website/styles/w2-conteudo.css` e IIFE `10. Pricing & Comparison Sections` de `website/scripts/w2-conteudo.js`.
