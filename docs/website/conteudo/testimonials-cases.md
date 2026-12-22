# Testimonials & Case Studies (`W2-08`)

- **ID:** `testimonials-cases`
- **Segmento:** Website (`website`)
- **Categoria:** Apresentação de Conteúdo (`conteudo`)
- **Demonstração ao vivo:** `website/conteudo.html#testimonials-cases`
- **Arquivos:** `website/styles/w2-conteudo.css` · `website/scripts/w2-conteudo.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Grade de depoimentos filtrável por perfil (Todos, Produto, Engenharia, Design) e cartão de estudo de caso estruturado em Desafio → Solução → Resultado com métricas.
- **Quando usar:** Páginas comerciais e institucionais que combinam prova social rápida com evidência aprofundada.
- **Quando evitar:** Não publicar depoimentos anônimos sem contexto ou estudos de caso sem resultado verificável.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="testimonials-cases"]` → `.tc-stage` → painéis `tc-quotes` (`.tc-filters`, `.tc-grid` → `article[data-tc-role]`) e `tc-case` (`.tc-case-steps` + `dl.tc-case-metrics`).
- **Obrigatórios:** `data-tc-filter`, `data-tc-role`, `data-tc-status`, `aria-pressed`.
- **HTML mínimo:**

```html
<div data-pattern="testimonials-cases">
  <button type="button" data-tc-filter="engenharia" aria-pressed="false">Engenharia</button>
  <article class="tc-quote" data-tc-role="engenharia"><blockquote>...</blockquote></article>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Clicar em `[data-tc-filter]` compara o valor com `data-tc-role` de cada cartão, aplica `hidden` nos não correspondentes e anuncia a contagem em `[data-tc-status]`.
- **Estados:** Filtro ativo (`.is-active`, `aria-pressed="true"`); depoimento visível vs `hidden`.
- **Eventos:** `click` nos botões `[data-tc-filter]`.

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="testimonials-cases"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--tc-bg: #fffdf9`, `--tc-surface: #f7f3ec`, `--tc-ink: #1c1714`, `--tc-muted: #6e6258`, `--tc-accent: #c85236`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` usa `--tc-bg: #1d1a17`, `--tc-surface: #26221e`, `--tc-ink: #f4efe8`, `--tc-accent: #e06a4f`.

---

## 5. Movimento e performance

- **Animações:** Filtragem instantânea sem transições que causem reflow prolongado.
- **Reduced motion:** Sem animações contínuas; totalmente compatível com `prefers-reduced-motion: reduce`.

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** `<blockquote>` + `<footer>` nos depoimentos, `aria-pressed` nos filtros, `<dl>` nas métricas do estudo de caso e `[data-tc-status]` (`role="status" aria-live="polite"`).

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** Em `<= 720px`, `.tc-grid` e `.tc-case-steps` colapsam para 1 coluna mantendo leitura confortável.

---

## 8. Casos de borda e extração

- **Casos de borda:** Selecionar o filtro `all` restaura todos os cartões; filtros sem itens anunciam `0 depoimentos visíveis`.
- **Extração mínima:** Extrair bloco `08. TESTIMONIALS & CASE STUDIES` de `website/styles/w2-conteudo.css` e IIFE `08. Testimonials & Case Studies` de `website/scripts/w2-conteudo.js`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="testimonials-cases"]`; atributos obrigatórios: `data-tc-filter`, `data-tc-role`, `data-tc-status`, `aria-pressed`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Filtro ativo (`.is-active`, `aria-pressed="true"`); depoimento visível vs `hidden`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` nos botões `[data-tc-filter]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Filtragem instantânea sem transições que causem reflow prolongado.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Sem animações contínuas; totalmente compatível com `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--tc-bg: #fffdf9`, `--tc-surface: #f7f3ec`, `--tc-ink: #1c1714`, `--tc-muted: #6e6258`, `--tc-accent: #c85236`. Escuro: `html.is-dark` usa `--tc-bg: #1d1a17`, `--tc-surface: #26221e`, `--tc-ink: #f4efe8`, `--tc-accent: #e06a4f`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<blockquote>` + `<footer>` nos depoimentos, `aria-pressed` nos filtros, `<dl>` nas métricas do estudo de caso e `[data-tc-status]` (`role="status" aria-live="polite"`).
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, `.tc-grid` e `.tc-case-steps` colapsam para 1 coluna mantendo leitura confortável.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Selecionar o filtro `all` restaura todos os cartões; filtros sem itens anunciam `0 depoimentos visíveis`.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `08. TESTIMONIALS & CASE STUDIES` de `website/styles/w2-conteudo.css` e IIFE `08. Testimonials & Case Studies` de `website/scripts/w2-conteudo.js`.
