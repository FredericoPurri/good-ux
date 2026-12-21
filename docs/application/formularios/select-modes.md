# 16 · Select modes

> Contrato canônico de reprodução do Ateliê (`docs/application/formularios/select-modes.md`).
> Fonte de verdade: `styles/16-select-modes.css`, `scripts/16-select-modes.js` e `<section id="select-modes">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Select modes (`#16`)
- **ID / Escopo:** `select-modes` (`[data-pattern="select-modes"]`)
- **Categoria:** `formularios` (Formulários)
- **Segmento:** `application`
- **Descrição:** O mesmo campo aceita um item ou vários. No simples a lista fecha. No múltiplo ela soma pastilhas e continua aberta.
- **Objetivo:** Unificar seleção simples e seleção múltipla com pastilhas removíveis no mesmo padrão de listbox acessível, mantendo navegação por teclado e typeahead.
- **Casos de utilização:**
  - Filtros de tags, categorias ou responsáveis onde o produto pode operar em modo único ou múltiplo.
  - Formulários que precisam mostrar escolhas múltiplas como chips removíveis sem fechar a lista.
  - **Quando não usar:** Quando apenas seleção simples é necessária (use `dropdown` #14, mais enxuto).
- **Relacionados:**
- `#dropdown` — **Dropdown** (`docs/application/formularios/dropdown.md`)
- `#search-expand` — **Search expand** (`docs/application/formularios/search-expand.md`)
- `#date-range` — **Date range** (`docs/application/formularios/date-range.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.sm[data-sm]`: contêiner raiz com `.is-single` ou `.is-multi`, `.is-open`, `.is-closing`, `.is-filled`.
  - Alternador de modo `[role="tablist"]` com `[data-sm-mode]` (`single` / `multi`).
  - `button[data-sm-button][aria-haspopup="listbox"][aria-expanded][aria-controls]` + `[data-sm-value]` + contêiner de pastilhas `[data-sm-chips]`.
  - `ul[role="listbox"][data-sm-list][aria-multiselectable]` com `[role="option"][aria-selected]`.
  - `p.cue[data-sm-status]`: resume as escolhas atuais.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="select-modes"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-sm`, `data-sm-mode`, `data-sm-chips`, `data-sm-button`, `data-sm-value`, `data-sm-list`, `data-sm-status`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-label`, `aria-selected`, `aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-labelledby`, `aria-multiselectable`) e papéis (`role="tablist"`, `role="tab"`, `role="listbox"`, `role="option"`) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="select-modes"]` e os seletores `data-*` consultados em `scripts/16-select-modes.js` (`data-pattern`, `data-sm`, `data-sm-button`, `data-sm-value`, `data-sm-list`, `data-sm-chips`, `data-sm-status`, `data-sm-mode`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="select-modes"] -->
<div data-pattern="select-modes">
<p class="stage__tag">Ao vivo</p>
              <div class="sm is-single" data-sm>
                <div class="sm__switch" role="tablist" aria-label="Modo da lista">
                  <button type="button" role="tab" data-sm-mode="single" aria-selected="true">Simples</button>
                  <button type="button" role="tab" data-sm-mode="multi" aria-selected="false" tabindex="-1">Múltiplos</button>
                </div>
                <p class="sm__label" id="sm-label">Na mesa</p>
                <div class="sm__box">
                  <div class="sm__control">
                    <div class="sm__chips" data-sm-chips></div>
                    <button type="button" class="sm__open" data-sm-button aria-haspopup="listbox" aria-expanded="false" aria-controls="sm-list">
                      <span data-sm-value>Escolher</span>
                      <span class="sm__chev" aria-hidden="true"></span>
                    </button>
                  </div>
                  <ul class="sm__list" id="sm-list" data-sm-list role="listbox" aria-labelledby="sm-label" aria-multiselectable="false" hidden>
                    <li><button type="button" role="option" aria-selected="false">Pão</button></li>
                    <li><button type="button" role="option" aria-selected="false">Manteiga</button></li>
                    <li><button type="button" role="option" aria-selected="false">Geleia</button></li>
                    <li><button type="button" role="option" aria-selected="false">Café</button></li>
                    <li><button type="button" role="option" aria-selected="false">Fruta</button></li>
                  </ul>
                </div>
              </div>
              <p class="cue" data-sm-status>Um item. A lista fecha ao escolher.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Troca de modo (`setMode(next)`): alterna `.is-single`/`.is-multi`, atualiza `aria-multiselectable` na lista e repinta valor/pastilhas.
  - Escolha simples (`choose(option)` em `.is-single`): marca apenas a opção clicada, atualiza `[data-sm-value]` e fecha a lista.
  - Escolha múltipla (`choose(option)` em `.is-multi`): alterna `aria-selected` da opção, mantém a lista aberta, redesenha pastilhas via `paintChips(names)` (cada pastilha tem botão `×` que remove sem fechar a lista).
  - Teclado: setas, `Home`/`End`, `Enter`/`Space`, `Escape` e `typeahead(char)` com `bufferTimer`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Modo Simples | `.is-single` + `aria-multiselectable="false"` | Escolher uma opção substitui `[data-sm-value]` e fecha a lista. |
| Modo Múltiplo | `.is-multi` + `aria-multiselectable="true"` | Escolher alterna opções mantendo a lista aberta; pastilhas aparecem em `[data-sm-chips]`. |
| Preenchido | `.is-filled` em `[data-sm]` | Indica ao menos uma escolha ativa (tira cor de placeholder). |
| Aberto / Fechando | `.is-open` / `.is-closing` | Controla exibição e saída suave da listbox. |

- **Eventos:** `click`, `keydown`, `pointerdown` — registrados no escopo de `[data-pattern="select-modes"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** No simples, a escolha substitui o texto e a lista fecha. No múltiplo, cada clique soma ou tira, a lista fica aberta e o campo mostra a pastilha. O × tira sem fechar. Trocar para simples guarda só o primeiro. Clique fora e Escape fecham nos dois. O box desce ao abrir e sobe ao fechar, como no gesto 14.
- **Transições:** `transition: rotate 180ms ease, translate 180ms ease;`; `transition: clip-path 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
choose(opt):
  if mode === "single":
    clearOthers(); opt.ariaSelected = "true"
    setOpen(false)
  else:
    opt.ariaSelected = String(opt.ariaSelected !== "true")
    paintChips(picked()) // cria botões × com createElement
  root.classList.toggle("is-filled", picked().length > 0)
  say()
```

- **Regras:**
  - Clicar no `×` de uma pastilha chama `stopPropagation()` para remover a opção sem fechar ou reabrir a lista indevidamente.
  - Pastilhas são construídas com `document.createElement` e `textContent` (sem `innerHTML`).
  - `aria-multiselectable` sempre reflete o modo ativo.
- **Exceções:**
  - Desmarcar todas as opções no modo múltiplo: remove `.is-filled` e volta ao texto placeholder.
  - Reduced motion: abre/fecha sem atraso.

---

## 4. Contrato Visual

- **Dimensões:** `min-height: 540px`, `width: min(100%, 320px)`, `min-height: 56px`, `height: 28px`, `height: 1`, `min-width: 40px`, `min-height: 36px`, `width: 1px`, `height: 1px`, `width: 8px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `padding: 3px`, `padding: 6px 12px`, `margin: 0 0 8px 4px`, `gap: 6px`, `padding: 8px 8px 8px 14px`, `padding: 0 8px 0 10px`, `gap: 8px`, `padding: 0 6px 0 0`
- **Posicionamento:** `justify-content: flex-start`, `position: relative`, `display: inline-flex`, `display: flex`, `align-items: center`, `display: none`, `justify-content: space-between`, `justify-content: flex-end`
- **Tipografia:** `font-size: 0.72rem`, `letter-spacing: 0.14em`, `font-size: 0.88rem`, `font-size: 1rem`, `line-height: 1`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--sm-ink`, `--sm-soft`, `--sm-muted`, `--sm-paper`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border-radius: 999px`, `border: 0`, `border-radius: 16px`, `border-radius: 10px`
- **Sombras:** `box-shadow: 0 4px 10px rgba(28, 23, 20, 0.06)`, `box-shadow: 0 0 0 1px rgba(28, 23, 20, 0.1), 0 12px 28px rgba(28, 23, 20, 0.05)`, `box-shadow: 0 18px 40px rgba(28, 23, 20, 0.12), 0 0 0 1px rgba(28, 23, 20, 0.06)`
- **Animações:** `transition: rotate 180ms ease, translate 180ms ease;`; `transition: clip-path 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<span>`, `<ul>`, `<li>`.
- **ARIA:** Papéis: `role="tablist"`, `role="tab"`, `role="listbox"`, `role="option"`. Atributos: `aria-label`, `aria-selected`, `aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-labelledby`, `aria-multiselectable`.
- **Teclado:** Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp`, `Escape`, `Home`, `End`, `Enter`, `Space`, `ArrowRight`, `ArrowLeft` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-selected`, `aria-label`, `aria-hidden`, `aria-expanded`, `aria-multiselectable`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="select-modes"] .sm__chev, [data-pattern="select-modes"] .sm__list, [data-pattern="select-modes"] .sm__list li { transition: none; } [data-pattern="select-modes"] .sm__list li { opacity: 1; translate: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/16-select-modes.css`
  - `scripts/16-select-modes.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--sm-ink` | `var(--ink, #1c1714)` | `[data-pattern="select-modes"]` |
| `--sm-soft` | `var(--ink-soft, #5e564e)` | `[data-pattern="select-modes"]` |
| `--sm-muted` | `var(--muted, #8a8178)` | `[data-pattern="select-modes"]` |
| `--sm-paper` | `var(--white, #fffcf7)` | `[data-pattern="select-modes"]` |

- **Instalação:**
  1. Copie `styles/16-select-modes.css` e `scripts/16-select-modes.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/16-select-modes.css">` e `<script src="scripts/16-select-modes.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="select-modes">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="select-modes"]` (e em `html.is-dark [data-pattern="select-modes"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="select-modes"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-sm`, `data-sm-button`, `data-sm-value`, `data-sm-list`, `data-sm-chips`, `data-sm-status`, `data-sm-mode`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Fechar a lista após cada clique no modo múltiplo, obrigando o usuário a reabrir N vezes.
  - Deixar o clique no `×` da pastilha borbulhar até o botão principal do select.
- **Implementações incorretas:**
  - Renderizar pastilhas como `<span>` clicável em vez de `<button>` acessível com rótulo de remoção.
- **Comportamentos a preservar:**
  - Diferença clara de comportamento: simples fecha ao escolher, múltiplo permanece aberto e gera pastilhas.
  - Typeahead e navegação completa por teclado em ambos os modos.
- **Limitações:**
  - Lista fixa em HTML; para busca textual livre em listas grandes, combinar com `search-expand` #08.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/16-select-modes.css` + `scripts/16-select-modes.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="select-modes"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-sm`, `data-sm-button`, `data-sm-value`, `data-sm-list`, `data-sm-chips`, `data-sm-status`, `data-sm-mode`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-filled`, `.is-closing`, `.is-open`, `.is-single`, `.is-multi`. Atributos ARIA dinâmicos: `aria-selected`, `aria-label`, `aria-hidden`, `aria-expanded`, `aria-multiselectable`. Transições completas conforme a tabela da Seção 3: **Modo Simples** (`.is-single` + `aria-multiselectable="false"`); **Modo Múltiplo** (`.is-multi` + `aria-multiselectable="true"`); **Preenchido** (`.is-filled` em `[data-sm]`); **Aberto / Fechando** (`.is-open` / `.is-closing`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `keydown`, `pointerdown`. Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp`, `Escape`, `Home`, `End`, `Enter`, `Space`, `ArrowRight`, `ArrowLeft` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Troca de modo (`setMode(next)`): alterna `.is-single`/`.is-multi`, atualiza `aria-multiselectable` na lista e repinta valor/pastilhas. Escolha simples (`choose(option)` em `.is-single`): marca apenas a opção clicada, atualiza `[data-sm-value]` e fecha a lista.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: rotate 180ms ease, translate 180ms ease;`; `transition: clip-path 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Diferença clara de comportamento: simples fecha ao escolher, múltiplo permanece aberto e gera pastilhas..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="select-modes"] .sm__chev, [data-pattern="select-modes"] .sm__list, [data-pattern="select-modes"] .sm__list li { transition: none; } [data-pattern="select-modes"] .sm__list li { opacity: 1; translate: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--sm-ink` (`var(--ink, #1c1714)`), `--sm-soft` (`var(--ink-soft, #5e564e)`), `--sm-muted` (`var(--muted, #8a8178)`), `--sm-paper` (`var(--white, #fffcf7)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<span>`, `<ul>`, `<li>`; papéis: `role="tablist"`, `role="tab"`, `role="listbox"`, `role="option"`; ARIA: `aria-label`, `aria-selected`, `aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-labelledby`, `aria-multiselectable`. Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp`, `Escape`, `Home`, `End`, `Enter`, `Space`, `ArrowRight`, `ArrowLeft` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Desmarcar todas as opções no modo múltiplo: remove `.is-filled` e volta ao texto placeholder. Reduced motion: abre/fecha sem atraso. Clicar no `×` de uma pastilha chama `stopPropagation()` para remover a opção sem fechar ou reabrir a lista indevidamente.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/16-select-modes.css`, `scripts/16-select-modes.js` e o miolo HTML dentro de `<div data-pattern="select-modes">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="select-modes"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Modo Simples, Modo Múltiplo, Preenchido, Aberto / Fechando) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
