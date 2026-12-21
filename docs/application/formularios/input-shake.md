# 18 · Input shake

> Contrato canônico de reprodução do Ateliê (`docs/application/formularios/input-shake.md`).
> Fonte de verdade: `styles/18-input-shake.css`, `scripts/18-input-shake.js` e `<section id="input-shake">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Input shake (`#18`)
- **ID / Escopo:** `input-shake` (`[data-pattern="input-shake"]`)
- **Categoria:** `formularios` (Formulários)
- **Segmento:** `application`
- **Descrição:** O valor foi recusado. Só o campo vibra, no envio. A frase fica quieta embaixo e o botão não entra na dança.
- **Objetivo:** Comunicar erro de validação no envio com uma vibração horizontal curta e imediata no campo, acalmando-o assim que o usuário corrige o valor.
- **Casos de utilização:**
  - Campos de código, cupom, senha ou validação curta onde o erro precisa chamar atenção sem abrir alerta modal.
  - Formulários com feedback instantâneo de correção enquanto o usuário digita.
  - **Quando não usar:** Erros de formulário extenso com múltiplos campos inválidos (prefira sumário de erros focado no topo).
- **Relacionados:**
- `#checkmark-draw` — **Checkmark draw** (`docs/application/feedback/checkmark-draw.md`)
- `#search-expand` — **Search expand** (`docs/application/formularios/search-expand.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `form[data-sk]`: formulário que intercepta `submit`.
  - `div[data-sk-field]`: wrapper do campo que recebe `.is-shake`, `.is-invalid` ou `.is-valid`.
  - `input[data-sk-input][aria-describedby][aria-invalid]`: campo de texto validado pela regra `RULE` (1 letra + 2 números, ex.: `A12`).
  - `p[data-sk-error]` (referenciado por `aria-describedby`) e `p.cue[data-sk-status]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="input-shake"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-sk`, `data-sk-field`, `data-sk-input`, `data-sk-error`, `data-sk-status`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-describedby`, `aria-invalid`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="input-shake"]` e os seletores `data-*` consultados em `scripts/18-input-shake.js` (`data-pattern`, `data-sk`, `data-sk-field`, `data-sk-input`, `data-sk-error`, `data-sk-status`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="input-shake"] -->
<div data-pattern="input-shake">
<p class="stage__tag">Ao vivo</p>
              <form class="sk" data-sk autocomplete="off">
                <label class="sk__label" for="sk-code">Código da mesa</label>
                <div class="sk__row">
                  <div class="sk__field" data-sk-field>
                    <input id="sk-code" data-sk-input type="text" inputmode="text" spellcheck="false" placeholder="A12" aria-describedby="sk-error" aria-invalid="false">
                  </div>
                  <button class="sk__go" type="submit">Conferir</button>
                </div>
                <p class="sk__error" id="sk-error" data-sk-error></p>
              </form>
              <p class="cue" data-sk-status>Uma letra e dois números. A12 passa.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Envio (`submit`): previne envio real; testa `accepted(input.value)`. Se válido, aplica `.is-valid` e `aria-invalid="false"`; se inválido, aplica `.is-invalid`, `aria-invalid="true"`, exibe `[data-sk-error]` e chama `shake()`.
  - Vibração (`shake()`): se `!reduce.matches`, remove `.is-shake`, força reflow (`offsetWidth`) e reaplica `.is-shake` (animação `sk-shake`).
  - Fim da vibração (`animationend`): remove `.is-shake` para permitir nova vibração em erro repetido.
  - Digitação (`input`): se o valor passar a ser aceito, `calm(true)` limpa o estado de erro e aplica `.is-valid`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Neutro | Sem `.is-invalid` nem `.is-valid` | Borda padrão, erro oculto. |
| Inválido + Vibrando | `.is-invalid` + `.is-shake` + `aria-invalid="true"` | Borda `--sk-bad`, mensagem `[data-sk-error]` visível e `@keyframes sk-shake` horizontal. |
| Válido | `.is-valid` + `aria-invalid="false"` | Borda `--sk-good`, erro limpo. |

- **Eventos:** `animationend`, `input`, `submit` — registrados no escopo de `[data-pattern="input-shake"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** A classe .is-shake mora no envelope do input, por 420 ms, e sai no animationend para poder repetir. A regra é uma letra e dois números. Digitar um valor válido tira o vermelho sem vibrar de novo. O envio é que vibra.
- **Transições:** `animation: sk-shake 420ms ease;`; `animation: none;`; Keyframes: `@keyframes sk-shake`
- **Lógica / Pseudocódigo real:**

```text
RULE = /^[A-Za-z]\d{2}$/
onSubmit(e):
  e.preventDefault()
  if accepted(input.value): calm(true)
  else:
    calm(false) // .is-invalid + aria-invalid="true" + erro
    if !reduce.matches: restartClass(field, "is-shake")

onInput():
  if accepted(input.value): calm(true)
```

- **Regras:**
  - `.is-shake` é sempre removida no `animationend` para que envios consecutivos inválidos voltem a vibrar.
  - `aria-invalid` e `aria-describedby` mantêm leitores de tela sincronizados com a mensagem `[data-sk-error]`.
  - Com `prefers-reduced-motion: reduce`, o campo marca erro por cor e texto sem vibrar.
- **Exceções:**
  - Envios repetidos inválidos: `remove('is-shake')` + reflow + `add('is-shake')` reinicia a vibração.
  - Correção ao digitar: limpa `.is-invalid` imediatamente sem exigir novo submit.

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 380px)`, `min-width: 0`, `width: 100%`, `height: 52px`, `min-height: 1.3em`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `margin: 0 0 8px 4px`, `gap: 10px`, `padding: 0 16px`, `padding: 0 18px`, `margin: 8px 0 0 4px`
- **Posicionamento:** `display: block`, `display: flex`, `align-items: center`
- **Tipografia:** `font-size: 0.72rem`, `letter-spacing: 0.14em`, `font-size: 16px`, `font-weight: 500`, `font-size: 0.92rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--sk-ink`, `--sk-paper`, `--sk-bad`, `--sk-good`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`, `border-radius: 14px`, `border-radius: 999px`
- **Sombras:** `box-shadow: 0 0 0 1px rgba(28, 23, 20, 0.12), 0 12px 28px rgba(28, 23, 20, 0.05)`, `box-shadow: 0 0 0 1.5px var(--sk-bad)`, `box-shadow: 0 0 0 1.5px var(--sk-good)`
- **Animações:** `animation: sk-shake 420ms ease;`; `animation: none;`; Keyframes: `@keyframes sk-shake`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<form>`, `<label>`, `<input>`, `<button>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-describedby`, `aria-invalid`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-invalid`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="input-shake"] .sk__field.is-shake { animation: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/18-input-shake.css`
  - `scripts/18-input-shake.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--sk-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="input-shake"]` |
| `--sk-paper` | `var(--white, #fffcf7)` | `/ [data-pattern="input-shake"]` |
| `--sk-bad` | `var(--terracotta, #c24b32)` | `/ [data-pattern="input-shake"]` |
| `--sk-good` | `var(--pine, #1e4a42)` | `/ [data-pattern="input-shake"]` |

- **Instalação:**
  1. Copie `styles/18-input-shake.css` e `scripts/18-input-shake.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/18-input-shake.css">` e `<script src="scripts/18-input-shake.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="input-shake">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="input-shake"]` (e em `html.is-dark [data-pattern="input-shake"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="input-shake"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-sk`, `data-sk-field`, `data-sk-input`, `data-sk-error`, `data-sk-status`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Deixar `.is-shake` presa no elemento — no segundo erro o campo não vibra mais.
  - Confiar só na vibração sem exibir mensagem de erro ligada por `aria-describedby`.
- **Implementações incorretas:**
  - Vibrar a tela ou o formulário inteiro em vez de apenas o campo com erro.
  - Validar com erro agressivo antes do primeiro envio.
- **Comportamentos a preservar:**
  - Remoção de `.is-shake` no `animationend`.
  - Transição imediata para `.is-valid` assim que o usuário corrige.
- **Limitações:**
  - A regex de demonstração (`1 letra + 2 números`) está hardcoded no JS — substituir pela regra real do produto.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/18-input-shake.css` + `scripts/18-input-shake.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="input-shake"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-sk`, `data-sk-field`, `data-sk-input`, `data-sk-error`, `data-sk-status`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-shake`, `.is-valid`, `.is-invalid`. Atributos ARIA dinâmicos: `aria-invalid`. Transições completas conforme a tabela da Seção 3: **Neutro** (Sem `.is-invalid` nem `.is-valid`); **Inválido + Vibrando** (`.is-invalid` + `.is-shake` + `aria-invalid="true"`); **Válido** (`.is-valid` + `aria-invalid="false"`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `animationend`, `input`, `submit`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Envio (`submit`): previne envio real; testa `accepted(input.value)`. Se válido, aplica `.is-valid` e `aria-invalid="false"`; se inválido, aplica `.is-invalid`, `aria-invalid="true"`, exibe `[data-sk-error]` e chama `shake()`. Vibração (`shake()`): se `!reduce.matches`, remove `.is-shake`, força reflow (`offsetWidth`) e reaplica `.is-shake` (animação `sk-shake`).

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `animation: sk-shake 420ms ease;`; `animation: none;`; Keyframes: `@keyframes sk-shake`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Remoção de `.is-shake` no `animationend`..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="input-shake"] .sk__field.is-shake { animation: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--sk-ink` (`var(--ink, #1c1714)`), `--sk-paper` (`var(--white, #fffcf7)`), `--sk-bad` (`var(--terracotta, #c24b32)`), `--sk-good` (`var(--pine, #1e4a42)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<form>`, `<label>`, `<input>`, `<button>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-describedby`, `aria-invalid`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Envios repetidos inválidos: `remove('is-shake')` + reflow + `add('is-shake')` reinicia a vibração. Correção ao digitar: limpa `.is-invalid` imediatamente sem exigir novo submit. `.is-shake` é sempre removida no `animationend` para que envios consecutivos inválidos voltem a vibrar.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/18-input-shake.css`, `scripts/18-input-shake.js` e o miolo HTML dentro de `<div data-pattern="input-shake">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="input-shake"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Neutro, Inválido + Vibrando, Válido) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
