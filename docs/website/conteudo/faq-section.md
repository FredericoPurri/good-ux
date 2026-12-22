# FAQ Section (`W2-11`)

- **ID:** `faq-section`
- **Segmento:** Website (`website`)
- **Categoria:** Apresentação de Conteúdo (`conteudo`)
- **Demonstração ao vivo:** `website/conteudo.html#faq-section`
- **Arquivos:** `website/styles/w2-conteudo.css` · `website/scripts/w2-conteudo.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Acordeão acessível de perguntas frequentes com busca/filtro normalizado em tempo real, estado vazio e controle Expandir/Recolher tudo.
- **Quando usar:** Seções de suporte pré-venda, onboarding e páginas de preços onde respostas rápidas reduzem atrito.
- **Quando evitar:** Não esconder informações legais obrigatórias exclusivamente dentro de itens recolhidos.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="faq-section"]` → `.faq-stage` → `.faq-controls` (`input[data-faq-search]`, `button[data-faq-toggle-all]`) + `.faq-list` (`article[data-faq-item]` → `h3 > button[data-faq-q]` + `.faq-a`) + `[data-faq-empty]`.
- **Obrigatórios:** `data-faq-search`, `data-faq-toggle-all`, `data-faq-item`, `data-faq-q`, `aria-expanded`, `aria-controls`, `data-faq-empty`, `data-faq-status`.
- **HTML mínimo:**

```html
<div data-pattern="faq-section">
  <input type="search" data-faq-search placeholder="Buscar...">
  <button type="button" data-faq-toggle-all aria-pressed="false">Expandir tudo</button>
  <article data-faq-item>
    <h3><button type="button" data-faq-q aria-expanded="false" aria-controls="faq-a1">Pergunta</button></h3>
    <div class="faq-a" id="faq-a1" hidden><p>Resposta</p></div>
  </article>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Cada botão `[data-faq-q]` alterna `aria-expanded` e `hidden` do painel vinculado; `[data-faq-search]` filtra itens ignorando maiúsculas e acentos; `[data-faq-toggle-all]` expande ou recolhe todos os itens visíveis e `[data-faq-status]` anuncia a contagem.
- **Estados:** Item expandido (`aria-expanded="true"`, painel visível) vs recolhido (`aria-expanded="false"`, `hidden`); item filtrado (`hidden` no `<article>`); estado vazio (`[data-faq-empty]` visível quando 0 itens correspondem); botão global (`aria-pressed="true"|"false"`).
- **Eventos:** `click` em `[data-faq-q]` e `[data-faq-toggle-all]`; `input` em `[data-faq-search]`.

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="faq-section"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--faq-bg: #fffdf9`, `--faq-surface: #f7f3ec`, `--faq-ink: #1c1714`, `--faq-muted: #6e6258`, `--faq-accent: #c85236`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` usa `--faq-bg: #1d1a17`, `--faq-surface: #26221e`, `--faq-ink: #f4efe8`, `--faq-accent: #e06a4f`.

---

## 5. Movimento e performance

- **Animações:** Rotação de `45deg` no ícone `.faq-icon` em `180ms ease`; abertura do painel sem salto horizontal.
- **Reduced motion:** CSS aplica `transition: none` em `.faq-icon`.

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** `<label class="skip">` associado ao campo de busca, `<button>` dentro de `<h3>` com `aria-expanded` e `aria-controls`, foco visível de 2px e região viva `[data-faq-status]`.

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** Em `<= 720px`, campo de busca e botão global fazem wrap limpo com `min-height: 40px` e 0px de overflow horizontal.

---

## 8. Casos de borda e extração

- **Casos de borda:** Busca sem resultados exibe `[data-faq-empty]` e desarma `allOpen`; limpar o campo restaura todos os itens preservando o estado de abertura.
- **Extração mínima:** Extrair bloco `11. FAQ SECTION` de `website/styles/w2-conteudo.css` e IIFE `11. FAQ Section` de `website/scripts/w2-conteudo.js`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="faq-section"]`; atributos obrigatórios: `data-faq-search`, `data-faq-toggle-all`, `data-faq-item`, `data-faq-q`, `aria-expanded`, `aria-controls`, `data-faq-empty`, `data-faq-status`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Item expandido (`aria-expanded="true"`, painel visível) vs recolhido (`aria-expanded="false"`, `hidden`); item filtrado (`hidden` no `<article>`); estado vazio (`[data-faq-empty]` visível quando 0 itens correspondem); botão global (`aria-pressed="true"|"false"`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-faq-q]` e `[data-faq-toggle-all]`; `input` em `[data-faq-search]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Rotação de `45deg` no ícone `.faq-icon` em `180ms ease`; abertura do painel sem salto horizontal.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS aplica `transition: none` em `.faq-icon`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--faq-bg: #fffdf9`, `--faq-surface: #f7f3ec`, `--faq-ink: #1c1714`, `--faq-muted: #6e6258`, `--faq-accent: #c85236`. Escuro: `html.is-dark` usa `--faq-bg: #1d1a17`, `--faq-surface: #26221e`, `--faq-ink: #f4efe8`, `--faq-accent: #e06a4f`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<label class="skip">` associado ao campo de busca, `<button>` dentro de `<h3>` com `aria-expanded` e `aria-controls`, foco visível de 2px e região viva `[data-faq-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, campo de busca e botão global fazem wrap limpo com `min-height: 40px` e 0px de overflow horizontal.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Busca sem resultados exibe `[data-faq-empty]` e desarma `allOpen`; limpar o campo restaura todos os itens preservando o estado de abertura.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `11. FAQ SECTION` de `website/styles/w2-conteudo.css` e IIFE `11. FAQ Section` de `website/scripts/w2-conteudo.js`.
