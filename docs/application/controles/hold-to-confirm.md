# 02 · Hold to confirm

> Contrato canônico de reprodução do Ateliê (`docs/application/controles/hold-to-confirm.md`).
> Fonte de verdade: `styles/02-hold-to-confirm.css`, `scripts/02-hold-to-confirm.js` e `<section id="hold-to-confirm">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Hold to confirm (`#02`)
- **ID / Escopo:** `hold-to-confirm` (`[data-pattern="hold-to-confirm"]`)
- **Categoria:** `controles` (Controles)
- **Segmento:** `application`
- **Descrição:** Segurar até encher confirma. Soltar antes devolve o botão e não faz nada.
- **Objetivo:** Exigir intenção contínua (900ms) antes de confirmar uma ação irreversível, substituindo modais de confirmação burocráticos.
- **Casos de utilização:**
  - Apagar item crítico, cancelar assinatura ou revogar acesso sem abrir diálogo extra.
  - Ações em que um clique acidental teria custo alto para o usuário.
  - **Quando não usar:** Alternâncias reversíveis do dia a dia (use `toggle-squash` #01) ou envio com carregamento de servidor (use `button-to-progress` #06).
- **Relacionados:**
- `#button-to-progress` — **Button to progress** (`docs/application/controles/button-to-progress.md`)
- `#delete-collapse` — **Delete collapse** (`docs/application/interacoes/delete-collapse.md`)
- `#checkmark-draw` — **Checkmark draw** (`docs/application/feedback/checkmark-draw.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `button.hc[data-hc]`: botão principal com `overflow: hidden` e `user-select: none`.
  - `span.hc__fill[data-hc-fill]`: camada de preenchimento terracota posicionada em `inset: 0`, escalada horizontalmente (`scaleX(0→1)` com `transform-origin: 0 50%`).
  - `span.hc__label[data-hc-label]`: rótulo em `position: relative; z-index: 1` com `mix-blend-mode: normal`.
  - `p.cue[data-hc-status][aria-live="polite"]`: feedback textual de progresso, cancelamento ou confirmação.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="hold-to-confirm"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-hc`, `data-hc-fill`, `data-hc-label`, `data-hc-status`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-live`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="hold-to-confirm"]` e os seletores `data-*` consultados em `scripts/02-hold-to-confirm.js` (`data-pattern`, `data-hc`, `data-hc-fill`, `data-hc-label`, `data-hc-status`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="hold-to-confirm"] -->
<div data-pattern="hold-to-confirm">
<p class="stage__tag">Ao vivo</p>
              <button type="button" class="hc" data-hc>
                <span class="hc__fill" data-hc-fill></span>
                <span class="hc__label" data-hc-label>Segure para apagar</span>
              </button>
              <p class="cue" data-hc-status aria-live="polite">Segure até encher. Soltar antes cancela.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Início (`pointerdown` com botão primário ou `keydown` de `Space` sem `repeat`): entra em `.is-holding`, grava `startAt = performance.now()`, chama `requestAnimationFrame(frame)` (ou com reduced-motion usa preenchimento direto/rápido sem animação contínua se configurado, mas ainda respeitando `HOLD_MS = 900`).
  - Progresso (`frame(now)`): calcula `progress = Math.min((now - startAt) / 900, 1)` e aplica `fill.style.transform = 'scaleX(' + progress + ')'` sem transição CSS.
  - Cancelamento (`pointerup`, `pointerleave`, `pointercancel`, `keyup` de Space, `blur`): se não chegou a 1, cancela `rAF`, remove `.is-holding` e anima `scaleX(0)` com transição suave de retorno.
  - Conclusão (`progress >= 1`): chama `succeed()`, aplica `.is-done`, atualiza label/status e agenda `reset()` após `RESET_MS = 1400ms`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Repouso | Sem `.is-holding` nem `.is-done` | `scaleX(0)` no fill; borda escura e fundo papel. |
| Segurando | `.is-holding` em `[data-hc]` | `[data-hc-fill]` cresce continuamente via `rAF` de 0 a 1 em `HOLD_MS = 900ms`. |
| Confirmado | `.is-done` em `[data-hc]` | Fill cheio, rótulo confirmado e reset automático após `RESET_MS = 1400ms`. |

- **Eventos:** `pointerdown`, `pointerup`, `pointerleave`, `pointercancel`, `click`, `keydown`, `keyup`, `blur` — registrados no escopo de `[data-pattern="hold-to-confirm"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** Cerca de 0,9 s com o ponteiro em cima, ou com Space preso. Sair do botão esvazia. O preenchimento é scaleX escrito direto no fill.
- **Transições:** `transition: scale 160ms ease;`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
HOLD_MS = 900; RESET_MS = 1400
onStart():
  if done: return
  button.classList.add("is-holding")
  startAt = performance.now()
  raf = requestAnimationFrame(frame)

frame(now):
  p = min((now - startAt) / HOLD_MS, 1)
  setFill(p, animate=false)
  if p >= 1: succeed()
  else: raf = requestAnimationFrame(frame)

onCancel():
  if !holding: return
  stopLoop(); button.classList.remove("is-holding")
  setFill(0, animate=true) // retorna suavemente ao vazio
```

- **Regras:**
  - Um clique simples (`click`) não confirma a ação — apenas informa via `[data-hc-status]` que é preciso segurar.
  - Qualquer saída de foco (`blur`), perda de ponteiro (`pointerleave`/`pointercancel`) ou `keyup` antes de 900ms zera o progresso.
  - O preenchimento usa exclusivamente `transform: scaleX()` (sem alterar `width`).
- **Exceções:**
  - Tecla `Space` repetida (`event.repeat === true`): ignorada para não reiniciar `startAt`.
  - Clique com botão direito (`event.button !== 0`): ignorado no `pointerdown`.
  - Com `prefers-reduced-motion: reduce`: a duração de 900ms permanece como guarda de intenção, mas a transição CSS de retorno é removida.

---

## 4. Contrato Visual

- **Dimensões:** `min-width: 248px`, `height: 58px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `padding: 0 28px`, `inset: 0`
- **Posicionamento:** `position: relative`, `position: absolute`, `transform-origin: left center`
- **Tipografia:** `font-weight: 500`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--hc-ink`, `--hc-fill`, `--hc-paper`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`, `border-radius: 999px`
- **Sombras:** Sem elevação pesada em repouso; foco e elevação usam sombras sutis.
- **Animações:** `transition: scale 160ms ease;`; `transition: none;`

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
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-live`.
- **Teclado:** Teclas tratadas explicitamente no JS: `Space`, `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="hold-to-confirm"] .hc { transition: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/02-hold-to-confirm.css`
  - `scripts/02-hold-to-confirm.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--hc-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="hold-to-confirm"]` |
| `--hc-fill` | `var(--terracotta, #c24b32)` | `/ [data-pattern="hold-to-confirm"]` |
| `--hc-paper` | `var(--white, #fffcf7)` | `/ [data-pattern="hold-to-confirm"]` |

- **Instalação:**
  1. Copie `styles/02-hold-to-confirm.css` e `scripts/02-hold-to-confirm.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/02-hold-to-confirm.css">` e `<script src="scripts/02-hold-to-confirm.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="hold-to-confirm">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="hold-to-confirm"]` (e em `html.is-dark [data-pattern="hold-to-confirm"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="hold-to-confirm"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-hc`, `data-hc-fill`, `data-hc-label`, `data-hc-status`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Disparar a ação no evento `click` padrão em vez de exigir a conclusão do temporizador de 900ms.
  - Esquecer de cancelar no `blur` da janela ou no `pointercancel` em telas touch.
- **Implementações incorretas:**
  - Animar `width: 0% → 100%` causando reflow em cada frame.
  - Não oferecer alternativa por teclado (`Space` segurado).
- **Comportamentos a preservar:**
  - Tempo exato `HOLD_MS = 900` (longo o bastante para evitar acidente, curto para não cansar).
  - Retorno suave ao soltar cedo, dando feedback físico imediato de que nada foi apagado.
- **Limitações:**
  - No teclado depende de `Space` mantido pressionado; usuários com limitações motoras podem precisar de uma confirmação alternativa em produtos críticos.
  - Escopo limitado ao primeiro `[data-pattern="hold-to-confirm"]` da página.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/02-hold-to-confirm.css` + `scripts/02-hold-to-confirm.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="hold-to-confirm"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-hc`, `data-hc-fill`, `data-hc-label`, `data-hc-status`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-holding`, `.is-done`. Atributos ARIA dinâmicos: sem ARIA mutado por JS. Transições completas conforme a tabela da Seção 3: **Repouso** (Sem `.is-holding` nem `.is-done`); **Segurando** (`.is-holding` em `[data-hc]`); **Confirmado** (`.is-done` em `[data-hc]`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `pointerdown`, `pointerup`, `pointerleave`, `pointercancel`, `click`, `keydown`, `keyup`, `blur`. Teclas tratadas explicitamente no JS: `Space`, `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Início (`pointerdown` com botão primário ou `keydown` de `Space` sem `repeat`): entra em `.is-holding`, grava `startAt = performance.now()`, chama `requestAnimationFrame(frame)` (ou com reduced-motion usa preenchimento direto/rápido sem animação contínua se configurado, mas ainda respeitando `HOLD_MS = 900`). Progresso (`frame(now)`): calcula `progress = Math.min((now - startAt) / 900, 1)` e aplica `fill.style.transform = 'scaleX(' + progress + ')'` sem transição CSS.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: scale 160ms ease;`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Tempo exato `HOLD_MS = 900` (longo o bastante para evitar acidente, curto para não cansar)..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="hold-to-confirm"] .hc { transition: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--hc-ink` (`var(--ink, #1c1714)`), `--hc-fill` (`var(--terracotta, #c24b32)`), `--hc-paper` (`var(--white, #fffcf7)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-live`. Teclas tratadas explicitamente no JS: `Space`, `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Tecla `Space` repetida (`event.repeat === true`): ignorada para não reiniciar `startAt`. Clique com botão direito (`event.button !== 0`): ignorado no `pointerdown`. Com `prefers-reduced-motion: reduce`: a duração de 900ms permanece como guarda de intenção, mas a transição CSS de retorno é removida. Um clique simples (`click`) não confirma a ação — apenas informa via `[data-hc-status]` que é preciso segurar.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/02-hold-to-confirm.css`, `scripts/02-hold-to-confirm.js` e o miolo HTML dentro de `<div data-pattern="hold-to-confirm">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="hold-to-confirm"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Repouso, Segurando, Confirmado) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
