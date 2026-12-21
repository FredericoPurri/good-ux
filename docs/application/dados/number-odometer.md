# 20 · Number odometer

> Contrato canônico de reprodução do Ateliê (`docs/application/dados/number-odometer.md`).
> Fonte de verdade: `styles/20-number-odometer.css`, `scripts/20-number-odometer.js` e `<section id="number-odometer">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Number odometer (`#20`)
- **ID / Escopo:** `number-odometer` (`[data-pattern="number-odometer"]`)
- **Categoria:** `dados` (Dados)
- **Segmento:** `application`
- **Descrição:** O número sobe até o resultado, casa por casa. Somar acrescenta e, se passar de 999, nasce outra casa.
- **Objetivo:** Exibir variações numéricas com colunas giratórias por dígito (estilo odômetro mecânico), criando novas casas decimais automaticamente ao cruzar potências de 10.
- **Casos de utilização:**
  - Contadores de métricas, KPIs, saldo ou totalizadores que mudam por ação do usuário ou atualização ao vivo.
  - Números onde o sentido de crescimento deve ser percebido visualmente.
  - **Quando não usar:** Valores que mudam muitas vezes por segundo (use atualização seca com `font-variant-numeric: tabular-nums`).
- **Relacionados:**
- `#charts` — **Charts** (`docs/application/dados/charts.md`)
- `#text-decode` — **Text decode** (`docs/application/dados/text-decode.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.od[data-od]`: contêiner do odômetro.
  - `div.od__figure[data-od-figure]`: exibe as colunas de dígitos (`0..9` empilhados verticalmente) + texto acessível do valor real.
  - `button[data-od-add]`: botão de ação que soma `STEP = 24` ao valor atual.
  - `p.cue[data-od-cue][aria-live="polite"]`: anuncia o valor atualizado.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="number-odometer"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-od`, `data-od-figure`, `data-od-add`, `data-od-cue`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-hidden`, `aria-live`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="number-odometer"]` e os seletores `data-*` consultados em `scripts/20-number-odometer.js` (`data-pattern`, `data-od-figure`, `data-od-add`, `data-od-cue`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="number-odometer"] -->
<div data-pattern="number-odometer">
<p class="stage__tag">Ao vivo</p>
              <div class="od" data-od>
                <p class="od__figure" data-od-figure aria-hidden="true"></p>
                <button type="button" class="od__add" data-od-add>Somar 24</button>
              </div>
              <p class="cue" data-od-cue aria-live="polite">128 visitas.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Entrada na tela (`IntersectionObserver`): começa em `0` e sobe até `START = 128` via `render(128, true)`.
  - Incremento (`click` em `[data-od-add]`): soma `STEP = 24`, chama `render(value + STEP, true)`.
  - Renderização (`render(next, animate)`): divide os dígitos, cria novas colunas (`column()`) se o número ganhar casa (ex.: `999 → 1023`), e move cada tira de `0..9` via `transform: translateY(-digit * 10%)` (ou `em`) dentro de `requestAnimationFrame`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Inicial (0) | Antes de entrar na viewport | Colunas posicionadas em `0`. |
| Revelado / Atualizado | `value = 128` (+24 por clique) | Cada coluna desliza verticalmente até o seu dígito com `tabular-nums`. |
| Nova casa decimal | `next >= 1000` (mais dígitos) | `column()` insere uma nova coluna de dígitos à esquerda sem quebrar as existentes. |

- **Eventos:** `click` — registrados no escopo de `[data-pattern="number-odometer"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** Cada casa é uma tira de 0 a 9. O script escreve translate em em. A primeira vez espera o palco e sobe de 0 até 128. Somar 24 acrescenta. O valor mora no começo do JS.
- **Transições:** `transition: translate 720ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
START = 128; STEP = 24
render(next, animate):
  digits = String(next).split("")
  while cols.length < digits.length: prepend(column())
  requestAnimationFrame(() =>
    cols.forEach((col, i) => col.strip.style.transform = translateY(-digits[i] * 1em))
  )
  announce(next)
```

- **Regras:**
  - Usa `font-variant-numeric: tabular-nums` para que todas as colunas tenham largura idêntica e nunca trepidem.
  - As tiras visuais `0..9` têm `aria-hidden="true"` para que leitores de tela não leiam '0123456789' a cada coluna.
  - Com `prefers-reduced-motion: reduce`, atualiza o número instantaneamente sem rolagem das tiras.
- **Exceções:**
  - Ultrapassar 999: adiciona nova coluna dinamicamente via `column()`.
  - Cliques rápidos em `+24`: cada `render` atualiza o alvo diretamente sem acumular filas.

---

## 4. Contrato Visual

- **Dimensões:** `height: 1`, `height: 1em`, `height: 44px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 18px`, `margin: 0`, `padding: 0 18px`
- **Posicionamento:** `display: flex`, `align-items: center`
- **Tipografia:** `font-family: var(--serif, Georgia, serif)`, `font-weight: 560`, `font-size: 4.6rem`, `font-variant-numeric: tabular-nums`, `letter-spacing: -0.04em`, `line-height: 1`, `font-weight: 500`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--od-ink`, `--od-soft`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`, `border-radius: 999px`
- **Sombras:** Sem elevação pesada em repouso; foco e elevação usam sombras sutis.
- **Animações:** `transition: translate 720ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`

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
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-hidden`, `aria-live`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="number-odometer"] .od__strip { transition: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/20-number-odometer.css`
  - `scripts/20-number-odometer.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--od-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="number-odometer"]` |
| `--od-soft` | `var(--ink-soft, #5e564e)` | `/ [data-pattern="number-odometer"]` |

- **Instalação:**
  1. Copie `styles/20-number-odometer.css` e `scripts/20-number-odometer.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/20-number-odometer.css">` e `<script src="scripts/20-number-odometer.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="number-odometer">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="number-odometer"]` (e em `html.is-dark [data-pattern="number-odometer"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="number-odometer"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-od-figure`, `data-od-add`, `data-od-cue`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Esquecer `aria-hidden="true"` nas tiras `0..9`, fazendo o leitor de tela soletrar todos os 10 dígitos de cada coluna.
  - Usar fonte proporcional sem `tabular-nums`, fazendo o número dançar horizontalmente.
- **Implementações incorretas:**
  - Reconstruir todo o DOM das colunas com `innerHTML` a cada incremento (mata a transição CSS das colunas já existentes).
- **Comportamentos a preservar:**
  - Reaproveitamento das colunas existentes para que apenas os dígitos alterados girem.
  - Crescimento dinâmico de casas ao passar de 999.
- **Limitações:**
  - Focado em inteiros não-negativos; números negativos ou decimais com separador exigem tratamento de coluna fixa para sinal/vírgula.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/20-number-odometer.css` + `scripts/20-number-odometer.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="number-odometer"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-od-figure`, `data-od-add`, `data-od-cue`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: Sem classes `.is-*` (estado controlado via estilos inline / atributos). Atributos ARIA dinâmicos: sem ARIA mutado por JS. Transições completas conforme a tabela da Seção 3: **Inicial (0)** (Antes de entrar na viewport); **Revelado / Atualizado** (`value = 128` (+24 por clique)); **Nova casa decimal** (`next >= 1000` (mais dígitos)).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Entrada na tela (`IntersectionObserver`): começa em `0` e sobe até `START = 128` via `render(128, true)`. Incremento (`click` em `[data-od-add]`): soma `STEP = 24`, chama `render(value + STEP, true)`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: translate 720ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Reaproveitamento das colunas existentes para que apenas os dígitos alterados girem..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="number-odometer"] .od__strip { transition: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--od-ink` (`var(--ink, #1c1714)`), `--od-soft` (`var(--ink-soft, #5e564e)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-hidden`, `aria-live`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Ultrapassar 999: adiciona nova coluna dinamicamente via `column()`. Cliques rápidos em `+24`: cada `render` atualiza o alvo diretamente sem acumular filas. Usa `font-variant-numeric: tabular-nums` para que todas as colunas tenham largura idêntica e nunca trepidem.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/20-number-odometer.css`, `scripts/20-number-odometer.js` e o miolo HTML dentro de `<div data-pattern="number-odometer">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="number-odometer"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Inicial (0), Revelado / Atualizado, Nova casa decimal) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
