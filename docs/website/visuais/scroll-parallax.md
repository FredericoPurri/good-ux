# Scroll Reveals & Parallax

## 1. Identificação
- **ID:** `scroll-parallax`
- **Número:** `W3-07`
- **Segmento / Categoria:** `website` / `visuais` (Elementos Visuais Complementares)
- **Demo:** `website/visuais.html#scroll-parallax`
- **Arquivos:** `website/styles/w3-visuais.css` · `website/scripts/w3-visuais.js`
- **Variações:** Revelação & stagger (`sp-reveal`), Parallax em camadas (`sp-parallax`)

## 2. Estrutura
- Raiz `[data-pattern="scroll-parallax"]` com barra `.sp-toolbar` contendo progresso `[data-sp-bar]` e botão `[data-sp-reset]` («Reiniciar»).
- Painel `sp-reveal`: contêiner rolável `[data-sp-scroller]` (`tabindex="0"`) com 5 cartões `[data-sp-card]` escalonados via `--sp-delay`.
- Painel `sp-parallax`: contêiner rolável `[data-sp-px-scroller]` com camadas decorativas `[data-sp-px-back]` e `[data-sp-px-mid]`.

## 3. Comportamento
- `IntersectionObserver` com `root: scroller` e `threshold: 0.2` adiciona `.is-visible` e chama `unobserve()` uma única vez por cartão.
- Listener `scroll` com `{ passive: true }` atualiza a largura de `[data-sp-bar]` e os deslocamentos `translate3d` das camadas de parallax.
- Botão `[data-sp-reset]` devolve `scrollTop = 0` nos dois palcos, limpa deslocamentos, remove `.is-visible` (quando não reduzido) e reconecta o observer.

## 4. Contrato Visual
- Tokens locais `--sp-surface`, `--sp-bg`, `--sp-ink`, `--sp-ink-2`, `--sp-line`, `--sp-accent` com suporte a `html.is-dark`.
- Cartões usam deslocamento curto (`18px`) e atrasos curtos (`0..200ms`) para leitura ágil.

## 5. Responsividade
- Palcos têm altura fixa confortável (`270px`) com `overflow-y: auto` e zero overflow horizontal em desktop e mobile (`390px`).

## 6. Acessibilidade
- Palcos roláveis possuem `tabindex="0"` e `aria-label` para rolagem por teclado (setas/PageDown); botão «Reiniciar» nativo; feedback em `[data-sp-status]` (`role="status" aria-live="polite"`); camadas decorativas com `aria-hidden="true"`.

## 7. Extração
- Extrair `[data-pattern="scroll-parallax"]` de `website/styles/w3-visuais.css`, IIFE `07. Scroll Reveals & Parallax` de `website/scripts/w3-visuais.js` e os palcos desejados.

## 8. Cuidados
- Nunca ocultar conteúdo permanentemente sem fallback: quando `IntersectionObserver` não existir ou `prefers-reduced-motion: reduce` estiver ativo, todos os cartões nascem com `.is-visible`.

## 9. REPRODUCTION CONTRACT
1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Raiz `[data-pattern="scroll-parallax"]`; atributos `[data-sp-scroller]`, `[data-sp-card]`, `[data-sp-bar]`, `[data-sp-reset]`, `[data-sp-px-scroller]`, `[data-sp-px-back]`, `[data-sp-px-mid]` e `[data-sp-status]`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Cartões alternam entre oculto e `.is-visible`; barra `[data-sp-bar]` varia `width` de `0%` a `100%`; camadas parallax recebem `transform: translate3d`; painéis alternam `hidden`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Rolar com roda, toque ou teclas no palco focado dispara `scroll` (atualiza progresso/parallax) e interseções (adiciona `.is-visible`); clicar/acionar «Reiniciar» zera `scrollTop`, reconecta observer e anuncia em `[data-sp-status]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   `opacity` e `transform` em `0.45s ease` nos cartões, `width` em `0.1s linear` na barra interna e `transform: translate3d` nas camadas decorativas; nenhuma caixa muda altura ou largura no fluxo (zero CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS força `opacity: 1; transform: none; transition: none;` nos cartões; JS detecta `matchMedia('(prefers-reduced-motion: reduce)')`, mantém todos os cartões visíveis sem observer e ignora deslocamentos de parallax.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--sp-surface`, `--sp-bg`, `--sp-ink`, `--sp-ink-2`, `--sp-line` e `--sp-accent` trocam automaticamente em `html.is-dark`, preservando contraste dos cartões e da barra de progresso.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Palcos com `tabindex="0"` e `aria-label`, botão nativo «Reiniciar», camadas decorativas com `aria-hidden="true"`, `:focus-visible` de 2px e região viva `[data-sp-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Palcos roláveis verticais com `overflow: hidden` horizontal no canvas de parallax impedem vazamento dos orbes; botão «Reiniciar» mantém `min-height: 36px`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Cliques repetidos em «Reiniciar» chamam `io.disconnect()` antes de recriar o observer, evitando observadores duplicados; `Math.max(1, scrollHeight - clientHeight)` evita divisão por zero.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="scroll-parallax"]` de `website/styles/w3-visuais.css`, IIFE `07. Scroll Reveals & Parallax` de `website/scripts/w3-visuais.js` e os contêineres roláveis; omitir `00-base.css`, `00-shell.js` e `.pattern`.
