# 22 · Drag lift

> Contrato canônico de reprodução do Ateliê (`docs/application/interacoes/drag-lift.md`).
> Fonte de verdade: `styles/22-drag-lift.css`, `scripts/22-drag-lift.js` e `<section id="drag-lift">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Drag lift (`#22`)
- **ID / Escopo:** `drag-lift` (`[data-pattern="drag-lift"]`)
- **Categoria:** `interacoes` (Interações)
- **Segmento:** `application`
- **Descrição:** O card sobe na mão e a lista se reorganiza. As setas fazem a mesma troca.
- **Objetivo:** Reordenar cards de uma lista vertical levantando o item sob o ponteiro (com `setPointerCapture`) enquanto os vizinhos deslizam suavemente para os novos vãos, com alternativa equivalente por teclado.
- **Casos de utilização:**
  - Priorização de tarefas, ordem de etapas ou colunas/listas ordenáveis pelo usuário.
  - Listas curtas a médias onde feedback físico imediato evita ambiguidade de onde o item vai cair.
  - **Quando não usar:** Listas de centenas de itens com rolagem longa ou tabelas de dados ordenadas por coluna.
- **Relacionados:**
- `#swipe-actions` — **Swipe actions** (`docs/application/interacoes/swipe-actions.md`)
- `#delete-collapse` — **Delete collapse** (`docs/application/interacoes/delete-collapse.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `ul[data-dl-list]`: contêiner da lista ordenável.
  - `li[data-dl-card]`: cada card arrastável (`touch-action: none` durante arraste) que recebe `.is-lifted` e `.is-settling`.
  - `p.cue[data-dl-cue]`: anuncia a ordem atual dos cards.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="drag-lift"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-dl-list`, `data-dl-card`, `data-dl-cue`, `data-pattern`, `data-dl-glide`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (Sem ARIA adicional além da semântica HTML nativa) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="drag-lift"]` e os seletores `data-*` consultados em `scripts/22-drag-lift.js` (`data-pattern`, `data-dl-list`, `data-dl-cue`, `data-dl-glide`, `data-dl-card`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="drag-lift"] -->
<div data-pattern="drag-lift">
<p class="stage__tag">Ao vivo</p>
              <ul class="dl__list" data-dl-list>
                <li class="dl__card" data-dl-card tabindex="0">Pão</li>
                <li class="dl__card" data-dl-card tabindex="0">Café</li>
                <li class="dl__card" data-dl-card tabindex="0">Geleia</li>
                <li class="dl__card" data-dl-card tabindex="0">Fruta</li>
              </ul>
              <p class="cue" data-dl-cue>Pão, Café, Geleia, Fruta.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Início (`pointerdown` no card): captura o ponteiro (`setPointerCapture`), marca `.is-lifted` elevando sombra/escala e registra offset inicial.
  - Arraste (`pointermove`): move o card levantado via `translateY`; compara o centro do card levantado com `layoutMidY(vizinho)` (posição de layout SEM o `translate` visual) e chama `reorder()` + `glide()` (técnica FLIP) para deslizar os vizinhos ao novo vão.
  - Soltura (`pointerup` / `pointercancel`): aplica `.is-settling`, anima o card de volta a `translateY(0)` e limpa classes no `transitionend`.
  - Teclado (`keydown` com `ArrowUp` / `ArrowDown` no card focado): reordena o card uma posição acima/abaixo mantendo o foco no mesmo card e anunciando em `[data-dl-cue]`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Repouso | Sem `.is-lifted` nem `.is-settling` | Card assentado na lista. |
| Levantado | `.is-lifted` em `[data-dl-card]` | Elevado com sombra destacada seguindo o ponteiro via `translate`. |
| Assentando | `.is-settling` em `[data-dl-card]` | Desliza suavemente até o novo vão e limpa no `transitionend`. |

- **Eventos:** `transitionend`, `pointerdown`, `pointermove`, `pointerup`, `pointercancel`, `keydown` — registrados no escopo de `[data-pattern="drag-lift"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** O ponteiro levanta o card (scale e sombra). A troca olha o meio do vão do vizinho, descontando o translate se ele ainda desliza, e move o nó no DOM. O vizinho percorre o vão. O card na mão segue o ponteiro, sem esse deslize. Soltar assenta. Seta para cima e para baixo fazem a mesma troca. touch-action: none na lista.
- **Transições:** `transition: scale 180ms ease, box-shadow 180ms ease;`; `transition: scale 180ms ease, box-shadow 180ms ease, translate 560ms cubic-bezier(0.25, 0.1, 0.7, 1);`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
onPointerMove(e):
  card.translateY = e.clientY - startY
  for neighbor of siblings:
    if crossed(cardMidY, layoutMidY(neighbor)): // sem translate!
      before = places()
      reorder(card, neighbor)
      glide(siblings, before, except=card) // FLIP nos vizinhos

onKeyDown(card):
  ArrowUp -> move before previousElementSibling; card.focus(); say()
  ArrowDown -> move after nextElementSibling; card.focus(); say()
```

- **Regras:**
  - A linha de troca usa `layoutMidY` (medida de layout descontando `translate`), impedindo oscilação infinita.
  - Reordenação por teclado (`ArrowUp`/`ArrowDown`) preserva o foco no card movido e atualiza `[data-dl-cue]`.
  - `setPointerCapture` garante que movimentos rápidos não percam o arraste.
- **Exceções:**
  - `pointercancel` (ex.: notificação ou gesto do sistema no celular): finaliza com segurança sem deixar `.is-lifted` presa.
  - Reduced motion: reordena sem animação FLIP de deslizamento.

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 280px)`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `margin: 0`, `padding: 0`, `gap: 8px`, `padding: 14px 16px`
- **Posicionamento:** `display: flex`, `position: relative`
- **Tipografia:** `font-weight: 500`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--dl-ink`, `--dl-paper`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border-radius: 16px`
- **Sombras:** `box-shadow: 0 0 0 1px rgba(28, 23, 20, 0.08), 0 8px 18px rgba(28, 23, 20, 0.04)`, `box-shadow: 0 16px 32px rgba(28, 23, 20, 0.16), 0 0 0 1px rgba(28, 23, 20, 0.08)`
- **Animações:** `transition: scale 180ms ease, box-shadow 180ms ease;`; `transition: scale 180ms ease, box-shadow 180ms ease, translate 560ms cubic-bezier(0.25, 0.1, 0.7, 1);`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<ul>`, `<li>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: Sem ARIA adicional além da semântica HTML nativa.
- **Teclado:** Teclas tratadas explicitamente no JS: `ArrowUp`, `ArrowDown` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="drag-lift"] .dl__card, [data-pattern="drag-lift"] .dl__card.is-lifted, [data-pattern="drag-lift"] .dl__card.is-settling { transition: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/22-drag-lift.css`
  - `scripts/22-drag-lift.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--dl-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="drag-lift"]` |
| `--dl-paper` | `var(--white, #fffcf7)` | `/ [data-pattern="drag-lift"]` |

- **Instalação:**
  1. Copie `styles/22-drag-lift.css` e `scripts/22-drag-lift.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/22-drag-lift.css">` e `<script src="scripts/22-drag-lift.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="drag-lift">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="drag-lift"]` (e em `html.is-dark [data-pattern="drag-lift"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="drag-lift"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-dl-list`, `data-dl-cue`, `data-dl-glide`, `data-dl-card`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Medir o vizinho já transladado durante a transição FLIP, fazendo dois cards trocarem de lugar sem parar.
  - Implementar drag-and-drop só para mouse sem suporte a `ArrowUp`/`ArrowDown` no teclado.
- **Implementações incorretas:**
  - Usar HTML5 Drag and Drop API nativa para listas táteis (inconsistente em touch e com ghost image rígida).
- **Comportamentos a preservar:**
  - Cálculo de `layoutMidY` livre de `translate` + FLIP `glide()` nos vizinhos.
  - Alternativa 100% funcional via `ArrowUp` e `ArrowDown`.
- **Limitações:**
  - Lista vertical única; não transfere itens entre duas listas distintas.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/22-drag-lift.css` + `scripts/22-drag-lift.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="drag-lift"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-dl-list`, `data-dl-cue`, `data-dl-glide`, `data-dl-card`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-settling`, `.is-lifted`. Atributos ARIA dinâmicos: sem ARIA mutado por JS. Transições completas conforme a tabela da Seção 3: **Repouso** (Sem `.is-lifted` nem `.is-settling`); **Levantado** (`.is-lifted` em `[data-dl-card]`); **Assentando** (`.is-settling` em `[data-dl-card]`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `transitionend`, `pointerdown`, `pointermove`, `pointerup`, `pointercancel`, `keydown`. Teclas tratadas explicitamente no JS: `ArrowUp`, `ArrowDown` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Início (`pointerdown` no card): captura o ponteiro (`setPointerCapture`), marca `.is-lifted` elevando sombra/escala e registra offset inicial. Arraste (`pointermove`): move o card levantado via `translateY`; compara o centro do card levantado com `layoutMidY(vizinho)` (posição de layout SEM o `translate` visual) e chama `reorder()` + `glide()` (técnica FLIP) para deslizar os vizinhos ao novo vão.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: scale 180ms ease, box-shadow 180ms ease;`; `transition: scale 180ms ease, box-shadow 180ms ease, translate 560ms cubic-bezier(0.25, 0.1, 0.7, 1);`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Cálculo de `layoutMidY` livre de `translate` + FLIP `glide()` nos vizinhos..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="drag-lift"] .dl__card, [data-pattern="drag-lift"] .dl__card.is-lifted, [data-pattern="drag-lift"] .dl__card.is-settling { transition: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--dl-ink` (`var(--ink, #1c1714)`), `--dl-paper` (`var(--white, #fffcf7)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<ul>`, `<li>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: Sem ARIA adicional além da semântica HTML nativa. Teclas tratadas explicitamente no JS: `ArrowUp`, `ArrowDown` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   `pointercancel` (ex.: notificação ou gesto do sistema no celular): finaliza com segurança sem deixar `.is-lifted` presa. Reduced motion: reordena sem animação FLIP de deslizamento. A linha de troca usa `layoutMidY` (medida de layout descontando `translate`), impedindo oscilação infinita.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/22-drag-lift.css`, `scripts/22-drag-lift.js` e o miolo HTML dentro de `<div data-pattern="drag-lift">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="drag-lift"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Repouso, Levantado, Assentando) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
