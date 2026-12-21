# Trust & Social Proof

## 1. Identificação
- **ID:** `trust-social-proof`
- **Número:** `W3-04`
- **Segmento / Categoria:** `website` / `conversao` (Conversão e Comunicação)
- **Demo:** `website/conversao.html#trust-social-proof`
- **Arquivos:** `website/styles/w3-conversao.css` · `website/scripts/w3-conversao.js`
- **Variações:** Selos & Métricas (`tr-seals`), Prova social (`tr-social`)

## 2. Estrutura
- Raiz `[data-pattern="trust-social-proof"]` com abas `[data-variant-tabs]`.
- Painel `tr-seals`: grade de 4 cartões `.tr-seal` (segurança, garantia, avaliação com 5 estrelas SVG agrupadas e disponibilidade).
- Painel `tr-social`: avatares SVG inline sobrepostos `.tr-avatars`, selo ativo `.tr-live-pill`, `<blockquote class="tr-quote">` e feed de atividade `[data-tr-activity]` com botão `[data-tr-next]`.

## 3. Comportamento
- Sem auto-ticker nem pop-ups intrusivos: o usuário aciona `[data-tr-next]` para ciclar os registros recentes em `[data-tr-activity]`.

## 4. Contrato Visual
- Tokens locais `--tr-bg`, `--tr-surface`, `--tr-ink`, `--tr-ink-2`, `--tr-line`, `--tr-accent`, `--tr-star`, `--tr-ok` com override em `html.is-dark`.

## 5. Responsividade
- `.tr-strip` usa 4 colunas em desktop, 2 colunas em `<= 900px` e 1 coluna em `<= 560px`, com 0px de overflow horizontal.

## 6. Acessibilidade
- Conjunto de estrelas agrupado em `<div class="tr-stars" role="img" aria-label="Nota média 4,9 de 5 estrelas">` com cada `<svg aria-hidden="true">`; avatares agrupados com único `role="img" aria-label`; atividade recente em `role="status" aria-live="polite"`.

## 7. Extração
- Extrair `.tr-strip` e/ou `.tr-social`, bloco `[data-pattern="trust-social-proof"]` de `website/styles/w3-conversao.css` e IIFE `04. Trust & Social Proof` de `website/scripts/w3-conversao.js`.

## 8. Cuidados
- Evitar avatares externos `http(s)://`; usar SVG inline/data-URI para 100% offline. Não criar notificações flutuantes automáticas que distraiam leitura.

## 9. REPRODUCTION CONTRACT
1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Raiz `[data-pattern="trust-social-proof"]`; atributos `[data-tr-activity]` e `[data-tr-next]` na variação de prova social.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Abas alternam `aria-selected="true"|"false"` e painéis alternam `hidden`; o feed cicla o índice `0..2` atualizando o texto de `[data-tr-activity]`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique ou Enter/Espaço nas abas troca entre selos e prova social; clique ou Enter/Espaço em `[data-tr-next]` avança `idx = (idx + 1) % events.length` e anuncia o novo registro.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Nenhuma propriedade geométrica é animada; os cartões mantêm grade fixa sem CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Por não usar timers automáticos nem animações contínuas, já é totalmente compatível com `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro usa `--tr-surface: #ffffff`, `--tr-star: #d4891c`, `--tr-ok: #1f7a4c`; `html.is-dark` ajusta para `--tr-surface: #24201c`, `--tr-star: #f2b441`, `--tr-ok: #4cc38a`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<article>`, `<blockquote>` + `<footer>`, `role="img"` com `aria-label` consolidado para estrelas e avatares, `aria-hidden="true"` em SVGs decorativos, `:focus-visible` de 2px e `role="status" aria-live="polite"`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.tr-strip` quebra 4→2→1 colunas; `.tr-social-head` e `.tr-feed` usam `flex-wrap: wrap`; botão `[data-tr-next]` mantém `min-height: 36px`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Cliques rápidos em `[data-tr-next]` apenas avançam o módulo da lista sem timer pendente; ausência de `[data-tr-next]` ou `[data-tr-activity]` não gera erro.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="trust-social-proof"]` de `website/styles/w3-conversao.css`, IIFE `04. Trust & Social Proof` de `website/scripts/w3-conversao.js` e os blocos `.tr-strip`/`.tr-social`; omitir `00-base.css`, `00-shell.js` e `.pattern`.
