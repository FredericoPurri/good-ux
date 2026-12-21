# 21 · Text decode

> Contrato canônico de reprodução do Ateliê (`docs/application/dados/text-decode.md`).
> Fonte de verdade: `styles/21-text-decode.css`, `scripts/21-text-decode.js` e `<section id="text-decode">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Text decode (`#21`)
- **ID / Escopo:** `text-decode` (`[data-pattern="text-decode"]`)
- **Categoria:** `dados` (Dados)
- **Segmento:** `application`
- **Descrição:** O título chega embaralhado e as letras vão caindo no lugar. Serve para um nome de abertura.
- **Objetivo:** Revelar uma frase curta travando uma letra por vez a cada 70ms enquanto embaralha o restante com glifos, sem nunca usar `innerHTML` e sem salto de largura.
- **Casos de utilização:**
  - Títulos curtos, códigos de confirmação ou status técnicos em telas de dados/terminais.
  - Revelação pontual de destaque que chama atenção para uma única frase.
  - **Quando não usar:** Parágrafos longos ou texto de leitura contínua (cansa e atrasa a leitura).
- **Relacionados:**
- `#number-odometer` — **Number odometer** (`docs/application/dados/number-odometer.md`)
- `#hover-reveal` — **Hover reveal** (`docs/application/dados/hover-reveal.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `p[data-tx]`: elemento de texto (fonte monoespaçada/estável) que exibe os quadros de decodificação.
  - `button[data-tx-again]`: botão para repetir o efeito.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="text-decode"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-tx`, `data-tx-again`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (Sem ARIA adicional além da semântica HTML nativa) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="text-decode"]` e os seletores `data-*` consultados em `scripts/21-text-decode.js` (`data-pattern`, `data-tx`, `data-tx-again`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="text-decode"] -->
<div data-pattern="text-decode">
<p class="stage__tag">Ao vivo</p>
              <div class="tx">
                <p class="tx__title" data-tx>Atelier aberto</p>
                <button type="button" class="tx__again" data-tx-again>De novo</button>
              </div>
              <p class="cue">As letras se resolvem quando o título entra na tela.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Entrada na tela (`IntersectionObserver`): dispara `play()` automaticamente.
  - Loop (`setInterval` de `STEP_MS = 70ms`): `frame(locked)` mantém fixos os primeiros `locked` caracteres da frase alvo (preservando espaços) e substitui os demais por `glyph()` aleatórios via `textContent`.
  - Encerramento: quando `locked >= target.length`, escreve a frase final exata e limpa o intervalo (`stop()`).
  - Replay (`click` em `[data-tx-again]`): para o intervalo anterior e recomeça.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Decodificando | `timer !== 0` (`locked < length`) | A cada 70ms trava +1 caractere real e embaralha o resto em `textContent`. |
| Revelado | `timer === 0` (`locked >= length`) | Frase final limpa e estática em `[data-tx]`. |

- **Eventos:** `click` — registrados no escopo de `[data-pattern="text-decode"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** A frase é constante do script. Cada passo trava mais uma letra da esquerda para a direita e embaralha o resto. O espaço fica parado. Só textContent. De novo recomeça.
- **Transições:** Animação conduzida via JavaScript (`requestAnimationFrame` / `setInterval` / View Transition).
- **Lógica / Pseudocódigo real:**

```text
STEP_MS = 70
play():
  stop()
  if reduce.matches: el.textContent = PHRASE; return
  locked = 0
  timer = setInterval(() => {
    el.textContent = frame(++locked) // preserva espaços; resto = glyph()
    if locked >= PHRASE.length: stop()
  }, STEP_MS)
```

- **Regras:**
  - Usa exclusivamente `textContent`, nunca `innerHTML`.
  - Espaços em branco são preservados para manter a quebra de palavras estável durante o embaralhamento.
  - Com `prefers-reduced-motion: reduce`, exibe a frase final instantaneamente sem intervalo.
- **Exceções:**
  - Clique repetido em `[data-tx-again]`: `stop()` limpa o `setInterval` anterior evitando dois timers concorrentes.

---

## 4. Contrato Visual

- **Dimensões:** `min-height: 1.15em`, `height: 1.05`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 18px`, `margin: 0`
- **Posicionamento:** `display: flex`, `align-items: center`
- **Tipografia:** `font-family: var(--serif, Georgia, serif)`, `font-weight: 560`, `font-size: clamp(2.4rem, 5vw, 3.6rem)`, `font-variant-numeric: tabular-nums`, `letter-spacing: -0.04em`, `line-height: 1.05`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--tx-ink`, `--tx-soft`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`
- **Sombras:** Sem elevação pesada em repouso; foco e elevação usam sombras sutis.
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

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: Sem ARIA adicional além da semântica HTML nativa.
- **Teclado:** Teclas tratadas explicitamente no JS: `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** Sem bloco `@media (prefers-reduced-motion: reduce)` no CSS — a supressão de movimento é feita integralmente no JavaScript.
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/21-text-decode.css`
  - `scripts/21-text-decode.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--tx-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="text-decode"]` |
| `--tx-soft` | `var(--ink-soft, #5e564e)` | `/ [data-pattern="text-decode"]` |

- **Instalação:**
  1. Copie `styles/21-text-decode.css` e `scripts/21-text-decode.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/21-text-decode.css">` e `<script src="scripts/21-text-decode.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="text-decode">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="text-decode"]` (e em `html.is-dark [data-pattern="text-decode"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="text-decode"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-tx`, `data-tx-again`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Usar `STEP_MS` muito baixo (16ms), tornando ilegível e gerando ruído visual excessivo.
  - Embaralhar também os espaços, fazendo as linhas pularem de altura durante a animação.
- **Implementações incorretas:**
  - Colocar `aria-live="polite"` direto no elemento `[data-tx]` que muda a cada 70ms (floodaria o leitor de tela).
- **Comportamentos a preservar:**
  - Cadência de `STEP_MS = 70ms` e preservação dos espaços.
  - Pulo imediato para o texto final em `prefers-reduced-motion`.
- **Limitações:**
  - A frase alvo é constante dentro de `scripts/21-text-decode.js` — para uso genérico, ler de `el.dataset.text || el.textContent`.
  - Não possui bloco `@media (prefers-reduced-motion)` no CSS porque a animação é 100% JS (`rmJS: true`).

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/21-text-decode.css` + `scripts/21-text-decode.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="text-decode"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-tx`, `data-tx-again`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: Sem classes `.is-*` (estado controlado via estilos inline / atributos). Atributos ARIA dinâmicos: sem ARIA mutado por JS. Transições completas conforme a tabela da Seção 3: **Decodificando** (`timer !== 0` (`locked < length`)); **Revelado** (`timer === 0` (`locked >= length`)).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`. Teclas tratadas explicitamente no JS: `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Entrada na tela (`IntersectionObserver`): dispara `play()` automaticamente. Loop (`setInterval` de `STEP_MS = 70ms`): `frame(locked)` mantém fixos os primeiros `locked` caracteres da frase alvo (preservando espaços) e substitui os demais por `glyph()` aleatórios via `textContent`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: Animação conduzida via JavaScript (`requestAnimationFrame` / `setInterval` / View Transition).. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Cadência de `STEP_MS = 70ms` e preservação dos espaços..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** Sem bloco `@media (prefers-reduced-motion: reduce)` no CSS — a supressão de movimento é feita integralmente no JavaScript.
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--tx-ink` (`var(--ink, #1c1714)`), `--tx-soft` (`var(--ink-soft, #5e564e)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: Sem ARIA adicional além da semântica HTML nativa. Teclas tratadas explicitamente no JS: `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Clique repetido em `[data-tx-again]`: `stop()` limpa o `setInterval` anterior evitando dois timers concorrentes. Usa exclusivamente `textContent`, nunca `innerHTML`.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/21-text-decode.css`, `scripts/21-text-decode.js` e o miolo HTML dentro de `<div data-pattern="text-decode">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="text-decode"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Decodificando, Revelado) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
