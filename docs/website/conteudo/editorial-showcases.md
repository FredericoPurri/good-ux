# Editorial, Product & Service Showcases (`W2-06`)

- **ID:** `editorial-showcases`
- **Segmento:** Website (`website`)
- **Categoria:** Apresentação de Conteúdo (`conteudo`)
- **Demonstração ao vivo:** `website/conteudo.html#editorial-showcases`
- **Arquivos:** `website/styles/w2-conteudo.css` · `website/scripts/w2-conteudo.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Duas variações complementares: vitrine interativa de produto/serviço com seletor de destaque e layout editorial longo com capitular e pull-quote.
- **Quando usar:** Páginas de produto complexo, serviços consultivos ou narrativas editoriais de aprofundamento.
- **Quando evitar:** Não sobrecarregar o seletor com mais de 5 itens para não competir com o painel de detalhe.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="editorial-showcases"]` → `.es-stage` → `.es-showcase` (`.es-picker` → `button[data-es-pick]` + `.es-display` → `article[data-es-detail]`) e `article.es-article` (`.es-prose` + `blockquote.es-pullquote`).
- **Obrigatórios:** `data-es-pick`, `data-es-detail`, `data-es-status`, `aria-pressed`.
- **HTML mínimo:**

```html
<div data-pattern="editorial-showcases">
  <div class="es-showcase">
    <button type="button" class="es-pick is-active" data-es-pick="0" aria-pressed="true">01 · Sistema</button>
    <article class="es-detail" data-es-detail="0">...</article>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Clicar em `[data-es-pick]` marca o botão com `.is-active` e `aria-pressed="true"`, exibe apenas o painel `[data-es-detail]` correspondente (demais recebem `hidden`) e atualiza `[data-es-status]`.
- **Estados:** Item selecionado (`.is-active`, `aria-pressed="true"`, painel `hidden = false`) vs inativo (`aria-pressed="false"`, `hidden = true`).
- **Eventos:** `click` nos botões `[data-es-pick]` (teclado `Enter`/`Space` nativo de `<button>`).

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="editorial-showcases"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--es-bg: #fffdf9`, `--es-surface: #f7f3ec`, `--es-ink: #1c1714`, `--es-muted: #6e6258`, `--es-accent: #c85236`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` usa `--es-bg: #1d1a17`, `--es-surface: #26221e`, `--es-ink: #f4efe8`, `--es-accent: #e06a4f`.

---

## 5. Movimento e performance

- **Animações:** Troca instantânea de painéis sem salto horizontal; sem animações bloqueantes.
- **Reduced motion:** Sem transições ou animações contínuas; respeita `prefers-reduced-motion: reduce` por construção.

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** `role="group" aria-label` no seletor, `aria-pressed` nos botões, `<dl>` para especificações, `<blockquote>` + `<cite>` na pull-quote e região viva `[data-es-status]`.

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** Em `<= 720px`, `.es-showcase`, `.es-article-grid` e `.es-specs` colapsam para 1 coluna sem overflow horizontal.

---

## 8. Casos de borda e extração

- **Casos de borda:** Reclicar no item já ativo mantém estado consistente sem ocultar o painel atual.
- **Extração mínima:** Extrair bloco `06. EDITORIAL, PRODUCT & SERVICE SHOWCASES` de `website/styles/w2-conteudo.css` e IIFE `06. Editorial & Product Showcases` de `website/scripts/w2-conteudo.js`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="editorial-showcases"]`; atributos obrigatórios: `data-es-pick`, `data-es-detail`, `data-es-status`, `aria-pressed`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Item selecionado (`.is-active`, `aria-pressed="true"`, painel `hidden = false`) vs inativo (`aria-pressed="false"`, `hidden = true`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` nos botões `[data-es-pick]` (teclado `Enter`/`Space` nativo de `<button>`).
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Troca instantânea de painéis sem salto horizontal; sem animações bloqueantes.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Sem transições ou animações contínuas; respeita `prefers-reduced-motion: reduce` por construção.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--es-bg: #fffdf9`, `--es-surface: #f7f3ec`, `--es-ink: #1c1714`, `--es-muted: #6e6258`, `--es-accent: #c85236`. Escuro: `html.is-dark` usa `--es-bg: #1d1a17`, `--es-surface: #26221e`, `--es-ink: #f4efe8`, `--es-accent: #e06a4f`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="group" aria-label` no seletor, `aria-pressed` nos botões, `<dl>` para especificações, `<blockquote>` + `<cite>` na pull-quote e região viva `[data-es-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, `.es-showcase`, `.es-article-grid` e `.es-specs` colapsam para 1 coluna sem overflow horizontal.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Reclicar no item já ativo mantém estado consistente sem ocultar o painel atual.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `06. EDITORIAL, PRODUCT & SERVICE SHOWCASES` de `website/styles/w2-conteudo.css` e IIFE `06. Editorial & Product Showcases` de `website/scripts/w2-conteudo.js`.
