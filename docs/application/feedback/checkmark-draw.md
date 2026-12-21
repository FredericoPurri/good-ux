# 24 · Checkmark draw

> Contrato canônico de reprodução do Ateliê (`docs/application/feedback/checkmark-draw.md`).
> Fonte de verdade: `styles/24-checkmark-draw.css`, `scripts/24-checkmark-draw.js` e `<section id="checkmark-draw">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Checkmark draw (`#24`)
- **ID / Escopo:** `checkmark-draw` (`[data-pattern="checkmark-draw"]`)
- **Categoria:** `feedback` (Feedback)
- **Segmento:** `application`
- **Descrição:** A validação pede um instante. O círculo se fecha e desenha o visto, ou o xis. No fim do traço, a tinta vira verde ou vermelho.
- **Objetivo:** Desenhar um anel circular SVG que primeiro se fecha e só então traça o visto (verde) ou o xis (vermelho), tingindo o selo ao final do gesto.
- **Casos de utilização:**
  - Confirmação de pagamento, envio concluído, aprovação ou recusa de operação.
  - Feedback visual claro de resultado binário (sucesso vs erro) com ritmo legível.
  - **Quando não usar:** Validação inline de campo de formulário (use `input-shake` #18).
- **Relacionados:**
- `#button-to-progress` — **Button to progress** (`docs/application/controles/button-to-progress.md`)
- `#input-shake` — **Input shake** (`docs/application/formularios/input-shake.md`)
- `#skeleton-handoff` — **Skeleton handoff** (`docs/application/feedback/skeleton-handoff.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.ck[data-ck]`: contêiner que recebe `.is-run`, `.is-ok` ou `.is-bad`, e `.is-dyed`.
  - SVG com círculo e caminhos de visto (ok) e xis (bad) animados por `stroke-dashoffset` (`aria-hidden="true"`).
  - Botões `[data-ck-run]` ('Conferir' / 'Recusar') e legenda `[data-ck-status]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="checkmark-draw"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-ck`, `data-ck-status`, `data-ck-run`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-hidden`, `aria-busy`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="checkmark-draw"]` e os seletores `data-*` consultados em `scripts/24-checkmark-draw.js` (`data-pattern`, `data-ck`, `data-ck-status`, `data-ck-run`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="checkmark-draw"] -->
<div data-pattern="checkmark-draw">
<p class="stage__tag">Ao vivo</p>
              <div class="ck" data-ck>
                <svg class="ck__svg" viewBox="0 0 64 64" aria-hidden="true">
                  <circle class="ck__ring" cx="32" cy="32" r="26" pathLength="1"></circle>
                  <path class="ck__ok" pathLength="1" d="M18 33 L28 43 L46 22"></path>
                  <g class="ck__bad">
                    <path pathLength="1" d="M22 22 L42 42"></path>
                    <path pathLength="1" d="M42 22 L22 42"></path>
                  </g>
                </svg>
                <p class="ck__status" data-ck-status>Esperando.</p>
                <div class="ck__actions">
                  <button type="button" data-ck-run="ok">Conferir</button>
                  <button type="button" data-ck-run="bad">Recusar</button>
                </div>
              </div>
              <p class="cue">Um loading de item. A página continua no lugar.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Disparo (`click` em `[data-ck-run]`): limpa timers/classes anteriores, define `aria-busy="true"`, aplica `.is-ok` ou `.is-bad` + `.is-run`.
  - Sequência temporal: anel fecha em `RING_MS = 820ms`, marca (visto/xis) desenha em `MARK_MS = 360ms`, e aos `COLOR_MS = 1100ms` aplica `.is-dyed` tingindo em `--ck-ok` ou `--ck-bad` e limpa `aria-busy`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Rodando (sucesso / erro) | `.is-run` + (`.is-ok` ou `.is-bad`) + `aria-busy="true"` | Anel fecha (820ms) seguido pelo traço da marca (360ms). |
| Tingido (final) | `.is-dyed` + `aria-busy="false"` | Aos 1100ms a tinta muda para `--ck-ok` (verde) ou `--ck-bad` (vermelho). |

- **Eventos:** `click` — registrados no escopo de `[data-pattern="checkmark-draw"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** O anel usa pathLength="1" e fecha em cerca de 800 ms. Depois entra .is-ok ou .is-bad e a marca se desenha, ainda na tinta. No fim do traço, .is-dyed leva a cor devagar: verde no visto, vermelho no xis. aria-busy enquanto corre. Conferir e Recusar existem para os dois desenhos caberem na referência.
- **Transições:** `transition: color 0s;`; `transition: stroke-dashoffset 800ms ease;`; `transition: stroke-dashoffset 320ms ease;`; `transition: color 1100ms cubic-bezier(0.33, 0.08, 0.24, 1);`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
RING_MS = 820; MARK_MS = 360; COLOR_MS = 1100
run(kind): // "ok" | "bad"
  clearTimeout(timer); resetClasses()
  if reduce.matches:
    add(".is-" + kind, ".is-dyed"); finish(kind); return
  el.setAttribute("aria-busy", "true")
  add(".is-" + kind, ".is-run")
  timer = setTimeout(() => { add(".is-dyed"); finish(kind) }, COLOR_MS)
```

- **Regras:**
  - O círculo sempre completa antes da marca interna começar a desenhar.
  - Cor final só entra em `.is-dyed` (`COLOR_MS = 1100ms`), mantendo contraste adaptado em `html.is-dark` (`--ck-ok: #8ed4a8`, `--ck-bad: #f0a097`).
  - `aria-busy` permanece ativo durante o desenho e anuncia o desfecho em `[data-ck-status]`.
- **Exceções:**
  - Clique no outro botão durante a animação: `clearTimeout(timer)` + reset imediato evita estados misturados (`.is-ok` + `.is-bad` juntos).
  - Reduced motion: pula o desenho e mostra direto a marca final tingida.

---

## 4. Contrato Visual

- **Dimensões:** `width: 88px`, `height: 88px`, `width: 2.4`, `min-height: 1.3em`, `height: 40px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 14px`, `margin: 0`, `gap: 8px`, `padding: 0 14px`
- **Posicionamento:** `display: flex`, `align-items: center`
- **Tipografia:** `font-weight: 500`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--ck-ink`, `--ck-soft`, `--ck-ok`, `--ck-bad`, `--ck-ok`, `--ck-bad`.
  - Tema escuro: `html.is-dark [data-pattern="checkmark-draw"] { --ck-ok: #8ed4a8; --ck-bad: #f0a097; }`
- **Bordas:** `border: 0`, `border-radius: 999px`
- **Sombras:** `box-shadow: inset 0 0 0 1px var(--ck-bad)`
- **Animações:** `transition: color 0s;`; `transition: stroke-dashoffset 800ms ease;`; `transition: stroke-dashoffset 320ms ease;`; `transition: color 1100ms cubic-bezier(0.33, 0.08, 0.24, 1);`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<svg>`, `<circle>`, `<path>`, `<g>`, `<button>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-hidden`, `aria-busy`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-busy`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="checkmark-draw"] .ck.is-run .ck__ring, [data-pattern="checkmark-draw"] .ck.is-ok .ck__ok, [data-pattern="checkmark-draw"] .ck.is-bad .ck__bad path { transition: none; stroke-dashoffset: 0; } [data-pattern="checkmark-draw"] .ck.is-dyed.is-ok .ck__svg, [data-patter
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/24-checkmark-draw.css`
  - `scripts/24-checkmark-draw.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--ck-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="checkmark-draw"]` |
| `--ck-soft` | `var(--ink-soft, #5e564e)` | `/ [data-pattern="checkmark-draw"]` |
| `--ck-ok` | `#2c7a48` | `/ [data-pattern="checkmark-draw"]` |
| `--ck-bad` | `#c43732` | `/ [data-pattern="checkmark-draw"]` |
| `--ck-ok` | `#8ed4a8` | `html.is-dark [data-pattern="checkmark-draw"]` |
| `--ck-bad` | `#f0a097` | `html.is-dark [data-pattern="checkmark-draw"]` |

- **Instalação:**
  1. Copie `styles/24-checkmark-draw.css` e `scripts/24-checkmark-draw.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/24-checkmark-draw.css">` e `<script src="scripts/24-checkmark-draw.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="checkmark-draw">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="checkmark-draw"]` (e em `html.is-dark [data-pattern="checkmark-draw"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="checkmark-draw"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-ck`, `data-ck-status`, `data-ck-run`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Deixar `.is-ok` e `.is-bad` ligadas ao mesmo tempo ao alternar rápido.
  - Usar verde/vermelho escuro no tema escuro sem override de contraste (`html.is-dark`).
- **Implementações incorretas:**
  - Comunicar sucesso/erro apenas pela cor sem mudar o símbolo (visto vs xis) e sem texto em `[data-ck-status]`.
- **Comportamentos a preservar:**
  - Ritmo `RING_MS=820` → `MARK_MS=360` → `COLOR_MS=1100`.
  - Overrides claros de `--ck-ok` e `--ck-bad` em `html.is-dark`.
- **Limitações:**
  - Projetado para resultado binário (ok / bad).

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/24-checkmark-draw.css` + `scripts/24-checkmark-draw.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="checkmark-draw"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-ck`, `data-ck-status`, `data-ck-run`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-dyed`, `.is-ok`, `.is-bad`, `.is-run`. Atributos ARIA dinâmicos: `aria-busy`. Transições completas conforme a tabela da Seção 3: **Rodando (sucesso / erro)** (`.is-run` + (`.is-ok` ou `.is-bad`) + `aria-busy="true"`); **Tingido (final)** (`.is-dyed` + `aria-busy="false"`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Disparo (`click` em `[data-ck-run]`): limpa timers/classes anteriores, define `aria-busy="true"`, aplica `.is-ok` ou `.is-bad` + `.is-run`. Sequência temporal: anel fecha em `RING_MS = 820ms`, marca (visto/xis) desenha em `MARK_MS = 360ms`, e aos `COLOR_MS = 1100ms` aplica `.is-dyed` tingindo em `--ck-ok` ou `--ck-bad` e limpa `aria-busy`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: color 0s;`; `transition: stroke-dashoffset 800ms ease;`; `transition: stroke-dashoffset 320ms ease;`; `transition: color 1100ms cubic-bezier(0.33, 0.08, 0.24, 1);`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Ritmo `RING_MS=820` → `MARK_MS=360` → `COLOR_MS=1100`..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="checkmark-draw"] .ck.is-run .ck__ring, [data-pattern="checkmark-draw"] .ck.is-ok .ck__ok, [data-pattern="checkmark-draw"] .ck.is-bad .ck__bad path { transition: none; stroke-dashoffset: 0; } [data-pattern="checkmark-draw"] .ck.is-dyed.is-ok .ck__svg, [data-patter
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--ck-ink` (`var(--ink, #1c1714)`), `--ck-soft` (`var(--ink-soft, #5e564e)`), `--ck-ok` (`#2c7a48`), `--ck-bad` (`#c43732`), `--ck-ok` (`#8ed4a8`), `--ck-bad` (`#f0a097`). Adaptação ao escuro: `html.is-dark [data-pattern="checkmark-draw"] { --ck-ok: #8ed4a8; --ck-bad: #f0a097; }`

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<svg>`, `<circle>`, `<path>`, `<g>`, `<button>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-hidden`, `aria-busy`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Clique no outro botão durante a animação: `clearTimeout(timer)` + reset imediato evita estados misturados (`.is-ok` + `.is-bad` juntos). Reduced motion: pula o desenho e mostra direto a marca final tingida. O círculo sempre completa antes da marca interna começar a desenhar.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/24-checkmark-draw.css`, `scripts/24-checkmark-draw.js` e o miolo HTML dentro de `<div data-pattern="checkmark-draw">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="checkmark-draw"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Rodando (sucesso / erro), Tingido (final)) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
