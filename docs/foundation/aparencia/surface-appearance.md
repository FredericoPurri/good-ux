# Superfícies, Bordas & Elevação

## 1. Identificação

- **Nome:** Superfícies, Bordas & Elevação
- **ID / Escopo:** `surface-appearance` (`[data-pattern="surface-appearance"]`)
- **Categoria:** aparencia
- **Segmento:** `foundation`
- **Descrição:** Cartão de amostra que combina elevação de 0 a 4, raio, borda, tratamento de superfície e opacidade, com escala de elevações, tratamentos de fundo, divisórias e demonstração do contorno de foco.
- **Objetivo:** Definir como cartões, menus e diálogos se separam do fundo e qual sombra pertence a qual nível, sem perder o foco visível.
- **Casos de utilização:**
  - Escolher elevação e raio padrão de cartões.
  - Comparar superfícies sólida, tingida, vidro e contorno.
  - Revisar divisórias e fundos.
  - Quando **não** usar: para decorar todos os níveis com sombras pesadas.

---

## 2. Estrutura

- **Anatomia:** controles: grupo de elevação `[data-sf-elev]` 0..4, raio `[data-sf-radius]` (0–32, passo 2), borda `[data-sf-border]`, superfície `[data-sf-style]`, opacidade `[data-sf-opacity]` (40–100, passo 5); palco `[data-sf-stage]` com cartão `[data-sf-panel]`, botões e código `[data-sf-code]`; escala `[data-sf-elevs]`; fundos `.f1-bgs` e divisórias; status `[data-sf-status]`.
- **Hierarquia:** `.f1.f1-surface` → `.f1-controls--grid` + `[data-sf-stage]` → `[data-sf-panel]` + `[data-sf-elevs]` + `.f1-sub` + status.
- **Relação:** o cartão recebe `data-elev`, `data-border`, `data-style`, `--sf-radius` e `--sf-opacity`; o item da escala com o mesmo `data-level` recebe `.is-current`.
- **HTML:** trecho mínimo do miolo de `.pattern__stage`:

```html
<div class="f1 f1-surface">
  <div class="f1-controls f1-controls--grid">
    <div class="f1-seg" role="group" aria-labelledby="sf-elev-label" data-sf-elev-group>…0 1 2 3 4…</div>
    <input type="range" id="sf-radius" min="0" max="32" step="2" value="16" data-sf-radius>
    <select id="sf-border" data-sf-border>none | hairline | strong | dashed</select>
    <select id="sf-style" data-sf-style>solid | tinted | glass | outline</select>
    <input type="range" id="sf-opacity" min="40" max="100" step="5" value="100" data-sf-opacity>
  </div>
  <div class="f1-surface__stage" data-sf-stage>
    <article class="f1-panel" data-sf-panel data-elev="2" data-border="hairline" data-style="solid">…</article>
  </div>
  <ol class="f1-elevs" data-sf-elevs>…0 plana … 4 modal…</ol>
  <p class="f1-status" role="status" aria-live="polite" data-sf-status></p>
</div>
```

- **Obrigatórios:** `[data-pattern="surface-appearance"]`, `[data-sf-panel]`, `[data-sf-elev]`, `[data-sf-radius]`, `[data-sf-border]`, `[data-sf-style]`, `[data-sf-opacity]`, `[data-sf-radius-out]`, `[data-sf-opacity-out]`, `[data-sf-code]`, `[data-sf-elevs]`.
- **Opcionais:** fundos `.f1-bgs`, divisórias, botões de exemplo.

---

## 3. Comportamento

- **Funcionamento:** estado inicial elevação 2, raio 16 px, borda fio, superfície sólida, opacidade 100%. Cada mudança escreve atributos e variáveis no cartão, atualiza os `output`, o código «elevation-N · radius Xpx · border … · estilo · opacity N%» e marca o nível atual.
- **Estados:** `data-elev="0..4"` escolhe `--sf-e0..--sf-e4`; `data-border="none|hairline|strong|dashed"`; `data-style="solid|tinted|glass|outline"` (contorno remove a sombra); `.is-current` na escala; `aria-pressed` no botão de elevação.
- **Eventos:** `click` na elevação; `input` e `change` nos ranges; `change` nos selects.
- **Interações:** `input` atualiza sem anunciar; `change` atualiza e anuncia «Elevação N, raio X px, borda …, superfície …».
- **Transições:** sombra e raio transitam em 200 ms.
- **Regras:** elevação 0..4 sempre numa linha só (`flex-wrap: nowrap`, botões com `min-width: 32px`); o contorno de foco dos botões do cartão continua visível.
- **Exceções:** estilo contorno zera a sombra; opacidade mínima 40%.

---

## 4. Contrato Visual

- **Dimensões:** botões de elevação com mínimo de 32 px de largura; 44 px de altura em touch.
- **Proporções:** escala de 5 níveis lado a lado.
- **Espaçamentos:** controles com gap 12 × 16 px.
- **Posicionamento:** cartão centralizado no palco.
- **Tipografia:** `--f1-serif` no título do cartão, `--f1-mono` no código.
- **Cores:** tokens `--f1-*` e `--sf-*`; tingida usa `color-mix` com o acento; vidro com transparência.
- **Bordas:** fio 1 px, forte 2 px, tracejada 1 px; raio 0–32 px.
- **Sombras:** `--sf-e0` a `--sf-e4`, mais densas no escuro.
- **Animações:** sombra e raio em 200 ms.
- **Foco:** `.f1 :focus-visible` com `outline: 2px solid var(--f1-accent)` e `outline-offset: 3px`.
- **Tokens locais comuns:** `--f1-ink`, `--f1-ink-soft`, `--f1-muted`, `--f1-surface`, `--f1-line`, `--f1-line-strong`, `--f1-accent`, `--f1-accent-ink`, `--f1-accent-soft`, `--f1-second`, `--f1-ok`, `--f1-bad`, `--f1-serif`, `--f1-sans`, `--f1-mono`, `--f1-r` (14px) e `--f1-ease` (`cubic-bezier(0.2, 0.7, 0.2, 1)`), todos com fallback literal; `html.is-dark` redefine os de cor.

---

## 5. Responsividade

- **Desktop:** controles em linha; escala de elevações em 5 colunas.
- **Tablet:** controles quebram linha, mantendo 0..4 juntos.
- **Mobile:** controles empilham; fundos em 2 colunas até 720 px.
- **Alterações de estrutura:** fundos de 4 para 2 colunas.
- **Comportamentos em telas menores:** grupos segmentados quebram linha; em `pointer: coarse`, `.f1-seg__btn`, `.f1-btn` e `.f1-preset` recebem `min-height: 44px`. Nenhum palco gera rolagem horizontal da página (QA mobile 390 px: `scrollWidth` = 390).

---

## 6. Acessibilidade

- **Semântica:** `button`, `select`, `input type="range"`, `article`, `ol`, `hr`.
- **ARIA:** grupo de elevação com `aria-labelledby`; `aria-pressed`; divisória vertical `role="separator"`.
- **Teclado:** `Tab` percorre controles e botões do cartão; setas nos ranges e selects.
- **Foco:** `.f1 :focus-visible` mostra contorno de 2 px com afastamento de 3 px; a ordem de tabulação segue o DOM. Não há armadilha de foco (nenhum diálogo).
- **Leitores de tela:** status anuncia as mudanças no `change`; início: «Elevação 2, raio 16 px. Use Tab para ver o contorno de foco.»
- **Reduced motion:** o CSS (`@media (prefers-reduced-motion: reduce)`) reduz transições e animações de `.f1 *` para 0.01ms e remove o deslocamento de hover; o JS lê `matchMedia("(prefers-reduced-motion: reduce)")`. CSS zera as transições.

---

## 7. Extração

- **Arquivos:** `foundation/styles/f1-foundation.css` e `foundation/scripts/f1-foundation.js` (o CSS é escopado por `[data-pattern]`, então pode ir inteiro) e o miolo `.f1` de `.pattern__stage` desta ficha.
- **Dependências:** zero dependência externa, zero bundler, zero `fetch()`, JS clássico sem módulos; funciona 100% em `file://`. As fontes são pilhas do sistema com fallback (Georgia, Segoe UI, Consolas).
- **Instalação:** colar o `<div class="f1 ...">` dentro de um elemento com `data-pattern="surface-appearance"`; incluir `<link rel="stylesheet" href=".../f1-foundation.css">` e `<script defer src=".../f1-foundation.js">`. O script inicializa sozinho ao carregar.
- **Adaptação visual:** sobrescrever os tokens `--f1-*` (e os tokens próprios da ficha) em `[data-pattern="surface-appearance"]`, sem editar a lógica.
- **O que não remover:** a cerca `data-pattern="surface-appearance"`, os atributos `data-*` citados na seção 2, `aria-pressed` nos grupos segmentados e o `<p class="f1-status" role="status" aria-live="polite">`.
- **Variáveis personalizáveis:** `--sf-radius`, `--sf-opacity`, `--sf-e0..--sf-e4`, `--f1-*`.
- **O que substituir:** textos do cartão e botões de exemplo.

---

## 8. Cuidados

- **Erros comuns:** deixar o grupo 0..4 quebrar e cortar o «4».
- **Implementações incorretas:** remover o contorno de foco; sombra pesada em todos os níveis.
- **Comportamentos a preservar:** nível atual marcado na escala; código textual do estado.
- **Limitações:** `color-mix` e vidro dependem de navegador moderno; sem suporte, a superfície fica sólida.

---

## 9. REPRODUCTION CONTRACT

Um agente que implementar este componente a partir deste documento deve ser capaz de responder objetivamente às 10 perguntas abaixo antes de considerar a entrega pronta:

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   `[data-pattern="surface-appearance"]`; obrigatórios `[data-sf-panel]`, `[data-sf-elev]`, `[data-sf-radius]`, `[data-sf-border]`, `[data-sf-style]`, `[data-sf-opacity]`, `[data-sf-radius-out]`, `[data-sf-opacity-out]`, `[data-sf-code]`, `[data-sf-elevs]`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   `data-elev`, `data-border`, `data-style` no cartão; `.is-current` no nível da escala; `aria-pressed` na elevação.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique na elevação → `data-elev`; `input` em raio/opacidade → atualiza; `change` → atualiza e anuncia; `change` em selects → borda/estilo.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animam sombra e raio (200 ms). O tamanho do cartão e a linha de botões 0..4 não mudam.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS zera transições.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--f1-*` e `--sf-e*`; `html.is-dark` redefine o fundo do palco e as sombras.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Controles nativos; `aria-labelledby`, `aria-pressed`; status `aria-live="polite"`; foco visível preservado.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Controles empilham; 0..4 numa linha; fundos em 2 colunas; touch 44 px.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Estilo contorno remove sombra; mudanças repetidas apenas reaplicam.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
   Copiar a cerca com `.f1.f1-surface`, `f1-foundation.css` e `f1-foundation.js`; deixar de fora cabeçalho, `.notes` e shell.
