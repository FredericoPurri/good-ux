# Tokens, Z-index, Motion & Acessibilidade

## 1. Identificação

- **Nome:** Tokens, Z-index, Motion & Acessibilidade
- **ID / Escopo:** `technical-systems` (`[data-pattern="technical-systems"]`)
- **Categoria:** tecnico
- **Segmento:** `foundation`
- **Descrição:** Palco dos sistemas técnicos: camadas de tokens (primitivo → semântico → componente), pilha de z-index, movimento com duração e curva escolhidas, simulação de movimento reduzido, tamanho e traço de ícones, regras de foco, área de toque e breakpoints.
- **Objetivo:** Combinar as regras invisíveis do sistema: de onde vem cada token, quem fica por cima, quanto tempo dura uma transição e quais mínimos de acessibilidade nenhum componente pode furar.
- **Casos de utilização:**
  - Definir a escala de z-index de um produto.
  - Escolher duração e curva de movimento.
  - Revisar mínimos de foco, toque e contraste.
  - Quando **não** usar: para animações decorativas longas ou z-index arbitrário (9999).

---

## 2. Estrutura

- **Anatomia:** camadas de tokens `.f1-tokens`; pilha `[data-tc-stack]` com seis `.f1-layer` (`--i` 0..5) e grupo `[data-tc-front]`; movimento: duração `[data-tc-dur]`, curva `[data-tc-ease]`, trilho `[data-tc-motion]`, ponto `[data-tc-dot]`, «Disparar» `[data-tc-play]`, caixa `[data-tc-reduce]`, nota `[data-tc-motion-note]`; ícones com `[data-tc-isize]` e `[data-tc-stroke]`; acessibilidade com botão `[data-tc-focus-demo]`; status `[data-tc-status]`.
- **Hierarquia:** `.f1.f1-tech` → grade `.f1-tech__grid` com os blocos (tokens, z-index, movimento, ícones, acessibilidade) + status.
- **Relação:** `data-front` na pilha e `.is-front` na camada escolhida; `.f1-tech.is-reduced` quando o sistema ou a simulação pedem movimento reduzido; `--tc-icon` e `--tc-stroke` no wrapper; `--i` posiciona cada camada.
- **HTML:** trecho mínimo do miolo de `.pattern__stage`:

```html
<div class="f1 f1-tech">
  <div class="f1-tech__grid">
    <div class="f1-sub">…camadas de tokens…</div>
    <div class="f1-stack" data-tc-stack data-front="modal">
      <div class="f1-layer" data-tc-layer="base" style="--i:0"><span>base</span><code>0</code></div>
      … sticky 100, dropdown 200, overlay 300, modal 400, toast 500 …
      <div class="f1-seg" role="group" aria-label="Trazer camada para frente">…sticky | dropdown | modal | toast…</div>
    </div>
    <div class="f1-sub">
      <select data-tc-dur>120 | 240 | 480 | 800</select>
      <select data-tc-ease>standard | enter | exit | spring | linear</select>
      <div class="f1-motion" data-tc-motion><span class="f1-motion__dot" data-tc-dot aria-hidden="true"></span></div>
      <button type="button" data-tc-play>Disparar</button>
      <label><input type="checkbox" data-tc-reduce> Simular movimento reduzido</label>
      <p data-tc-motion-note>Sistema: movimento normal.</p>
    </div>
    <div class="f1-sub">…ícones, tamanho 16–48, traço 1–3…</div>
    <div class="f1-sub">…foco visível, toque 44 px, contraste 4.5:1, breakpoints…</div>
  </div>
  <p class="f1-status" role="status" aria-live="polite" data-tc-status></p>
</div>
```

- **Obrigatórios:** `[data-pattern="technical-systems"]`, `.f1-tech`, `[data-tc-stack]`, `[data-tc-layer]`, `[data-tc-front]`, `[data-tc-dur]`, `[data-tc-ease]`, `[data-tc-motion]`, `[data-tc-dot]`, `[data-tc-play]`, `[data-tc-reduce]`, `[data-tc-motion-note]`, `[data-tc-isize]`, `[data-tc-stroke]` e os `output`.
- **Opcionais:** bloco de tokens, regras responsivas, ilustrações de toque e contraste.

---

## 3. Comportamento

- **Funcionamento:** escala de z-index: base 0, sticky 100, dropdown 200, overlay 300, modal 400, toast 500; modal começa na frente. «Disparar» leva o ponto ao outro lado do trilho com Web Animations (`dot.animate`) usando a duração e a curva escolhidas, só com `transform`.
- **Estados:** `.is-front` na camada em destaque (contorno, sem subir); `.is-end` no ponto quando está no fim; `.is-reduced` no wrapper; `aria-pressed` nos botões de camada.
- **Eventos:** `click` nos botões de camada e em «Disparar»; `change` na simulação e na preferência do sistema (`reduceMQ` `change`); `input` nos ranges de ícone; `resize` reposiciona o ponto se estiver no fim.
- **Interações:** escolher camada a traz para frente visualmente e anuncia o z-index original; disparar alterna início/fim; simulação liga movimento reduzido.
- **Transições:** a animação do ponto usa `transform: translateX` com 120/240/480/800 ms e curvas standard `cubic-bezier(0.2,0.7,0.2,1)`, entrada `(0,0,0.2,1)`, saída `(.4,0,1,1)`, mola `(.34,1.56,.64,1)` ou linear; ao terminar, grava o `transform` final.
- **Regras:** novo disparo cancela a animação anterior; com movimento reduzido ou sem `animate`, o ponto troca de lado sem animação; o ponto não tem transição própria.
- **Exceções:** disparo durante animação cancela e reinicia do estado atual lógico; redimensionar mantém o ponto no fim.

---

## 4. Contrato Visual

- **Dimensões:** pilha com 212 px de altura; camadas de 44 px, cada uma 33 px abaixo da anterior, largura total; ponto no trilho.
- **Proporções:** ícones de 16 a 48 px, traço de 1 a 3.
- **Espaçamentos:** camadas com `padding: 6px 12px`.
- **Posicionamento:** camadas `absolute` com `top: calc(var(--i) * 33px)`; rótulo à esquerda e valor à direita na faixa de cima sempre descoberta.
- **Tipografia:** `--f1-sans`, valores em `--f1-mono`.
- **Cores:** tokens `--f1-*`; camada em destaque com contorno de acento.
- **Bordas:** camadas com borda e raio locais.
- **Sombras:** camadas com sombra; no escuro `0 8px 18px rgba(0,0,0,.45)`.
- **Animações:** só `transform` no ponto.
- **Foco:** `.f1 :focus-visible` com `outline: 2px solid var(--f1-accent)` e `outline-offset: 3px`.
- **Tokens locais comuns:** `--f1-ink`, `--f1-ink-soft`, `--f1-muted`, `--f1-surface`, `--f1-line`, `--f1-line-strong`, `--f1-accent`, `--f1-accent-ink`, `--f1-accent-soft`, `--f1-second`, `--f1-ok`, `--f1-bad`, `--f1-serif`, `--f1-sans`, `--f1-mono`, `--f1-r` (14px) e `--f1-ease` (`cubic-bezier(0.2, 0.7, 0.2, 1)`), todos com fallback literal; `html.is-dark` redefine os de cor.

---

## 5. Responsividade

- **Desktop:** grade técnica em colunas.
- **Tablet:** grade se ajusta à largura.
- **Mobile:** até 720 px `.f1-tech__grid` e `.f1-tokens` em uma coluna; setas entre tokens viram ↓.
- **Alterações de estrutura:** grade para uma coluna.
- **Comportamentos em telas menores:** grupos segmentados quebram linha; em `pointer: coarse`, `.f1-seg__btn`, `.f1-btn` e `.f1-preset` recebem `min-height: 44px`. Nenhum palco gera rolagem horizontal da página (QA mobile 390 px: `scrollWidth` = 390).

---

## 6. Acessibilidade

- **Semântica:** `button`, `select`, `input type="checkbox"`/`range`, `svg` decorativos `aria-hidden`.
- **ARIA:** `role="group"` com `aria-label`; `aria-pressed`; ponto `aria-hidden`; status `aria-live="polite"`.
- **Teclado:** `Tab` percorre botões, selects, caixa e ranges; `Enter`/`Space` disparam.
- **Foco:** `.f1 :focus-visible` mostra contorno de 2 px com afastamento de 3 px; a ordem de tabulação segue o DOM. Não há armadilha de foco (nenhum diálogo).
- **Leitores de tela:** status anuncia camada trazida para frente, disparo com duração e curva, movimento reduzido e simulação.
- **Reduced motion:** o CSS (`@media (prefers-reduced-motion: reduce)`) reduz transições e animações de `.f1 *` para 0.01ms e remove o deslocamento de hover; o JS lê `matchMedia("(prefers-reduced-motion: reduce)")`. CSS zera transições; JS trata `prefers-reduced-motion` como a simulação: move o ponto sem animar e atualiza a nota.

---

## 7. Extração

- **Arquivos:** `foundation/styles/f1-foundation.css` e `foundation/scripts/f1-foundation.js` (o CSS é escopado por `[data-pattern]`, então pode ir inteiro) e o miolo `.f1` de `.pattern__stage` desta ficha.
- **Dependências:** zero dependência externa, zero bundler, zero `fetch()`, JS clássico sem módulos; funciona 100% em `file://`. As fontes são pilhas do sistema com fallback (Georgia, Segoe UI, Consolas).
- **Instalação:** colar o `<div class="f1 ...">` dentro de um elemento com `data-pattern="technical-systems"`; incluir `<link rel="stylesheet" href=".../f1-foundation.css">` e `<script defer src=".../f1-foundation.js">`. O script inicializa sozinho ao carregar.
- **Adaptação visual:** sobrescrever os tokens `--f1-*` (e os tokens próprios da ficha) em `[data-pattern="technical-systems"]`, sem editar a lógica.
- **O que não remover:** a cerca `data-pattern="technical-systems"`, os atributos `data-*` citados na seção 2, `aria-pressed` nos grupos segmentados e o `<p class="f1-status" role="status" aria-live="polite">`.
- **Variáveis personalizáveis:** `--tc-icon`, `--tc-stroke`, `--i`, `--f1-*`.
- **O que substituir:** ícones de exemplo e textos.

---

## 8. Cuidados

- **Erros comuns:** empilhar camadas de modo que os rótulos se sobreponham; usar transição CSS junto com a Web Animation.
- **Implementações incorretas:** animar `left`/`width` em vez de `transform`; ignorar movimento reduzido.
- **Comportamentos a preservar:** cada camada com rótulo e valor legíveis; cancelamento da animação anterior; fallback sem `animate`.
- **Limitações:** sem Web Animations o movimento é instantâneo.

---

## 9. REPRODUCTION CONTRACT

Um agente que implementar este componente a partir deste documento deve ser capaz de responder objetivamente às 10 perguntas abaixo antes de considerar a entrega pronta:

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   `[data-pattern="technical-systems"]`; obrigatórios `.f1-tech`, `[data-tc-stack]`, `[data-tc-layer]`, `[data-tc-front]`, `[data-tc-dur]`, `[data-tc-ease]`, `[data-tc-motion]`, `[data-tc-dot]`, `[data-tc-play]`, `[data-tc-reduce]`, `[data-tc-motion-note]`, `[data-tc-isize]`, `[data-tc-stroke]`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   `data-front` na pilha, `.is-front` na camada; `.is-end` no ponto; `.is-reduced` no wrapper; `aria-pressed` nos botões.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique em camada → `data-front` e `.is-front`; «Disparar» → alterna `.is-end` e anima; simulação → `.is-reduced`; ranges → tamanho e traço dos ícones.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Anima só `transform` do ponto (120–800 ms, curva escolhida). A pilha e o trilho não mudam de tamanho.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS zera transições; JS move o ponto sem animação e informa na nota.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--f1-*`; `html.is-dark` ajusta a sombra das camadas.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Controles nativos; `role="group"`, `aria-pressed`; status `aria-live="polite"`; foco visível demonstrado com contorno de 2 px e afastamento de 3 px.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Até 720 px blocos em uma coluna; camadas em largura total com rótulos legíveis; touch 44 px.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Disparo repetido cancela a animação anterior; redimensionar reposiciona o ponto no fim; sem `animate`, troca instantânea.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
   Copiar a cerca com `.f1.f1-tech`, `f1-foundation.css` e `f1-foundation.js`; deixar de fora cabeçalho, `.notes` e shell.
