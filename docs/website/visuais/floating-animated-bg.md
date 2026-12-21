# Floating & Animated BG

## 1. Identificação
- **ID:** `floating-animated-bg`
- **Número:** `W3-08`
- **Segmento / Categoria:** `website` / `visuais` (Elementos Visuais Complementares)
- **Demo:** `website/visuais.html#floating-animated-bg`
- **Arquivos:** `website/styles/w3-visuais.css` · `website/scripts/w3-visuais.js`
- **Variações:** Aurora em canvas (`fa-aurora`), Flutuantes CSS (`fa-float`)

## 2. Estrutura
- Raiz `[data-pattern="floating-animated-bg"]` com botão obrigatório `[data-fa-toggle]` (`aria-pressed`) e região viva `[data-fa-status]`.
- Painel `fa-aurora`: `<canvas class="fa-canvas" width="480" height="220" data-fa-canvas aria-hidden="true">` atrás de placa escura translúcida `.fa-overlay`.
- Painel `fa-float`: 3 orbes CSS `.fa-orb` (`aria-hidden="true"`) atrás do texto `.fa-float-copy`.

## 3. Comportamento
- Inicia reproduzindo quando movimento não está reduzido; inicia pausado (`paused = true`) quando `prefers-reduced-motion: reduce`.
- Clique em `[data-fa-toggle]` alterna `paused`, atualiza `.is-paused` na raiz (que pausa `keyframes faFloat` via `animation-play-state: paused`), chama `cancelAnimationFrame` ou retoma `requestAnimationFrame` no canvas, mantendo o último quadro desenhado sem piscar.

## 4. Contrato Visual
- Tokens locais `--fa-surface`, `--fa-bg`, `--fa-ink`, `--fa-ink-2`, `--fa-line`, `--fa-accent` com override em `html.is-dark`.
- Palco da aurora mantém fundo escuro `#1b1714` e placa `rgba(20,17,15,0.7)` para contraste alto em ambos os temas.

## 5. Responsividade
- Palcos têm `overflow: hidden` e `min-height: 210px`; canvas preenche `100%` do contêiner sem causar overflow horizontal em `390px`.

## 6. Acessibilidade
- Controle «Pausar animação» / «Reproduzir animação» visível e acessível por teclado com `aria-pressed="false"|"true"` (WCAG 2.2.2 Pause, Stop, Hide), `aria-hidden="true"` em canvas e orbes, e anúncios em `role="status" aria-live="polite"`.

## 7. Extração
- Extrair `[data-pattern="floating-animated-bg"]` de `website/styles/w3-visuais.css`, IIFE `08. Floating & Animated BG` de `website/scripts/w3-visuais.js` e o botão + palco desejado.

## 8. Cuidados
- Nunca remover o botão Pausar/Reproduzir em animações ambientais contínuas; sempre cancelar `requestAnimationFrame` ao pausar para não desperdiçar CPU/bateria.

## 9. REPRODUCTION CONTRACT
1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Raiz `[data-pattern="floating-animated-bg"]`; atributos `[data-fa-toggle]`, `[data-fa-canvas]` e `[data-fa-status]`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Raiz alterna classe `.is-paused`; botão `[data-fa-toggle]` alterna `aria-pressed="false"` («Pausar animação») e `aria-pressed="true"` («Reproduzir animação»); painéis alternam `hidden`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique ou Enter/Espaço em `[data-fa-toggle]` inverte `paused`, alterna `.is-paused`, atualiza `aria-pressed` e rótulo, cancela ou retoma o loop `requestAnimationFrame` e anuncia o estado em `[data-fa-status]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Gradientes desenhados no `<canvas>` e `transform: translate3d/scale` nos orbes (`7s..9s ease-in-out infinite alternate`); dimensões dos palcos e do texto permanecem fixas (zero CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS desativa `animation: none` nos orbes; JS inicializa `paused = true`, desenha um único quadro estático no canvas sem iniciar `requestAnimationFrame` e ajusta `aria-pressed="true"`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--fa-surface`, `--fa-bg`, `--fa-ink`, `--fa-ink-2`, `--fa-line` e `--fa-accent` adaptam botão e palco flutuante em `html.is-dark`; a aurora preserva placa escura legível em ambos os temas.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Botão nativo com `aria-pressed`, rótulo dinâmico claro, `:focus-visible` de 2px, `aria-hidden="true"` no canvas e nos orbes, e região viva `[data-fa-status]` com `role="status" aria-live="polite"`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Botão mantém `min-height: 38px`, palcos aplicam `overflow: hidden` e texto usa `max-width` flexível com 0px de overflow em `390px`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Cliques rápidos alternando pausa/reprodução cancelam `rafId` antes de zerá-lo, impedindo múltiplos loops `requestAnimationFrame` concorrentes; ausência de contexto 2D é protegida por guarda `if (!canvas || !ctx) return`.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="floating-animated-bg"]` de `website/styles/w3-visuais.css`, IIFE `08. Floating & Animated BG` de `website/scripts/w3-visuais.js` e o botão + palco escolhido; omitir `00-base.css`, `00-shell.js` e `.pattern`.
