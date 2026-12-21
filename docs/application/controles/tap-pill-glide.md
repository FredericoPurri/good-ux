# 04 · Tap pill glide

> Contrato canônico de reprodução do Ateliê (`docs/application/controles/tap-pill-glide.md`).
> Fonte de verdade: `styles/04-tap-pill-glide.css`, `scripts/04-tap-pill-glide.js` e `<section id="tap-pill-glide">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Tap pill glide (`#04`)
- **ID / Escopo:** `tap-pill-glide` (`[data-pattern="tap-pill-glide"]`)
- **Categoria:** `controles` (Controles)
- **Segmento:** `application`
- **Descrição:** Uma pílula só desliza até o período escolhido e estica um pouco no meio do caminho.
- **Objetivo:** Mostrar continuidade espacial ao alternar entre opções mutuamente exclusivas, deslizando uma única pílula indicadora até a aba ativa.
- **Casos de utilização:**
  - Seletores de período (Dia, Semana, Mês, Ano) ou filtros segmentados de 2 a 5 opções.
  - Abas compactas que alternam um painel de conteúdo imediato.
  - **Quando não usar:** Navegação com muitos itens ou hierarquia profunda (use `sidebar-collapse` #17 ou `scrollspy` #31).
- **Relacionados:**
- `#toggle-squash` — **Toggle squash** (`docs/application/controles/toggle-squash.md`)
- `#scrollspy` — **Scrollspy navigation** (`docs/application/navegacao/scrollspy.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.glide__list[role="tablist"]`: trilho com `position: relative` que abriga a pílula e as abas.
  - `span.glide__pill[data-glide-pill][aria-hidden="true"]`: pílula deslizante em `position: absolute; left: 0`, movida via `translate` e `width`.
  - `button.glide__tab[role="tab"][data-glide-tab][data-value][aria-selected][aria-controls]`: cada opção com roving `tabindex` (`0` na ativa, `-1` nas demais).
  - `div.glide__panel[role="tabpanel"][data-glide-panel][aria-labelledby]`: painel que reflete o período escolhido.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="tap-pill-glide"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-glide-pill`, `data-glide-tab`, `data-value`, `data-glide-panel`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-label`, `aria-hidden`, `aria-selected`, `aria-controls`, `aria-labelledby`) e papéis (`role="tablist"`, `role="tab"`, `role="tabpanel"`) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="tap-pill-glide"]` e os seletores `data-*` consultados em `scripts/04-tap-pill-glide.js` (`data-pattern`, `data-glide-tab`, `data-glide-pill`, `data-glide-panel`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="tap-pill-glide"] -->
<div data-pattern="tap-pill-glide">
<p class="stage__tag">Ao vivo</p>
              <div class="glide">
                <div class="glide__tabs" role="tablist" aria-label="Período">
                  <span class="glide__pill" data-glide-pill aria-hidden="true"></span>
                  <button type="button" id="glide-tab-dia" data-glide-tab role="tab" aria-selected="true" aria-controls="glide-panel" data-value="dia">Dia</button>
                  <button type="button" id="glide-tab-semana" data-glide-tab role="tab" aria-selected="false" aria-controls="glide-panel" data-value="semana" tabindex="-1">Semana</button>
                  <button type="button" id="glide-tab-mes" data-glide-tab role="tab" aria-selected="false" aria-controls="glide-panel" data-value="mes" tabindex="-1">Mês</button>
                  <button type="button" id="glide-tab-ano" data-glide-tab role="tab" aria-selected="false" aria-controls="glide-panel" data-value="ano" tabindex="-1">Ano</button>
                </div>
                <p class="glide__panel" id="glide-panel" data-glide-panel role="tabpanel" aria-labelledby="glide-tab-dia">Hoje, até agora.</p>
              </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Inicialização: sincroniza posição e largura da pílula com a aba inicialmente `aria-selected="true"` sem animação (`glide = false`).
  - Seleção (`click` ou setas `ArrowLeft`/`ArrowRight`/`Home`/`End`): atualiza `aria-selected`, ajusta `tabindex` (roving tabindex), move a pílula para `tab.offsetLeft` e `tab.offsetWidth`, e atualiza o painel.
  - Squash durante o deslizamento: se `glide` for verdadeiro e `!reduce.matches`, reinicia `.is-gliding` na pílula (animação `glide-squash`) e limpa no `animationend`.
  - Redimensionamento (`resize` na `window`): chama `sync()` sem animação para manter a pílula colada à aba ativa.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Aba selecionada | `aria-selected="true"` + `tabindex="0"` | Texto em `--glide-ink`; pílula posicionada sob a aba (`translate: offsetLeft 0`, `width: offsetWidth`). |
| Aba inativa | `aria-selected="false"` + `tabindex="-1"` | Texto em `--glide-soft`; focável apenas via setas. |
| Deslizando (transitório) | `.is-gliding` em `[data-glide-pill]` | Executa `@keyframes glide-squash` esticando levemente a pílula no meio do trajeto. |

- **Eventos:** `click`, `keydown`, `animationend`, `resize` — registrados no escopo de `[data-pattern="tap-pill-glide"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** O JS mede offsetLeft e offsetWidth do tab e grava translate e width na pílula. O esticar é scale, à parte.
- **Transições:** `transition: translate 480ms cubic-bezier(0.22, 1.15, 0.36, 1), width 480ms cubic-bezier(0.22, 1.15, 0.36, 1);`; `transition: none;`; `animation: glide-squash 480ms linear;`; `animation: none;`; Keyframes: `@keyframes glide-squash`
- **Lógica / Pseudocódigo real:**

```text
place(tab, glide):
  pill.style.width = tab.offsetWidth + "px"
  pill.style.translate = tab.offsetLeft + "px 0"
  if glide && !reduce.matches:
    pill.classList.remove("is-gliding")
    void pill.offsetWidth
    pill.classList.add("is-gliding")

onKeyDown(tablist):
  ArrowRight -> next index (wrap)
  ArrowLeft  -> prev index (wrap)
  Home -> 0 ; End -> last
  select(tabs[i], true); tabs[i].focus()
```

- **Regras:**
  - A pílula usa `tab.offsetLeft` e `tab.offsetWidth` dentro do mesmo pai posicionado (`left: 0`), dispensando descontar padding manualmente.
  - Roving `tabindex`: apenas a aba ativa tem `tabindex="0"`.
  - A pílula é puramente decorativa (`aria-hidden="true"`).
- **Exceções:**
  - Resize da janela: reposiciona a pílula sem squash para nunca ficar desalinhada.
  - Clique na aba já selecionada: mantém estado consistente sem quebrar o painel.
  - Reduced motion: CSS desativa transições/animação e JS pula `.is-gliding`.

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 420px)`, `max-width: 100%`, `height: calc(100% - 8px)`, `width: 0`, `min-height: 1.4em`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 18px`, `padding: 4px`, `padding: 10px 16px`, `margin: 0`
- **Posicionamento:** `display: flex`, `align-items: center`, `position: relative`, `display: inline-flex`, `position: absolute`
- **Tipografia:** `font-family: var(--serif, Georgia, serif)`, `font-size: 1.35rem`, `letter-spacing: -0.03em`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--glide-track`, `--glide-pill`, `--glide-ink`, `--glide-soft`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border-radius: 999px`, `border: 0`
- **Sombras:** `box-shadow: 0 6px 16px rgba(28, 23, 20, 0.08)`
- **Animações:** `transition: translate 480ms cubic-bezier(0.22, 1.15, 0.36, 1), width 480ms cubic-bezier(0.22, 1.15, 0.36, 1);`; `transition: none;`; `animation: glide-squash 480ms linear;`; `animation: none;`; Keyframes: `@keyframes glide-squash`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<span>`, `<button>`.
- **ARIA:** Papéis: `role="tablist"`, `role="tab"`, `role="tabpanel"`. Atributos: `aria-label`, `aria-hidden`, `aria-selected`, `aria-controls`, `aria-labelledby`.
- **Teclado:** Teclas tratadas explicitamente no JS: `ArrowRight`, `ArrowLeft`, `Home`, `End` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-selected`, `aria-labelledby`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="tap-pill-glide"] .glide__pill { transition: none; animation: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/04-tap-pill-glide.css`
  - `scripts/04-tap-pill-glide.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--glide-track` | `#e3dbcf` | `/ [data-pattern="tap-pill-glide"]` |
| `--glide-pill` | `var(--white, #fffcf7)` | `/ [data-pattern="tap-pill-glide"]` |
| `--glide-ink` | `var(--ink, #1c1714)` | `/ [data-pattern="tap-pill-glide"]` |
| `--glide-soft` | `var(--ink-soft, #5e564e)` | `/ [data-pattern="tap-pill-glide"]` |

- **Instalação:**
  1. Copie `styles/04-tap-pill-glide.css` e `scripts/04-tap-pill-glide.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/04-tap-pill-glide.css">` e `<script src="scripts/04-tap-pill-glide.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="tap-pill-glide">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="tap-pill-glide"]` (e em `html.is-dark [data-pattern="tap-pill-glide"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="tap-pill-glide"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-glide-tab`, `data-glide-pill`, `data-glide-panel`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Posicionar a pílula com `getBoundingClientRect().left` sem descontar o `left` do trilho.
  - Deixar todas as abas com `tabindex="0"` quebrando o padrão WAI-ARIA Tabs.
- **Implementações incorretas:**
  - Criar um fundo separado em cada botão em vez de uma única pílula móvel.
  - Usar `left` animado em vez de `translate`.
- **Comportamentos a preservar:**
  - Leitura de `offsetLeft`/`offsetWidth` no mesmo container `position: relative`.
  - Navegação completa por `ArrowLeft`, `ArrowRight`, `Home` e `End`.
- **Limitações:**
  - Projetado para linha única; se houver quebra de linha das abas em viewports muito estreitos, a pílula horizontal precisa de `top` também.
  - Escopo no primeiro `[data-pattern="tap-pill-glide"]`.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/04-tap-pill-glide.css` + `scripts/04-tap-pill-glide.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="tap-pill-glide"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-glide-tab`, `data-glide-pill`, `data-glide-panel`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-gliding`. Atributos ARIA dinâmicos: `aria-selected`, `aria-labelledby`. Transições completas conforme a tabela da Seção 3: **Aba selecionada** (`aria-selected="true"` + `tabindex="0"`); **Aba inativa** (`aria-selected="false"` + `tabindex="-1"`); **Deslizando (transitório)** (`.is-gliding` em `[data-glide-pill]`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `keydown`, `animationend`, `resize`. Teclas tratadas explicitamente no JS: `ArrowRight`, `ArrowLeft`, `Home`, `End` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Inicialização: sincroniza posição e largura da pílula com a aba inicialmente `aria-selected="true"` sem animação (`glide = false`). Seleção (`click` ou setas `ArrowLeft`/`ArrowRight`/`Home`/`End`): atualiza `aria-selected`, ajusta `tabindex` (roving tabindex), move a pílula para `tab.offsetLeft` e `tab.offsetWidth`, e atualiza o painel.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: translate 480ms cubic-bezier(0.22, 1.15, 0.36, 1), width 480ms cubic-bezier(0.22, 1.15, 0.36, 1);`; `transition: none;`; `animation: glide-squash 480ms linear;`; `animation: none;`; Keyframes: `@keyframes glide-squash`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Leitura de `offsetLeft`/`offsetWidth` no mesmo container `position: relative`..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="tap-pill-glide"] .glide__pill { transition: none; animation: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--glide-track` (`#e3dbcf`), `--glide-pill` (`var(--white, #fffcf7)`), `--glide-ink` (`var(--ink, #1c1714)`), `--glide-soft` (`var(--ink-soft, #5e564e)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<span>`, `<button>`; papéis: `role="tablist"`, `role="tab"`, `role="tabpanel"`; ARIA: `aria-label`, `aria-hidden`, `aria-selected`, `aria-controls`, `aria-labelledby`. Teclas tratadas explicitamente no JS: `ArrowRight`, `ArrowLeft`, `Home`, `End` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Resize da janela: reposiciona a pílula sem squash para nunca ficar desalinhada. Clique na aba já selecionada: mantém estado consistente sem quebrar o painel. Reduced motion: CSS desativa transições/animação e JS pula `.is-gliding`. A pílula usa `tab.offsetLeft` e `tab.offsetWidth` dentro do mesmo pai posicionado (`left: 0`), dispensando descontar padding manualmente.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/04-tap-pill-glide.css`, `scripts/04-tap-pill-glide.js` e o miolo HTML dentro de `<div data-pattern="tap-pill-glide">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="tap-pill-glide"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Aba selecionada, Aba inativa, Deslizando (transitório)) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
