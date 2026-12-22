# Feature, Benefits & Alternating Image/Text Sections (`W2-05`)

- **ID:** `feature-benefits`
- **Segmento:** Website (`website`)
- **Categoria:** Apresentação de Conteúdo (`conteudo`)
- **Demonstração ao vivo:** `website/conteudo.html#feature-benefits`
- **Arquivos:** `website/styles/w2-conteudo.css` · `website/scripts/w2-conteudo.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Conjunto de três variações de apresentação de valor: grade de recursos com ícones SVG inline, lista de benefícios com métricas e blocos alternados imagem/texto (zigue-zague).
- **Quando usar:** Seções intermediárias de produto ou serviço explicando funcionalidades e ganhos concretos.
- **Quando evitar:** Não misturar as três variações empilhadas sem hierarquia na mesma dobra; escolha a que melhor responde à etapa do leitor.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="feature-benefits"]` → `.fb-stage` → `[data-variant-tabs]` + painéis `.fb-grid` (3 `.fb-card`), `ul.fb-benefits` (`.fb-benefit`) e `.fb-zigzag` (`.fb-row` / `.fb-row--rev`).
- **Obrigatórios:** Escopo `[data-pattern="feature-benefits"]`; opcionalmente `[data-variant-tabs]` e `[data-variant-panel]` quando exibido em abas.
- **HTML mínimo:**

```html
<div data-pattern="feature-benefits">
  <div class="fb-grid">
    <article class="fb-card">
      <span class="fb-icon" aria-hidden="true"><svg viewBox="0 0 24 24">...</svg></span>
      <h3>Isolamento real</h3>
      <p>Tokens locais e zero vazamento.</p>
    </article>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Layout puramente declarativo em CSS Grid e Flexbox; na demonstração, as abas `[data-variant-tabs]` alternam entre as três variações sem recarregar a página.
- **Estados:** Aba selecionada (`aria-selected="true"`) e painel visível vs `hidden`.
- **Eventos:** Interação de abas gerenciada por `00-shell.js` na demonstração; em produção, cada variação funciona sem JavaScript.

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="feature-benefits"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--fb-bg: #fffdf9`, `--fb-surface: #f7f3ec`, `--fb-ink: #1c1714`, `--fb-muted: #6e6258`, `--fb-accent: #c85236`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` ajusta para `--fb-bg: #1d1a17`, `--fb-surface: #26221e`, `--fb-ink: #f4efe8`, `--fb-accent: #e06a4f`.

---

## 5. Movimento e performance

- **Animações:** Sem animações contínuas; renderização estática com CLS zero.
- **Reduced motion:** Sem movimento automático; compatível integralmente com `prefers-reduced-motion: reduce`.

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** `<article>`, `<ul>`/`<li>`, ícones decorativos com `aria-hidden="true"` e hierarquia sequencial de títulos (`h2` → `h3`).

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** Em `<= 720px`, `.fb-grid` e `.fb-row` passam para 1 coluna, `.fb-row--rev .fb-media` reseta `order: 0` (imagem sempre acima do texto) e `.fb-benefit` empilha métrica + texto.

---

## 8. Casos de borda e extração

- **Casos de borda:** Títulos longos quebram normalmente sem estourar largura graças a `minmax(0, 1fr)`.
- **Extração mínima:** Extrair bloco `05. FEATURE, BENEFITS & ALTERNATING IMAGE/TEXT` de `website/styles/w2-conteudo.css` e o HTML da variação desejada; nenhum JS obrigatório.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="feature-benefits"]`; atributos obrigatórios: Escopo `[data-pattern="feature-benefits"]`; opcionalmente `[data-variant-tabs]` e `[data-variant-panel]` quando exibido em abas.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Aba selecionada (`aria-selected="true"`) e painel visível vs `hidden`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Interação de abas gerenciada por `00-shell.js` na demonstração; em produção, cada variação funciona sem JavaScript.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Sem animações contínuas; renderização estática com CLS zero.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Sem movimento automático; compatível integralmente com `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--fb-bg: #fffdf9`, `--fb-surface: #f7f3ec`, `--fb-ink: #1c1714`, `--fb-muted: #6e6258`, `--fb-accent: #c85236`. Escuro: `html.is-dark` ajusta para `--fb-bg: #1d1a17`, `--fb-surface: #26221e`, `--fb-ink: #f4efe8`, `--fb-accent: #e06a4f`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<article>`, `<ul>`/`<li>`, ícones decorativos com `aria-hidden="true"` e hierarquia sequencial de títulos (`h2` → `h3`).
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, `.fb-grid` e `.fb-row` passam para 1 coluna, `.fb-row--rev .fb-media` reseta `order: 0` (imagem sempre acima do texto) e `.fb-benefit` empilha métrica + texto.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Títulos longos quebram normalmente sem estourar largura graças a `minmax(0, 1fr)`.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `05. FEATURE, BENEFITS & ALTERNATING IMAGE/TEXT` de `website/styles/w2-conteudo.css` e o HTML da variação desejada; nenhum JS obrigatório.
