# 14 · Dropdown

> Contrato canônico de reprodução do Ateliê (`docs/application/formularios/dropdown.md`).
> Fonte de verdade: `styles/14-dropdown.css`, `scripts/14-dropdown.js` e `<section id="dropdown">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Dropdown (`#14`)
- **ID / Escopo:** `dropdown` (`[data-pattern="dropdown"]`)
- **Categoria:** `formularios` (Formulários)
- **Segmento:** `application`
- **Descrição:** O campo mostra o substantivo escolhido. A lista tem a mesma largura e um visto no item atual.
- **Objetivo:** Oferecer um seletor customizado de valor único com abertura suave, navegação completa por teclado e busca rápida por digitação (typeahead).
- **Casos de utilização:**
  - Campos de formulário que escolhem uma opção de uma lista curta/média e exibem o valor selecionado no botão.
  - Substituição estilizada de `<select>` quando é preciso controle total sobre tipografia e animação.
  - **Quando não usar:** Ações/comandos (use `origin-aware-menu` #07) ou seleção múltipla com pastilhas (use `select-modes` #16).
- **Relacionados:**
- `#select-modes` — **Select modes** (`docs/application/formularios/select-modes.md`)
- `#origin-aware-menu` — **Origin aware menu** (`docs/application/sobreposicoes/origin-aware-menu.md`)
- `#date-range` — **Date range** (`docs/application/formularios/date-range.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.dd[data-dd]`: contêiner que recebe `.is-open` e `.is-closing`.
  - `button[data-dd-button][aria-haspopup="listbox"][aria-expanded][aria-controls]`: gatilho com `[data-dd-value]`.
  - `ul[role="listbox"][data-dd-list][aria-labelledby][aria-hidden]`: lista de opções `[role="option"][aria-selected]`.
  - `p.cue[data-dd-status]`: confirmação da escolha.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="dropdown"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-dd`, `data-dd-button`, `data-dd-value`, `data-dd-list`, `data-dd-status`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-labelledby`, `aria-hidden`, `aria-selected`) e papéis (`role="listbox"`, `role="option"`) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="dropdown"]` e os seletores `data-*` consultados em `scripts/14-dropdown.js` (`data-pattern`, `data-dd`, `data-dd-button`, `data-dd-value`, `data-dd-list`, `data-dd-status`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="dropdown"] -->
<div data-pattern="dropdown">
<p class="stage__tag">Ao vivo</p>
              <div class="dd" data-dd>
                <p class="dd__label" id="dd-label">Lugar</p>
                <button type="button" class="dd__button" data-dd-button aria-haspopup="listbox" aria-expanded="false" aria-controls="dd-list" aria-labelledby="dd-label dd-value">
                  <strong id="dd-value" data-dd-value>Janela</strong>
                  <span class="dd__chev" aria-hidden="true"></span>
                </button>
                <ul class="dd__list" id="dd-list" data-dd-list role="listbox" aria-labelledby="dd-label" hidden>
                  <li><button type="button" role="option" aria-selected="true">Janela</button></li>
                  <li><button type="button" role="option" aria-selected="false">Balcão</button></li>
                  <li><button type="button" role="option" aria-selected="false">Calçada</button></li>
                  <li><button type="button" role="option" aria-selected="false">Salão</button></li>
                </ul>
              </div>
              <p class="cue" data-dd-status>Lugar: Janela.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Abertura (`click`, `ArrowDown`, `ArrowUp`, `Enter`, `Space` no botão): aplica `.is-open`, `aria-expanded="true"`, `aria-hidden="false"` e foca a opção atualmente selecionada.
  - Navegação (`keydown` na lista): `ArrowDown`/`ArrowUp` movem o foco, `Home`/`End` saltam aos extremos, `Enter`/`Space` escolhem, `Escape` fecha devolvendo foco ao botão.
  - Typeahead (`typeahead(char)`): acumula letras digitadas numa janela curta (resetada por `bufferTimer`) e pula para a primeira opção cujo texto começa com o buffer.
  - Fechamento (`setOpen(false)`): aplica `.is-closing` com `closeTimer` antes de esconder completamente.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Fechado | `aria-expanded="false"`, `aria-hidden="true"` | Lista oculta, botão mostra o valor escolhido em `[data-dd-value]`. |
| Aberto | `.is-open` em `[data-dd]` + `aria-expanded="true"` | Listbox visível abaixo do campo com opção ativa focada. |
| Fechando | `.is-closing` em `[data-dd]` | Transição curta de recolhimento antes de zerar visibilidade. |

- **Eventos:** `click`, `keydown`, `pointerdown` — registrados no escopo de `[data-pattern="dropdown"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** Fechado, o campo parece uma pilha. Ao abrir, o box desce e os itens deslizam para baixo, um depois do outro. Escolher, clicar fora ou Escape sobe o box e amontoa a pilha antes de esconder. Setas entram na lista. Enter e Space escolhem. As primeiras letras pulam para o item, numa janela de 500 ms. O menu de verbos, que nasce no clique, é o gesto 07.
- **Transições:** `transition: box-shadow 220ms ease;`; `transition: rotate 180ms ease, translate 180ms ease;`; `transition: clip-path 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`
- **Lógica / Pseudocódigo real:**

```text
choose(option):
  options.forEach(o => o.setAttribute("aria-selected", o === option))
  valueEl.textContent = option.textContent
  setOpen(false); button.focus()

typeahead(char):
  buffer += char.toLowerCase()
  clearTimeout(bufferTimer); bufferTimer = setTimeout(() => buffer = "", 500)
  match = options.find(o => o.textContent.toLowerCase().startsWith(buffer))
  if match: match.focus()
```

- **Regras:**
  - Sempre existe exatamente uma opção com `aria-selected="true"`.
  - O campo substitui valor — nunca dispara ação destrutiva.
  - Ao fechar por escolha ou `Escape`, o foco retorna a `[data-dd-button]`.
- **Exceções:**
  - Clique fora (`pointerdown` no documento): fecha sem roubar foco.
  - Reduced motion: abre/fecha sem atraso de `closeTimer`.

---

## 4. Contrato Visual

- **Dimensões:** `width: min(100%, 280px)`, `width: 100%`, `height: 56px`, `width: 8px`, `height: 8px`, `height: 5px`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `margin: 0 0 8px 4px`, `padding: 0 16px 0 18px`, `margin: 0`, `padding: 6px`, `gap: 12px`, `padding: 10px 12px`
- **Posicionamento:** `justify-content: flex-start`, `position: relative`, `display: flex`, `align-items: center`, `justify-content: space-between`, `position: absolute`, `display: none`
- **Tipografia:** `font-size: 0.72rem`, `letter-spacing: 0.14em`, `font-weight: 500`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: `--dd-ink`, `--dd-soft`, `--dd-muted`, `--dd-paper`.
  - Tema escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.
- **Bordas:** `border: 0`, `border-radius: 16px`, `border-radius: 10px`
- **Sombras:** `box-shadow: 0 0 0 1px rgba(28, 23, 20, 0.1), 0 10px 24px rgba(28, 23, 20, 0.05)`, `box-shadow: 0 18px 40px rgba(28, 23, 20, 0.12), 0 0 0 1px rgba(28, 23, 20, 0.06)`
- **Animações:** `transition: box-shadow 220ms ease;`; `transition: rotate 180ms ease, translate 180ms ease;`; `transition: clip-path 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<button>`, `<strong>`, `<span>`, `<ul>`, `<li>`.
- **ARIA:** Papéis: `role="listbox"`, `role="option"`. Atributos: `aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-labelledby`, `aria-hidden`, `aria-selected`.
- **Teclado:** Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp`, `Escape`, `Home`, `End`, `Enter`, `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (`aria-selected`, `aria-expanded`) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="dropdown"] .dd__chev, [data-pattern="dropdown"] .dd__button, [data-pattern="dropdown"] .dd__list, [data-pattern="dropdown"] .dd__list li { transition: none; } [data-pattern="dropdown"] .dd__list li { opacity: 1; translate: none; } }
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/14-dropdown.css`
  - `scripts/14-dropdown.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Variável | Valor padrão | Escopo / Observação |
| --- | --- | --- |
| `--dd-ink` | `var(--ink, #1c1714)` | `[data-pattern="dropdown"]` |
| `--dd-soft` | `var(--ink-soft, #5e564e)` | `[data-pattern="dropdown"]` |
| `--dd-muted` | `var(--muted, #8a8178)` | `[data-pattern="dropdown"]` |
| `--dd-paper` | `var(--white, #fffcf7)` | `[data-pattern="dropdown"]` |

- **Instalação:**
  1. Copie `styles/14-dropdown.css` e `scripts/14-dropdown.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/14-dropdown.css">` e `<script src="scripts/14-dropdown.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="dropdown">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="dropdown"]` (e em `html.is-dark [data-pattern="dropdown"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="dropdown"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-dd`, `data-dd-button`, `data-dd-value`, `data-dd-list`, `data-dd-status`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Usar `role="menu"` para um seletor de valor (seletor de valor é `role="listbox"` + `role="option"`).
  - Esquecer o `typeahead` por letras digitadas.
- **Implementações incorretas:**
  - Não fechar a lista ao clicar fora.
  - Deixar `aria-hidden="false"` na lista recolhida permitindo tabulação invisível.
- **Comportamentos a preservar:**
  - Typeahead com buffer temporizado.
  - Foco automático na opção selecionada ao abrir.
- **Limitações:**
  - Não possui busca por substring (para busca livre use `search-expand` #08).
  - Seleção única; para múltipla use `select-modes` #16.

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/14-dropdown.css` + `scripts/14-dropdown.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="dropdown"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-dd`, `data-dd-button`, `data-dd-value`, `data-dd-list`, `data-dd-status`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: `.is-closing`, `.is-open`. Atributos ARIA dinâmicos: `aria-selected`, `aria-expanded`. Transições completas conforme a tabela da Seção 3: **Fechado** (`aria-expanded="false"`, `aria-hidden="true"`); **Aberto** (`.is-open` em `[data-dd]` + `aria-expanded="true"`); **Fechando** (`.is-closing` em `[data-dd]`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `click`, `keydown`, `pointerdown`. Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp`, `Escape`, `Home`, `End`, `Enter`, `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Fluxo principal: Abertura (`click`, `ArrowDown`, `ArrowUp`, `Enter`, `Space` no botão): aplica `.is-open`, `aria-expanded="true"`, `aria-hidden="false"` e foca a opção atualmente selecionada. Navegação (`keydown` na lista): `ArrowDown`/`ArrowUp` movem o foco, `Home`/`End` saltam aos extremos, `Enter`/`Space` escolhem, `Escape` fecha devolvendo foco ao botão.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: `transition: box-shadow 220ms ease;`; `transition: rotate 180ms ease, translate 180ms ease;`; `transition: clip-path 320ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: opacity 180ms ease, translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1);`; `transition: none;`. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Typeahead com buffer temporizado..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** @media (prefers-reduced-motion: reduce) { [data-pattern="dropdown"] .dd__chev, [data-pattern="dropdown"] .dd__button, [data-pattern="dropdown"] .dd__list, [data-pattern="dropdown"] .dd__list li { transition: none; } [data-pattern="dropdown"] .dd__list li { opacity: 1; translate: none; } }
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: `--dd-ink` (`var(--ink, #1c1714)`), `--dd-soft` (`var(--ink-soft, #5e564e)`), `--dd-muted` (`var(--muted, #8a8178)`), `--dd-paper` (`var(--white, #fffcf7)`). Adaptação ao escuro: Herda automaticamente os tokens globais de `html.is-dark` (`--ink`, `--ink-soft`, `--muted`, `--white`, `--line`, `--pine`, `--terracotta`) via `var(--token, fallback)` — e quando possui fundo claro específico (ex.: trilho ou osso), o override de página vive em `19-dark-wipe.css`.

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<button>`, `<strong>`, `<span>`, `<ul>`, `<li>`; papéis: `role="listbox"`, `role="option"`; ARIA: `aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-labelledby`, `aria-hidden`, `aria-selected`. Teclas tratadas explicitamente no JS: `ArrowDown`, `ArrowUp`, `Escape`, `Home`, `End`, `Enter`, `Space` (além de `Tab`/`Enter`/`Space` nativos em controles interativos). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Clique fora (`pointerdown` no documento): fecha sem roubar foco. Reduced motion: abre/fecha sem atraso de `closeTimer`. Sempre existe exatamente uma opção com `aria-selected="true"`.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/14-dropdown.css`, `scripts/14-dropdown.js` e o miolo HTML dentro de `<div data-pattern="dropdown">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="dropdown"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Fechado, Aberto, Fechando) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
