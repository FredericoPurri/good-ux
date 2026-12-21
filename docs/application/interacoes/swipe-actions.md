# 23 · Swipe actions

> Contrato canônico de reprodução do Ateliê (`docs/application/interacoes/swipe-actions.md`).
> Fonte de verdade: `styles/23-swipe-actions.css`, `scripts/23-swipe-actions.js` e `<section id="swipe-actions">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Swipe actions (`#23`)
- **ID / Escopo:** `swipe-actions` (`[data-pattern="swipe-actions"]`)
- **Categoria:** `interacoes` (Interações)
- **Segmento:** `application`
- **Descrição:** A linha desliza e as ações aparecem do lado. Arquivar ofusca. Apagar implode. De novo devolve as mesas.
- **Objetivo:** Revelar ações contextuais (Arquivar, Apagar) atrás de uma linha ao arrastar a face para a esquerda — com botão de teclado equivalente para não depender de gesto touch.
- **Casos de utilização:**
  - Caixas de entrada, listas de notificações ou filas móveis com 1–2 ações rápidas por linha.
  - Listas compactas onde ações inline ocupariam espaço excessivo em repouso.
  - **Quando não usar:** Ações que precisam de múltiplas opções ou desktop-first sem gesto horizontal (use `hover-reveal` #28 ou `origin-aware-menu` #07).
- **Relacionados:**
- `#delete-collapse` — **Delete collapse** (`docs/application/interacoes/delete-collapse.md`)
- `#drag-lift` — **Drag lift** (`docs/application/interacoes/drag-lift.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `ul[data-sw-list]` com itens `[data-sw-item]` contendo `[data-sw-row]`.
  - Camada traseira de ações `[data-sw-act]` (Arquivar / Apagar).
  - Face frontal deslizante `[data-sw-face]` com nome `[data-sw-name]` e botão acessível `[data-sw-key][aria-expanded]` ('Ações').
  - `button[data-sw-again]` (restaura o miolo inicial) e `p.cue[data-sw-cue]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="swipe-actions"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-sw-list`, `data-sw-item`, `data-sw-row`, `data-sw-name`, `data-sw-act`, `data-sw-face`, `data-sw-key`, `data-sw-again`, `data-sw-cue`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-expanded`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="swipe-actions"]` e os seletores `data-*` consultados em `scripts/23-swipe-actions.js` (`data-pattern`, `data-sw-list`, `data-sw-again`, `data-sw-cue`, `data-sw-row`, `data-sw-face`, `data-sw-key`, `data-sw-act`, `data-sw-name`, `data-sw-item`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="swipe-actions"] -->
<div data-pattern="swipe-actions">
<p class="stage__tag">Ao vivo</p>
              <ul class="sw__list" data-sw-list>
                <li class="sw__item" data-sw-item>
                  <div class="sw__clip">
                    <div class="sw__row" data-sw-row data-sw-name="Mesa 4">
                      <div class="sw__actions">
                        <button type="button" class="sw__act sw__act--archive" data-sw-act="archive">Arquivar</button>
                        <button type="button" class="sw__act" data-sw-act="delete">Apagar</button>
                      </div>
                      <div class="sw__face" data-sw-face>
                        <span data-sw-name>Mesa 4</span>
                        <button type="button" class="sw__key" data-sw-key aria-expanded="false">Ações</button>
                      </div>
                    </div>
                  </div>
                </li>
                <li class="sw__item" data-sw-item>
                  <div class="sw__clip">
                    <div class="sw__row" data-sw-row data-sw-name="Mesa 12">
                      <div class="sw__actions">
                        <button type="button" class="sw__act sw__act--archive" data-sw-act="archive">Arquivar</button>
                        <button type="button" class="sw__act" data-sw-act="delete">Apagar</button>
                      </div>
                      <div class="sw__face" data-sw-face>
                        <span data-sw-name>Mesa 12</span>
                        <button type="button" class="sw__key" data-sw-key aria-expanded="false">Ações</button>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
              <button type="button" class="sw__again" data-sw-again>De novo</button>
              <p class="cue" data-sw-cue>Deslize a linha, ou use Ações.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Arraste (`pointerdown` → `pointermove` → `pointerup`/`pointercancel` com `setPointerCapture`): acompanha o arraste horizontal para a esquerda; ao soltar além do limiar, trava `.is-open` (fechando outras linhas com `closeOthers`).
  - Teclado (`click` em `[data-sw-key]`): alterna `.is-open` e `aria-expanded` sem precisar arrastar.
  - Arquivar (`archive(row)`): marca `.is-archived` (ofusca a linha) e fecha a face.
  - Apagar (`removeItem(row)`): marca `.is-leaving`, espera o colapso do vão (`transitionend` + fallback timeout) e remove do DOM.
  - Restaurar (`click` em `[data-sw-again]`): devolve o snapshot inicial dos itens.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Fechada | `aria-expanded="false"` (sem `.is-open`) | Face cobre as ações traseiras. |
| Ações reveladas | `.is-open` em `[data-sw-row]` + `aria-expanded="true"` | Face deslocada para a esquerda expondo Arquivar e Apagar. |
| Arquivada | `.is-archived` | Linha atenuada visualmente e face fechada. |
| Saindo | `.is-leaving` | Linha colapsa altura/opacidade antes de sair do DOM. |

- **Eventos:** `pointerdown`, `pointermove`, `pointerup`, `pointercancel`, `transitionend`, `click` — registrados no escopo de `[data-pattern="swipe-actions"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** Arrastar a face para a esquerda revela o que já estava atrás. Passou de um terço, abre. Arquivar ofusca a linha e fecha. Apagar implode o cartão e o vão fecha em seguida. De novo devolve as duas mesas. O botão Ações faz o mesmo pelo teclado. touch-action: pan-y deixa a página rolar.
- **Transições:** `transition: grid-template-rows 240ms ease;`; `transition: opacity 320ms ease;`; `transition: scale 500ms cubic-bezier(0.33, 0.12, 0.45, 0.9), opacity 240ms ease 180ms;`; `transition: translate 220ms ease, color 280ms ease;`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
onPointerMove(e):
  dx = min(0, max(-ACTION_W, e.clientX - startX))
  face.style.transform = translateX(dx)

onRelease():
  setOpen(row, dx < -THRESHOLD)
  if open: closeOthers(except=row)

onDelete(row):
  row.classList.add("is-leaving")
  waitTransitionEnd(fallback) -> item.remove()
```

- **Regras:**
  - Apenas uma linha fica `.is-open` por vez (`closeOthers`).
  - Sempre existe um botão `[data-sw-key]` acionável por teclado com `aria-expanded` para abrir/fechar as ações.
  - Apagar espera o colapso terminar (com fallback) antes de remover o nó do DOM.
- **Exceções:**
  - Contador `life` cancela remoções pendentes se `[data-sw-again]` restaurar a lista durante uma animação.
  - Reduced motion: abre/fecha e remove sem deslizamento longo.

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 340px)`, `min-height: 0`, `width: 168px`, `min-height: 58px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `margin: 0`, `padding: 0`, `gap: 8px`, `gap: 12px`, `padding: 0 12px 0 16px`
- **Posicionamento:** `display: flex`, `display: grid`, `grid-template-rows: 1fr`, `grid-template-rows: 0fr`, `position: relative`, `transform-origin: center`, `position: absolute`, `align-items: center`
- **Tipografia:** `font-size: 0.82rem`, `font-weight: 500`, `font-size: 0.78rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--sw-ink`, `--sw-paper`, `--sw-soft`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border-radius: 16px`, `border: 0`
- **Sombras:** Sem elevação pesada em repouso; foco e elevação usam sombras sutis.
- **Animações:** `transition: grid-template-rows 240ms ease;`; `transition: opacity 320ms ease;`; `transition: scale 500ms cubic-bezier(0.33, 0.12, 0.45, 0.9), opacity 240ms ease 180ms;`; `transition: translate 220ms ease, color 280ms ease;`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<ul>`, `<li>`, `<button>`, `<span>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-expanded`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-expanded`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="swipe-actions"] .sw__face, [data-pattern="swipe-actions"] .sw__item, [data-pattern="swipe-actions"] .sw__row { transition: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/23-swipe-actions.css`
  - `scripts/23-swipe-actions.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--sw-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="swipe-actions"]` |
| `--sw-paper` | `var(--white, #fffcf7)` | `/ [data-pattern="swipe-actions"]` |
| `--sw-soft` | `var(--ink-soft, #5e564e)` | `/ [data-pattern="swipe-actions"]` |

- **Instalação:**
  1. Copie `styles/23-swipe-actions.css` e `scripts/23-swipe-actions.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/23-swipe-actions.css">` e `<script src="scripts/23-swipe-actions.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="swipe-actions">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="swipe-actions"]` (e em `html.is-dark [data-pattern="swipe-actions"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="swipe-actions"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-sw-list`, `data-sw-again`, `data-sw-cue`, `data-sw-row`, `data-sw-face`, `data-sw-key`, `data-sw-act`, `data-sw-name`, `data-sw-item`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Esconder as ações atrás de swipe sem oferecer botão alternativo de teclado (`[data-sw-key]`).
  - Deixar várias linhas abertas simultaneamente.
- **Implementações incorretas:**
  - Remover o item imediatamente no clique em Apagar sem colapsar o vão (gera pulo brusco na lista).
- **Comportamentos a preservar:**
  - Paridade total entre gesto de arraste e botão `[data-sw-key]`.
  - Fechamento automático das demais linhas ao abrir uma nova.
- **Limitações:**
  - Snapshot de restauração (`[data-sw-again]`) é recurso de demonstração; em produção, conectar ao estado/API.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/23-swipe-actions.css` + `scripts/23-swipe-actions.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="swipe-actions"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-sw-list`, `data-sw-again`, `data-sw-cue`, `data-sw-row`, `data-sw-face`, `data-sw-key`, `data-sw-act`, `data-sw-name`, `data-sw-item`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-open`, `.is-archived`, `.is-leaving`. Atributos ARIA dinâmicos: `aria-expanded`. Transições completas conforme a tabela da Seção 3: **Fechada** (`aria-expanded="false"` (sem `.is-open`)); **Ações reveladas** (`.is-open` em `[data-sw-row]` + `aria-expanded="true"`); **Arquivada** (`.is-archived`); **Saindo** (`.is-leaving`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `pointerdown`, `pointermove`, `pointerup`, `pointercancel`, `transitionend`, `click`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Arraste (`pointerdown` → `pointermove` → `pointerup`/`pointercancel` com `setPointerCapture`): acompanha o arraste horizontal para a esquerda; ao soltar além do limiar, trava `.is-open` (fechando outras linhas com `closeOthers`). Teclado (`click` em `[data-sw-key]`): alterna `.is-open` e `aria-expanded` sem precisar arrastar.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: grid-template-rows 240ms ease;`; `transition: opacity 320ms ease;`; `transition: scale 500ms cubic-bezier(0.33, 0.12, 0.45, 0.9), opacity 240ms ease 180ms;`; `transition: translate 220ms ease, color 280ms ease;`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Paridade total entre gesto de arraste e botão `[data-sw-key]`..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="swipe-actions"] .sw__face, [data-pattern="swipe-actions"] .sw__item, [data-pattern="swipe-actions"] .sw__row { transition: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--sw-ink` (`var(--ink, #1c1714)`), `--sw-paper` (`var(--white, #fffcf7)`), `--sw-soft` (`var(--ink-soft, #5e564e)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<ul>`, `<li>`, `<button>`, `<span>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-expanded`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Contador `life` cancela remoções pendentes se `[data-sw-again]` restaurar a lista durante uma animação. Reduced motion: abre/fecha e remove sem deslizamento longo. Apenas uma linha fica `.is-open` por vez (`closeOthers`).

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/23-swipe-actions.css`, `scripts/23-swipe-actions.js` e o miolo HTML dentro de `<div data-pattern="swipe-actions">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="swipe-actions"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Fechada, Ações reveladas, Arquivada, Saindo) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
