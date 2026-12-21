# 03 · Magnetic button

> Contrato canônico de reprodução do Ateliê (`docs/application/controles/magnetic-button.md`).
> Fonte de verdade: `styles/03-magnetic-button.css`, `scripts/03-magnetic-button.js` e `<section id="magnetic-button">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Magnetic button (`#03`)
- **ID / Escopo:** `magnetic-button` (`[data-pattern="magnetic-button"]`)
- **Categoria:** `controles` (Controles)
- **Segmento:** `application`
- **Descrição:** O botão anda uma fração do caminho até o ponteiro e volta com mola quando o ponteiro sai.
- **Objetivo:** Criar atração tátil sutil entre o ponteiro e um CTA principal, devolvendo o botão ao centro com amortecimento quando o cursor sai.
- **Casos de utilização:**
  - Botões de ação principal (CTAs) em áreas de destaque com respiro ao redor.
  - Controles interativos de desktop onde o hover merece presença física.
  - **Quando não usar:** Grupos densos de botões adjacentes (o deslocamento causaria colisão visual) ou interfaces exclusivamente touch.
- **Relacionados:**
- `#velocity-tilt` — **Velocity tilt** (`docs/application/interacoes/velocity-tilt.md`)
- `#button-to-progress` — **Button to progress** (`docs/application/controles/button-to-progress.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.mag-field[data-mag-field]`: zona de detecção fixa (sem `transform`) que serve de referência estável para o centro de repouso.
  - `button.mag[data-mag]`: botão que recebe `transform: translate3d(x, y, 0)` interpolado em `requestAnimationFrame`.
  - `p.cue[data-mag-cue]`: legenda de feedback de clique/interação.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="magnetic-button"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-mag-field`, `data-mag`, `data-mag-cue`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (Sem ARIA adicional além da semântica HTML nativa) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="magnetic-button"]` e os seletores `data-*` consultados em `scripts/03-magnetic-button.js` (`data-pattern`, `data-mag-field`, `data-mag`, `data-mag-cue`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="magnetic-button"] -->
<div data-pattern="magnetic-button">
<p class="stage__tag">Ao vivo</p>
              <div class="mag-field" data-mag-field>
                <button type="button" class="mag" data-mag>
                  <span class="mag__label">Chegue perto</span>
                </button>
              </div>
              <p class="cue" data-mag-cue>O tracejado é o alcance. O rótulo anda um pouco menos.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Entrada/movimento (`pointermove` em `[data-mag-field]`): ignora se `reduce.matches` ou `pointerType === 'touch'`; mede `field.getBoundingClientRect()`, calcula deslocamento relativo ao centro e define `targetX`, `targetY` como fração (pull) limitada, acordando o loop `wake()`.
  - Loop (`tick()`): interpola `currentX += (targetX - currentX) * factor` (lerp) em `requestAnimationFrame` e aplica `translate3d`; para automaticamente quando a distância restante fica abaixo do limiar.
  - Saída (`pointerleave`): zera `targetX = 0`, `targetY = 0` e acorda o loop para retornar ao repouso com suavidade.
  - Clique (`click`): atualiza `[data-mag-cue]` confirmando a ativação.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Repouso | `currentX = 0, currentY = 0` (sem classe extra) | Botão centralizado dentro de `.mag-field`. |
| Atraído | `pointermove` ativo dentro de `[data-mag-field]` | `[data-mag]` desloca uma fração do vetor do ponteiro em `translate3d` via `rAF`. |
| Retorno | `pointerleave` em `[data-mag-field]` | Alvo volta a `(0, 0)` e o loop amortecido traz o botão de volta, parando ao assentar. |

- **Eventos:** `click`, `pointermove`, `pointerleave` — registrados no escopo de `[data-pattern="magnetic-button"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** A conta usa o centro do campo, que não se move. Medir o botão já deslocado faz ele fugir. O rAF para quando assenta.
- **Transições:** Animação conduzida via JavaScript (`requestAnimationFrame` / `setInterval` / View Transition).
- **Lógica / Pseudocódigo real:**

```text
onPointerMove(e):
  if reduce.matches || e.pointerType === "touch": return
  rect = field.getBoundingClientRect() // pai FIXO, nunca o botão!
  dx = e.clientX - (rect.left + rect.width / 2)
  dy = e.clientY - (rect.top + rect.height / 2)
  targetX = dx * PULL; targetY = dy * PULL
  wake()

tick():
  currentX += (targetX - currentX) * EASE
  currentY += (targetY - currentY) * EASE
  button.style.transform = translate3d(currentX, currentY, 0)
  if abs(targetX - currentX) > 0.05 || abs(targetY - currentY) > 0.05:
    raf = requestAnimationFrame(tick)
```

- **Regras:**
  - O centro de repouso é sempre medido em `.mag-field` (elemento pai sem `transform`), nunca no próprio botão transformado.
  - O loop `requestAnimationFrame` desliga sozinho quando o botão assenta (zero CPU ociosa).
  - Em `pointerType === 'touch'` e `prefers-reduced-motion: reduce`, nenhum deslocamento magnético é aplicado.
- **Exceções:**
  - Touch: clique funciona normalmente sem atração de ponteiro.
  - Janela redimensionada ou rolada: `getBoundingClientRect()` é lido dinamicamente no `pointermove`, evitando coordenadas obsoletas.

---

## 4. Contrato Visual

- **Dimensões:** `width: min(300px, 100%)`, `aspect-ratio: 1`, `height: auto`, `height: 64px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `padding: 0 32px`
- **Posicionamento:** `display: grid`, `place-items: center`, `display: block`
- **Tipografia:** `font-weight: 500`, `letter-spacing: 0.01em`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--mag-ink`, `--mag-paper`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border-radius: 999px`, `border: 1px dashed rgba(28, 23, 20, 0.22)`, `border: 0`
- **Sombras:** `box-shadow: 0 16px 36px rgba(28, 23, 20, 0.16)`
- **Animações:** Animação conduzida via JavaScript (`requestAnimationFrame` / `setInterval` / View Transition).

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<span>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: Sem ARIA adicional além da semântica HTML nativa.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="magnetic-button"] .mag-field { border-style: solid; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/03-magnetic-button.css`
  - `scripts/03-magnetic-button.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--mag-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="magnetic-button"]` |
| `--mag-paper` | `var(--white, #fffcf7)` | `/ [data-pattern="magnetic-button"]` |

- **Instalação:**
  1. Copie `styles/03-magnetic-button.css` e `scripts/03-magnetic-button.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/03-magnetic-button.css">` e `<script src="scripts/03-magnetic-button.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="magnetic-button">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="magnetic-button"]` (e em `html.is-dark [data-pattern="magnetic-button"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="magnetic-button"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-mag-field`, `data-mag`, `data-mag-cue`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Chamar `button.getBoundingClientRect()` dentro do `pointermove` — como o botão já está transladado, cria um laço de retroalimentação que faz o botão fugir do cursor.
  - Deixar o `requestAnimationFrame` rodando para sempre mesmo com o ponteiro parado fora do campo.
- **Implementações incorretas:**
  - Usar `transition: transform` no CSS junto com atualização a cada frame no JS (gera lag e briga de interpolação).
  - Exagerar no deslocamento a ponto de o botão sair da zona clicável do cursor.
- **Comportamentos a preservar:**
  - Wrapper fixo `.mag-field` maior que o botão como área de captura estável.
  - Parada automática do loop `rAF` ao atingir o repouso.
- **Limitações:**
  - Efeito visual é exclusivo de ponteiros finos (mouse/caneta); em touch comporta-se como botão padrão.
  - Não altera a área de hit-test fora de `.mag-field`.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/03-magnetic-button.css` + `scripts/03-magnetic-button.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="magnetic-button"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-mag-field`, `data-mag`, `data-mag-cue`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: Sem classes `.is-*` (estado controlado via estilos inline / atributos). Atributos ARIA dinâmicos: sem ARIA mutado por JS. Transições completas conforme a tabela da Seção 3: **Repouso** (`currentX = 0, currentY = 0` (sem classe extra)); **Atraído** (`pointermove` ativo dentro de `[data-mag-field]`); **Retorno** (`pointerleave` em `[data-mag-field]`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `pointermove`, `pointerleave`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Entrada/movimento (`pointermove` em `[data-mag-field]`): ignora se `reduce.matches` ou `pointerType === 'touch'`; mede `field.getBoundingClientRect()`, calcula deslocamento relativo ao centro e define `targetX`, `targetY` como fração (pull) limitada, acordando o loop `wake()`. Loop (`tick()`): interpola `currentX += (targetX - currentX) * factor` (lerp) em `requestAnimationFrame` e aplica `translate3d`; para automaticamente quando a distância restante fica abaixo do limiar.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: Animação conduzida via JavaScript (`requestAnimationFrame` / `setInterval` / View Transition).. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Wrapper fixo `.mag-field` maior que o botão como área de captura estável..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="magnetic-button"] .mag-field { border-style: solid; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--mag-ink` (`var(--ink, #1c1714)`), `--mag-paper` (`var(--white, #fffcf7)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: Sem ARIA adicional além da semântica HTML nativa. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Touch: clique funciona normalmente sem atração de ponteiro. Janela redimensionada ou rolada: `getBoundingClientRect()` é lido dinamicamente no `pointermove`, evitando coordenadas obsoletas. O centro de repouso é sempre medido em `.mag-field` (elemento pai sem `transform`), nunca no próprio botão transformado.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/03-magnetic-button.css`, `scripts/03-magnetic-button.js` e o miolo HTML dentro de `<div data-pattern="magnetic-button">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="magnetic-button"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Repouso, Atraído, Retorno) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
