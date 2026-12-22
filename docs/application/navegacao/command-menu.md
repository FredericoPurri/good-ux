# A2-08 · Command Menu (Ctrl/Cmd+K)

> Contrato canônico de reprodução do Ateliê (`docs/application/navegacao/command-menu.md`).
> Fonte de verdade: `application/styles/a2-nav-overlays.css`, `application/scripts/a2-nav-overlays.js` e `<section id="command-menu">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Command Menu (Ctrl/Cmd+K) (`A2-08`)
- **ID / Escopo:** `command-menu` (`[data-pattern="command-menu"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `application`
- **Descrição:** Paleta de comandos acionável por botão ou Ctrl/Cmd+K, busca instantânea com destaque <mark>, grupos de ações, atalhos <kbd> e navegação por teclado.
- **Objetivo:** Dar acesso instantâneo por teclado a ações frequentes, navegação entre módulos e preferências.
- **Casos de utilização:**
  - Aplicações corporativas e painéis densos com múltiplos atalhos e telas.
  - **Quando não usar:** Usar `innerHTML` não sanitizado no destaque da busca ou esquecer de devolver o foco ao gatilho ao fechar.
- **Relacionados:**
- `index.html#search-expand` — **08 · Search expand** (`docs/application/formularios/search-expand.md`)
- `index.html#modal-open` — **13 · Modal open** (`docs/application/sobreposicoes/modal-open.md`)
- `#resizable-panels` — **A2-13 · Resizable Panels** (`docs/application/interacoes/resizable-panels.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Botão gatilho `[data-cm-open]` exibindo `<kbd class="cm-kbd">Ctrl K</kbd>`.
  - Backdrop `.cm-backdrop[data-cm-backdrop][hidden]` com `.cm-dialog[role="dialog"][aria-modal="true"]`.
  - Input `[data-cm-input][role="combobox"]`, lista `[data-cm-list][role="listbox"]` com grupos `.cm-group` e opções `.cm-option[role="option"]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="command-menu"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="command-menu"`, `data-cm-open`, `data-cm-backdrop`, `data-cm-input`, `data-cm-list`, `data-cm-cue`, `role="dialog"`, `role="combobox"`, `role="listbox"`, `role="option"`, `aria-activedescendant`, `aria-selected`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="command-menu"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-nav-overlays.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="command-menu">
  <button type="button" class="cm-trigger" data-cm-open>Abrir paleta... <kbd class="cm-kbd">Ctrl K</kbd></button>
  <div class="cm-backdrop" data-cm-backdrop hidden>
    <div class="cm-dialog" role="dialog" aria-modal="true" aria-label="Paleta de comandos">
      <input type="search" class="cm-input" data-cm-input role="combobox" aria-controls="cm-listbox">
      <div id="cm-listbox" class="cm-list" role="listbox" data-cm-list></div>
    </div>
  </div>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--cm-surface`, `--cm-surface-2`, `--cm-ink`, `--cm-muted`, `--cm-line`, `--cm-accent`, `--cm-accent-soft`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="command-menu"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="command-menu"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Fechada: `[data-cm-backdrop]` com `hidden`.
- Aberta: backdrop visível, foco no `[data-cm-input]`, item ativo marcado com `aria-selected="true"` e refletido em `aria-activedescendant`.
- Sem resultados: exibe `.cm-empty`.

---

## 5. Comportamento e Eventos

- `click` em `[data-cm-open]` ou `keydown` global `Ctrl+K`/`Cmd+K` abre/alterna a paleta.
- `input` em `[data-cm-input]` filtra sem acentos e destaca o trecho via nós DOM `<mark>` seguros.
- `ArrowDown`/`ArrowUp` percorrem opções filtradas; `Enter` executa; `Escape` ou clique no backdrop fecha e devolve o foco.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Abertura/fechamento instantâneos para resposta de teclado sem latência.
- **Movimento reduzido:** Sem animações dependentes de movimento.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** Padrão Combobox + Listbox dentro de `role="dialog" aria-modal="true"`, `aria-activedescendant` sincronizado e devolução de foco ao elemento anterior (`lastFocused`).
- **Responsividade (mobile `<= 720px`):** `.cm-dialog` usa `width: min(560px, 100%)` com padding externo de 16px e lista com `max-height: 300px; overflow-y: auto`.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Busca sem resultados impede erro ao pressionar `ArrowDown`/`Enter`; `Ctrl+K` quando já aberta fecha a paleta.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="command-menu">` em `application/componentes.html` e o bloco `A2-08` de `application/styles/a2-nav-overlays.css` + `application/scripts/a2-nav-overlays.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="command-menu"]` com os ganchos `data-pattern="command-menu"`, `data-cm-open`, `data-cm-backdrop`, `data-cm-input`, `data-cm-list`, `data-cm-cue`, `role="dialog"`, `role="combobox"`, `role="listbox"`, `role="option"`, `aria-activedescendant`, `aria-selected`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Fechada: `[data-cm-backdrop]` com `hidden`. Aberta: backdrop visível, foco no `[data-cm-input]`, item ativo marcado com `aria-selected="true"` e refletido em `aria-activedescendant`. Sem resultados: exibe `.cm-empty`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-cm-open]` ou `keydown` global `Ctrl+K`/`Cmd+K` abre/alterna a paleta. `input` em `[data-cm-input]` filtra sem acentos e destaca o trecho via nós DOM `<mark>` seguros. `ArrowDown`/`ArrowUp` percorrem opções filtradas; `Enter` executa; `Escape` ou clique no backdrop fecha e devolve o foco.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Abertura/fechamento instantâneos para resposta de teclado sem latência. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Sem animações dependentes de movimento.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--cm-surface`, `--cm-surface-2`, `--cm-ink`, `--cm-muted`, `--cm-line`, `--cm-accent`, `--cm-accent-soft`), sobrescritos no seletor `html.is-dark [data-pattern="command-menu"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Padrão Combobox + Listbox dentro de `role="dialog" aria-modal="true"`, `aria-activedescendant` sincronizado e devolução de foco ao elemento anterior (`lastFocused`).
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.cm-dialog` usa `width: min(560px, 100%)` com padding externo de 16px e lista com `max-height: 300px; overflow-y: auto`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Busca sem resultados impede erro ao pressionar `ArrowDown`/`Enter`; `Ctrl+K` quando já aberta fecha a paleta.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-08` de `application/styles/a2-nav-overlays.css`, o bloco `A2-08` de `application/scripts/a2-nav-overlays.js` e o miolo do `.pattern__stage` em `application/componentes.html#command-menu`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
