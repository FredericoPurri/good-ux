# 08 · Search expand

> Contrato canônico de reprodução do Ateliê (`docs/application/formularios/search-expand.md`).
> Fonte de verdade: `styles/08-search-expand.css`, `scripts/08-search-expand.js` e `<section id="search-expand">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Search expand (`#08`)
- **ID / Escopo:** `search-expand` (`[data-pattern="search-expand"]`)
- **Categoria:** `formularios` (Formulários)
- **Segmento:** `application`
- **Descrição:** O campo cresce a partir do ícone, para a direita. A lista filtra os gestos daqui.
- **Objetivo:** Manter a busca compacta como um ícone quando inativa e expandi-la suavemente em campo com filtragem instantânea, destaque de trecho e navegação por teclado.
- **Casos de utilização:**
  - Barras de ferramentas e cabeçalhos de aplicação onde espaço horizontal é precioso.
  - Busca rápida local com lista filtrável de resultados e destaque do termo.
  - **Quando não usar:** Quando a busca é o elemento central permanente da página (mantenha o input sempre expandido).
- **Relacionados:**
- `#dropdown` — **Dropdown** (`docs/application/formularios/dropdown.md`)
- `#select-modes` — **Select modes** (`docs/application/formularios/select-modes.md`)
- `#input-shake` — **Input shake** (`docs/application/formularios/input-shake.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `form.sx[role="search"][data-sx]`: formulário que recebe `.is-open` ao expandir.
  - `button[data-sx-open][aria-expanded]`: botão-lupa que abre o campo.
  - `input[data-sx-input]`: campo de digitação com filtragem em tempo real.
  - `button[data-sx-clear]`: botão `×` que limpa o texto mantendo a busca aberta.
  - `ul[role="listbox"][data-sx-list]` + itens `button[role="option"][data-label]` + estado vazio `[data-sx-empty]` + `[data-sx-status]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="search-expand"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-sx`, `data-sx-open`, `data-sx-input`, `data-sx-clear`, `data-sx-list`, `data-label`, `data-sx-empty`, `data-sx-status`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-expanded`, `aria-label`, `aria-hidden`, `aria-selected`, `aria-activedescendant`) e papéis (`role="search"`, `role="listbox"`, `role="option"`) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="search-expand"]` e os seletores `data-*` consultados em `scripts/08-search-expand.js` (`data-pattern`, `data-label`, `data-sx`, `data-sx-open`, `data-sx-input`, `data-sx-clear`, `data-sx-list`, `data-sx-empty`, `data-sx-status`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="search-expand"] -->
<div data-pattern="search-expand">
<p class="stage__tag">Ao vivo</p>
              <div class="sx-demo">
                <form class="sx" data-sx role="search" autocomplete="off">
                  <button type="button" class="sx__icon" data-sx-open aria-expanded="false" aria-label="Abrir busca">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="11" cy="11" r="6.25" fill="none" stroke="currentColor" stroke-width="1.8"></circle>
                      <path d="M16 16.5 L20 20.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
                    </svg>
                  </button>
                  <input class="sx__input" data-sx-input type="search" placeholder="Buscar um gesto" aria-label="Buscar um gesto" tabindex="-1">
                  <button type="button" class="sx__clear" data-sx-clear hidden aria-label="Limpar busca">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 7 L17 17 M17 7 L7 17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
                    </svg>
                  </button>
                </form>
                <ul class="sx__list" data-sx-list role="listbox" aria-label="Gestos" hidden>
                  <li><button type="button" role="option" data-label="Toggle squash">Toggle squash</button></li>
                  <li><button type="button" role="option" data-label="Hold to confirm">Hold to confirm</button></li>
                  <li><button type="button" role="option" data-label="Magnetic button">Magnetic button</button></li>
                  <li><button type="button" role="option" data-label="Tap pill glide">Tap pill glide</button></li>
                  <li><button type="button" role="option" data-label="Skeleton handoff">Skeleton handoff</button></li>
                  <li><button type="button" role="option" data-label="Button to progress">Button to progress</button></li>
                  <li><button type="button" role="option" data-label="Origin aware menu">Origin aware menu</button></li>
                  <li><button type="button" role="option" data-label="Search expand">Search expand</button></li>
                  <li><button type="button" role="option" data-label="Velocity tilt">Velocity tilt</button></li>
                  <li><button type="button" role="option" data-label="Liquid heart">Liquid heart</button></li>
                  <li><button type="button" role="option" data-label="Charts">Charts</button></li>
                  <li><button type="button" role="option" data-label="Date range">Date range</button></li>
                  <li><button type="button" role="option" data-label="Modal open">Modal open</button></li>
                  <li><button type="button" role="option" data-label="Dropdown">Dropdown</button></li>
                  <li><button type="button" role="option" data-label="Loading screen">Loading screen</button></li>
                  <li><button type="button" role="option" data-label="Select modes">Select modes</button></li>
                  <li><button type="button" role="option" data-label="Sidebar collapse">Sidebar collapse</button></li>
              
<!-- ... demais itens/seções seguem a mesma estrutura de data-* ... -->
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Abertura (`click` em `[data-sx-open]`): aplica `.is-open` em `[data-sx]`, `aria-expanded="true"`, foca `[data-sx-input]` e executa `filter()`.
  - Filtragem (`input`): normaliza com `fold(value)` (sem acentos, minúsculas), filtra opções por `data-label`, destaca o trecho casado usando nós DOM seguros (`<mark>` criado via `createElement`, nunca `innerHTML` cru) e alterna `[data-sx-empty]` se `count === 0`.
  - Navegação (`keydown`): `ArrowDown`/`ArrowUp` movem o cursor entre opções visíveis; `Enter` (via `submit`) escolhe a opção sob o cursor ou a primeira visível.
  - Duplo Escape: 1º `Escape` com texto limpa o campo (como `[data-sx-clear]`) mantendo aberto; 2º `Escape` com campo vazio recolhe `.is-open`. Clique fora (`pointerdown`) também recolhe.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Recolhido | `aria-expanded="false"` (sem `.is-open`) | Apenas o botão lupa visível; input e lista recolhidos. |
| Expandido | `.is-open` em `[data-sx]` + `aria-expanded="true"` | Campo expande horizontalmente; lista filtrada fica acessível. |
| Sem resultados | `[data-sx-empty]` visível (`hidden = false`) | Exibe mensagem de nenhum resultado para o termo digitado. |

- **Eventos:** `click`, `submit`, `input`, `keydown`, `pointerdown` — registrados no escopo de `[data-pattern="search-expand"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** A form vai de 52 px até 100% do demo. O X limpa o texto e devolve a lista, com a busca aberta. Escape faz o mesmo; Escape de novo recolhe. Clique fora só recolhe se o campo estiver vazio. O <mark> é feito com nós de texto.
- **Transições:** `transition: width 480ms cubic-bezier(0.2, 0.85, 0.2, 1), background-color 240ms ease, color 240ms ease, box-shadow 240ms ease;`; `transition: opacity 180ms ease 140ms;`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
fold(s) = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
onInput():
  q = fold(input.value.trim())
  for each option:
    match = fold(option.dataset.label).includes(q)
    option.hidden = !match
    if match: paintMarkSafely(option, q) // createElement("mark"), sem innerHTML
  empty.hidden = visibleCount > 0

onEscape():
  if input.value: wipe() // limpa e continua aberto
  else: close()          // recolhe .is-open
```

- **Regras:**
  - Nunca usa `innerHTML` para destacar o termo digitado — cria nós de texto e `<mark>` com `textContent`.
  - A busca ignora acentos e caixa via `normalize('NFD')`.
  - Escape com texto limpa sem fechar; Escape vazio fecha.
- **Exceções:**
  - Lista vazia: exibe `[data-sx-empty]` e anuncia no `[data-sx-status]`.
  - Reduced motion: CSS remove transições de largura/opacidade (`rmJS: false`, tratado integralmente em CSS).

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 380px)`, `width: 52px`, `height: 52px`, `width: 100%`, `width: 20px`, `height: 20px`, `width: 0`, `min-width: 0`, `width: auto`, `width: 32px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `gap: 10px`, `padding: 0`, `padding: 0 4px 0 0`, `margin: 0`, `padding: 6px`, `padding: 10px 12px`, `padding: 0 2px`, `padding: 12px`
- **Posicionamento:** `justify-content: flex-start`, `align-items: stretch`, `display: flex`, `align-items: center`, `display: grid`, `place-items: center`, `display: none`
- **Tipografia:** `font-size: 16px`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--sx-ink`, `--sx-paper`, `--sx-soft`, `--sx-mark`.
  - Tema escuro: `html.is-dark [data-pattern="search-expand"] .sx__clear:hover { background: rgba(244, 239, 232, 0.08); }`
- **Bordas:** `border-radius: 999px`, `border: 0`, `outline: none`, `border-radius: 18px`, `border-radius: 12px`, `border-radius: 4px`
- **Sombras:** `box-shadow: 0 16px 36px rgba(28, 23, 20, 0.08)`
- **Animações:** `transition: width 480ms cubic-bezier(0.2, 0.85, 0.2, 1), background-color 240ms ease, color 240ms ease, box-shadow 240ms ease;`; `transition: opacity 180ms ease 140ms;`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<form>`, `<button>`, `<svg>`, `<circle>`, `<path>`, `<input>`, `<ul>`, `<li>`.
- **ARIA:** Papéis: `role="search"`, `role="listbox"`, `role="option"`. Atributos: `aria-expanded`, `aria-label`, `aria-hidden`, `aria-selected`, `aria-activedescendant`.
- **Teclado:** Teclas tratadas explicitamente no JS: `Escape`, `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-expanded`, `aria-selected`, `aria-activedescendant`, `aria-label`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="search-expand"] .sx, [data-pattern="search-expand"] .sx__input { transition: none; } }
  - **JS:** Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por `@media (prefers-reduced-motion: reduce)`.

---

## 7. Extração

- **Arquivos:**
  - `styles/08-search-expand.css`
  - `scripts/08-search-expand.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--sx-ink` | `var(--ink, #1c1714)` | `[data-pattern="search-expand"]` |
| `--sx-paper` | `var(--white, #fffcf7)` | `[data-pattern="search-expand"]` |
| `--sx-soft` | `var(--ink-soft, #5e564e)` | `[data-pattern="search-expand"]` |
| `--sx-mark` | `#f0cfc6` | `[data-pattern="search-expand"]` |

- **Instalação:**
  1. Copie `styles/08-search-expand.css` e `scripts/08-search-expand.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/08-search-expand.css">` e `<script src="scripts/08-search-expand.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="search-expand">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="search-expand"]` (e em `html.is-dark [data-pattern="search-expand"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="search-expand"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-label`, `data-sx`, `data-sx-open`, `data-sx-input`, `data-sx-clear`, `data-sx-list`, `data-sx-empty`, `data-sx-status`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Usar `innerHTML` para inserir `<mark>` — abre brecha de XSS se o termo vier do usuário.
  - Fechar a busca no primeiro `Escape` quando o usuário só queria limpar o texto.
- **Implementações incorretas:**
  - Fazer busca sensível a acentos (`cafe` não encontra `Café`).
  - Esquecer `role="search"` no `<form>`.
- **Comportamentos a preservar:**
  - Normalização NFD para busca acento-insensível.
  - Semântica de dois estágios do `Escape` (limpar → recolher).
- **Limitações:**
  - Filtragem estritamente local nos botões já renderizados em `[data-sx-list]`.
  - Em telas muito estreitas, a largura expandida deve respeitar `max-width: 100%`.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/08-search-expand.css` + `scripts/08-search-expand.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="search-expand"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-label`, `data-sx`, `data-sx-open`, `data-sx-input`, `data-sx-clear`, `data-sx-list`, `data-sx-empty`, `data-sx-status`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-open`. Atributos ARIA dinâmicos: `aria-expanded`, `aria-selected`, `aria-activedescendant`, `aria-label`. Transições completas conforme a tabela da Seção 3: **Recolhido** (`aria-expanded="false"` (sem `.is-open`)); **Expandido** (`.is-open` em `[data-sx]` + `aria-expanded="true"`); **Sem resultados** (`[data-sx-empty]` visível (`hidden = false`)).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `submit`, `input`, `keydown`, `pointerdown`. Teclas tratadas explicitamente no JS: `Escape`, `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Abertura (`click` em `[data-sx-open]`): aplica `.is-open` em `[data-sx]`, `aria-expanded="true"`, foca `[data-sx-input]` e executa `filter()`. Filtragem (`input`): normaliza com `fold(value)` (sem acentos, minúsculas), filtra opções por `data-label`, destaca o trecho casado usando nós DOM seguros (`<mark>` criado via `createElement`, nunca `innerHTML` cru) e alterna `[data-sx-empty]` se `count === 0`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: width 480ms cubic-bezier(0.2, 0.85, 0.2, 1), background-color 240ms ease, color 240ms ease, box-shadow 240ms ease;`; `transition: opacity 180ms ease 140ms;`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Normalização NFD para busca acento-insensível..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="search-expand"] .sx, [data-pattern="search-expand"] .sx__input { transition: none; } }
   - **JS:** Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por `@media (prefers-reduced-motion: reduce)`.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--sx-ink` (`var(--ink, #1c1714)`), `--sx-paper` (`var(--white, #fffcf7)`), `--sx-soft` (`var(--ink-soft, #5e564e)`), `--sx-mark` (`#f0cfc6`). Adaptação ao escuro: `html.is-dark [data-pattern="search-expand"] .sx__clear:hover { background: rgba(244, 239, 232, 0.08); }`

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<form>`, `<button>`, `<svg>`, `<circle>`, `<path>`, `<input>`, `<ul>`, `<li>`; papéis: `role="search"`, `role="listbox"`, `role="option"`; ARIA: `aria-expanded`, `aria-label`, `aria-hidden`, `aria-selected`, `aria-activedescendant`. Teclas tratadas explicitamente no JS: `Escape`, `ArrowDown`, `ArrowUp` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Lista vazia: exibe `[data-sx-empty]` e anuncia no `[data-sx-status]`. Reduced motion: CSS remove transições de largura/opacidade (`rmJS: false`, tratado integralmente em CSS). Nunca usa `innerHTML` para destacar o termo digitado — cria nós de texto e `<mark>` com `textContent`.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/08-search-expand.css`, `scripts/08-search-expand.js` e o miolo HTML dentro de `<div data-pattern="search-expand">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="search-expand"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Recolhido, Expandido, Sem resultados) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
