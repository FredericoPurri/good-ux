# Floating Navigation

> Contrato canônico de reprodução do Ateliê (`docs/website/navegacao/floating-nav.md`).

---

## 1. Identificação

- **Nome:** Floating Navigation
- **ID / Escopo:** `floating-nav` (`[data-pattern="floating-nav"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `website`
- **Descrição:** Barra flutuante em formato de pílula centrada no topo ou na base do viewport simulado, com indicador ativo deslizante (pill glide).
- **Objetivo:** Oferecer navegação rápida entre 3 a 5 seções de uma página sem ocupar a largura inteira do topo.
- **Casos de utilização:**
  - Landing pages de produto, portfólios e páginas de lançamento com poucas seções.
  - Navegação inferior (dock) em experiências mobile-first para alcance do polegar.
  - **Quando não usar:** Não usar quando houver muitos itens ou subníveis (preferir `site-header` ou `mega-menu`).

---

## 2. Estrutura

- **Anatomia:** `.fn-controls` + `button[data-fn-pos]` (alternar topo/base), `.fn-viewport[data-fn-viewport]`, `nav.fn-pillbar[data-fn-bar]`, `span.fn-indicator[data-fn-indicator]`, `button.fn-btn[data-fn-item]`, `.fn-view` e `[data-fn-status]`.
- **Hierarquia:** `[data-pattern="floating-nav"]` → `.fn-stage` → `.fn-controls` + `.fn-viewport` → `.fn-dock` → `.fn-pillbar` (`.fn-indicator` + `.fn-btn*`) + `.fn-view`.
- **Relação:** O script mede `offsetLeft` e `offsetWidth` do botão `[data-fn-item]` com `aria-current="true"` e aplica em `[data-fn-indicator]`; `[data-fn-pos]` alterna `.is-bottom` em `[data-fn-viewport]`.
- **Obrigatórios:** `[data-pattern="floating-nav"]`, `[data-fn-bar]`, `[data-fn-indicator]` e ao menos dois `[data-fn-item]` com `aria-current`.
- **Opcionais:** `[data-fn-pos]`, `.fn-view` (`[data-fn-title]`, `[data-fn-desc]`) e `[data-fn-status]`.
- **HTML:**

```html
<div data-pattern="floating-nav">
  <div class="fn-viewport" data-fn-viewport>
    <div class="fn-dock">
      <nav class="fn-pillbar" data-fn-bar aria-label="Seções">
        <span class="fn-indicator" data-fn-indicator aria-hidden="true"></span>
        <button type="button" class="fn-btn" data-fn-item="visao" aria-current="true">Visão</button>
        <button type="button" class="fn-btn" data-fn-item="recursos" aria-current="false">Recursos</button>
      </nav>
    </div>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Na inicialização, `requestAnimationFrame` posiciona o indicador no primeiro botão ativo; cliques, setas e `resize` recalculam `width` e `translateX`.
- **Estados:** Item ativo (`aria-current="true"`) vs inativo (`aria-current="false"`); posição topo (padrão) vs base (`.is-bottom` em `.fn-viewport`, `aria-pressed="true"` em `[data-fn-pos]`).
- **Eventos:** `click` e `keydown` (`ArrowRight`/`ArrowLeft`) em `[data-fn-item]`; `click` em `[data-fn-pos]`; `resize` em `window`.
- **Interações:** Clicar ou usar setas alterna a seção, desliza a pílula e atualiza o conteúdo de demonstração; clicar no botão de posição alterna topo ↔ base.
- **Transições:** `.fn-indicator` anima `transform` e `width` em `280ms cubic-bezier(0.22, 1, 0.36, 1)`; `.fn-btn` anima `color` em `200ms`.
- **Regras:** O indicador nunca intercepta cliques (`pointer-events: none`); sempre permanece alinhado ao botão ativo após redimensionamento.
- **Exceções:** Em `resize`, o script lê o botão com `aria-current="true"` e realinha o indicador; se faltar elemento opcional, falha de forma silenciosa.

---

## 4. Contrato Visual

- **Dimensões:** Botões `min-height: 36px`, padding `0 14px`; viewport simulado `min-height: 240px`.
- **Proporções:** Pílula abraça os botões (`inline-flex`) limitada a `max-width: 100%` com rolagem horizontal segura se necessário.
- **Espaçamentos:** Padding `5px` na barra, `gap: 4px` entre botões, `20px` no viewport simulado.
- **Posicionamento:** `.fn-pillbar` é `position: relative`; `.fn-indicator` é `position: absolute; top: 5px; left: 0; z-index: 0`; `.fn-btn` tem `z-index: 1`.
- **Tipografia:** Botões em `0.84rem`, peso `500`, `white-space: nowrap`.
- **Cores:** Claro: pílula `--fn-pill: #1c1714` com texto `#fffdf9`. Escuro: `--fn-pill: #f4efe8` com texto `#171412`.
- **Bordas:** Raio `999px` na barra, no indicador e nos botões; `1px solid var(--fn-line)`.
- **Sombras:** `--fn-shadow` (`0 12px 30px rgba(28,23,20,0.16)` claro; `0 14px 34px rgba(0,0,0,0.5)` escuro).
- **Animações:** `transform` e `width` em `280ms cubic-bezier(0.22, 1, 0.36, 1)`.

---

## 5. Responsividade

- **Desktop:** Pílula centrada com folga lateral sobre o conteúdo.
- **Tablet:** Mesmo comportamento sem quebras.
- **Mobile:** Em `390px`, `max-width: 100%` + `overflow-x: auto` evita qualquer overflow da página; modo `.is-bottom` facilita o uso com polegar.
- **Alterações de estrutura:** `.fn-viewport.is-bottom` inverte a coluna com `flex-direction: column-reverse`.
- **Comportamentos em telas menores:** Botões mantêm `white-space: nowrap` e `min-height: 36px`.

---

## 6. Acessibilidade

- **Semântica:** `<nav aria-label>` contendo `<button type="button">` nativos.
- **ARIA:** `aria-current="true"|"false"` nos itens, `aria-hidden="true"` no indicador, `aria-pressed` no alternador de posição, região viva `[data-fn-status]`.
- **Teclado:** `Tab`, `Enter`/`Space`, `ArrowRight` e `ArrowLeft` com wrap circular entre os botões.
- **Foco:** `:focus-visible` com `outline: 2px solid var(--fn-accent); outline-offset: 2px`.
- **Leitores de tela:** Anuncia a seção selecionada e a mudança de ancoragem topo/base em `[data-fn-status]`.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` desativa transições em `.fn-indicator` e `.fn-btn`.

---

## 7. Extração

- **Arquivos:** `website/styles/w1-navegacao.css` (bloco `[data-pattern="floating-nav"]`) e `website/scripts/w1-navegacao.js` (IIFE correspondente). Não copiar `00-base.css` nem `00-shell.js`.
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Token | Valor padrão (claro / escuro) | Efeito |
| --- | --- | --- |
| `--fn-bg` | `rgba(255,253,249,0.92) / rgba(29,26,23,0.92)` | Superfície translúcida da pílula |
| `--fn-pill` | `#1c1714 / #f4efe8` | Cor do indicador ativo |
| `--fn-pill-ink` | `#fffdf9 / #171412` | Cor do rótulo ativo |
| `--fn-shadow` | `0 12px 30px ...` | Elevação da barra flutuante |

- **Instalação:** Incluir o CSS escopado via `<link rel="stylesheet">`, colar o HTML com `[data-pattern="floating-nav"]` e carregar o script com `<script defer>`.
- **Adaptação visual:** Sobrescrever os tokens locais dentro de `[data-pattern="floating-nav"]` (e `html.is-dark [data-pattern="floating-nav"]`) sem alterar a lógica JS.
- **O que não remover:** `[data-pattern="floating-nav"]`, `[data-fn-bar]`, `[data-fn-indicator]`, `[data-fn-item]` e `aria-current`.
- **O que substituir:** Rótulos das seções e o mapa `sections` em JS (ou vincular a âncoras reais da página).

---

## 8. Cuidados

- **Erros comuns:** Animar `left` em vez de `transform: translateX(...)`; esquecer de recalcular no `resize`.
- **Implementações incorretas:** Colocar mais de 6 itens longos dentro da pílula flutuante.
- **Comportamentos a preservar:** Medição dinâmica via `offsetLeft`/`offsetWidth`, `pointer-events: none` no indicador e suporte a setas.
- **Limitações:** Na demo a ancoragem ocorre dentro de `.fn-viewport`; em produção aplicar `position: fixed; left: 50%; transform: translateX(-50%)`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="floating-nav"]`; obrigatórios `data-fn-bar`, `data-fn-indicator`, `data-fn-item` e `aria-current`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Estados: botão ativo (`aria-current="true"`) vs inativo (`false`); ancoragem topo vs base (`.is-bottom` em `.fn-viewport` e `aria-pressed="true"` em `[data-fn-pos]`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` ou `ArrowLeft`/`ArrowRight` seleciona a seção e move o indicador; `click` em `[data-fn-pos]` alterna topo/base; `resize` recalcula a geometria.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animam `transform` e `width` em `280ms cubic-bezier(0.22, 1, 0.36, 1)` e `color` em `200ms`; os botões não mudam de tamanho nem causam CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS desativa transições em `.fn-indicator` e `.fn-btn` sob `prefers-reduced-motion: reduce`, tornando o salto instantâneo.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--fn-bg`, `--fn-pill`, `--fn-pill-ink`, `--fn-muted` e `--fn-shadow` com fallback claro e inversão em `html.is-dark`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<nav aria-label>`, `<button type="button">`, `aria-current`, `aria-pressed`, `aria-hidden` no indicador, setas esquerda/direita e região viva `[data-fn-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px` e `390px`, `max-width: 100%; overflow-x: auto` impede overflow horizontal e `.is-bottom` aproxima os botões do polegar.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   `resize` reposiciona o indicador no item ativo; cliques rápidos sobrescrevem a transição CSS suavemente sem estado órfão.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="floating-nav"]` de `website/styles/w1-navegacao.css` e a IIFE `03. Floating Navigation` de `website/scripts/w1-navegacao.js`.
