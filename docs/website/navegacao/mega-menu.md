# Mega Menu & Navigation Variations

> Contrato canônico de reprodução do Ateliê (`docs/website/navegacao/mega-menu.md`).

---

## 1. Identificação

- **Nome:** Mega Menu & Navigation Variations
- **ID / Escopo:** `mega-menu` (`[data-pattern="mega-menu"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `website`
- **Descrição:** Painel multi-coluna categorizado com ícones SVG inline, descrições e cartão de destaque lateral, mais variação dropdown simples.
- **Objetivo:** Organizar arquiteturas de informação com múltiplos grupos sem sobrecarregar a barra superior nem sacrificar a navegação por teclado.
- **Casos de utilização:**
  - Sites de produto ou documentação com 6 a 15 destinos agrupáveis em 2–3 colunas.
  - Dropdowns simples de 1 coluna para menus institucionais curtos (`Empresa`).
  - **Quando não usar:** Não usar quando houver apenas 3–4 links simples (preferir `site-header`).

---

## 2. Estrutura

- **Anatomia:** `.mm-shell`, `.mm-bar`, `.mm-triggers`, `button.mm-trigger[data-mm-trigger]`, `.mm-panel[data-mm-panel]` (colunas `.mm-col` + `.mm-feature`), `.mm-dropdown[data-mm-panel]`, `[data-mm-placeholder]` e `[data-mm-status]`.
- **Hierarquia:** `[data-pattern="mega-menu"]` → `.mm-stage` → `[data-variant-panel]` → `.mm-shell` → `.mm-bar` + `[data-mm-placeholder]` + `[data-mm-panel]`.
- **Relação:** Cada `button[data-mm-trigger]` aponta para o `id` do seu `[data-mm-panel]` via `aria-controls` e espelha visibilidade em `aria-expanded`.
- **Obrigatórios:** `[data-pattern="mega-menu"]`, `[data-mm-trigger]` com `aria-expanded` e `aria-controls`, e `[data-mm-panel]` com `id` correspondente e atributo `hidden`.
- **Opcionais:** `.mm-feature`, `.mm-ico` (SVG inline), `[data-mm-placeholder]` e `[data-mm-status]`.
- **HTML:**

```html
<div data-pattern="mega-menu">
  <div class="mm-shell">
    <div class="mm-bar">
      <span class="mm-brand">Marca</span>
      <div class="mm-triggers">
        <button type="button" class="mm-trigger" data-mm-trigger aria-expanded="false" aria-controls="mm-p1">Plataforma</button>
      </div>
    </div>
    <div class="mm-panel" id="mm-p1" data-mm-panel hidden role="region" aria-label="Menu Plataforma">...</div>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** O script registra clique e teclado nos gatilhos, setas/Escape dentro dos painéis e clique fora em `document` para fechar qualquer painel aberto.
- **Estados:** Todos fechados (`aria-expanded="false"`, painéis `hidden`, placeholder visível); um painel aberto (`aria-expanded="true"`, painel sem `hidden`, placeholder oculto).
- **Eventos:** `click` e `keydown` em `[data-mm-trigger]`; `keydown` em `[data-mm-panel]`; `click` em `document` (fechamento externo) e nos links `.mm-shell a`.
- **Interações:** Clique ou `Enter`/`Space` alterna o painel; `ArrowRight`/`ArrowLeft` move entre gatilhos; `ArrowDown` abre e foca o primeiro link; `ArrowDown`/`ArrowUp` percorre links internos; `Escape` ou clique fora fecha e devolve o foco ao gatilho.
- **Transições:** Abertura anima `mmReveal` (`opacity 0→1`, `translateY(-6px→0)`, `180ms`); seta `.mm-chev` gira em `180ms`.
- **Regras:** No máximo um painel aberto por vez; clique fora de `root` fecha sem roubar foco; `Escape` sempre devolve o foco ao gatilho que abriu o painel.
- **Exceções:** Trocar de gatilho fecha o anterior antes de abrir o novo; sem links no painel, `ArrowDown` não lança erro.

---

## 4. Contrato Visual

- **Dimensões:** Gatilhos `min-height: 40px`; ícones `28x28px`; dropdown simples `max-width: 260px`; shell `min-height: 290px`.
- **Proporções:** Grid do mega painel: `repeat(2, minmax(0, 1fr)) 200px` no desktop.
- **Espaçamentos:** Padding `16px` no painel, `gap: 16px` entre colunas, `8px 10px` em cada item.
- **Posicionamento:** Fluxo contido dentro de `.mm-shell` com margem `12px` para não cortar em containers com `overflow`.
- **Tipografia:** Títulos de coluna em `0.72rem` uppercase; título de item `0.86rem` peso `600`; descrição `0.76rem`.
- **Cores:** Claro: `--mm-bg: #fffdf9`, `--mm-accent: #c4452b`. Escuro: `--mm-bg: #1d1a17`, `--mm-accent: #e06a4f`.
- **Bordas:** `1px solid var(--mm-line)`, raio `12px` no painel e `10px` nos itens e gatilhos.
- **Sombras:** `--mm-shadow` (`0 18px 40px rgba(28,23,20,0.14)` claro; `0 22px 44px rgba(0,0,0,0.5)` escuro).
- **Animações:** `@keyframes mmReveal` (`180ms`, `opacity` + `transform`) e rotação de `.mm-chev` (`180ms`).

---

## 5. Responsividade

- **Desktop:** 3 colunas (2 listas + destaque lateral de `200px`).
- **Tablet:** Mantém 3 colunas enquanto houver largura suficiente.
- **Mobile:** Em `<= 720px`, `.mm-panel` colapsa para `grid-template-columns: 1fr` empilhando colunas e destaque.
- **Alterações de estrutura:** Grid passa de 3 colunas para 1 coluna; barra faz wrap limpo dos gatilhos.
- **Comportamentos em telas menores:** Sem overflow horizontal em `390px`; todos os itens permanecem clicáveis por toque.

---

## 6. Acessibilidade

- **Semântica:** `<button type="button">` para gatilhos, `<div role="region" aria-label>` para painéis, `<ul>/<li>/<a>` para listas.
- **ARIA:** `aria-expanded`, `aria-controls`, `role="region"`, `aria-label` e região viva `[data-mm-status]`.
- **Teclado:** `ArrowLeft`/`ArrowRight` nos gatilhos, `ArrowDown`/`ArrowUp` nos links internos, `Escape` fecha e devolve foco, `Tab` segue fluxo natural.
- **Foco:** `:focus-visible` de `2px solid var(--mm-accent)`; foco devolvido ao `opener` no `Escape`.
- **Leitores de tela:** `[data-mm-status]` anuncia abertura, fechamento com Escape e item selecionado.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` desativa `mmReveal` e transições de `.mm-chev`, `.mm-trigger` e `.mm-item`.

---

## 7. Extração

- **Arquivos:** `website/styles/w1-navegacao.css` (bloco `[data-pattern="mega-menu"]`) e `website/scripts/w1-navegacao.js` (IIFE correspondente). Não copiar `00-base.css` nem `00-shell.js`.
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Token | Valor padrão (claro / escuro) | Efeito |
| --- | --- | --- |
| `--mm-bg` | `#fffdf9 / #1d1a17` | Fundo da barra e painéis |
| `--mm-surface` | `#f5efe6 / #26211d` | Fundo do palco e hover de item |
| `--mm-accent` | `#c4452b / #e06a4f` | Estado ativo, ícones e foco |
| `--mm-shadow` | `0 18px 40px ...` | Elevação do painel aberto |

- **Instalação:** Incluir o CSS escopado via `<link rel="stylesheet">`, colar o HTML com `[data-pattern="mega-menu"]` e carregar o script com `<script defer>`.
- **Adaptação visual:** Sobrescrever os tokens locais dentro de `[data-pattern="mega-menu"]` (e `html.is-dark [data-pattern="mega-menu"]`) sem alterar a lógica JS.
- **O que não remover:** `[data-pattern="mega-menu"]`, `[data-mm-trigger]`, `[data-mm-panel]`, `aria-controls`, `aria-expanded` e `hidden`.
- **O que substituir:** Rótulos dos gatilhos, colunas, ícones SVG, textos do cartão `.mm-feature` e `href` reais.

---

## 8. Cuidados

- **Erros comuns:** Abrir mega menu apenas no `:hover` (inacessível no teclado e no touch); esquecer `aria-controls`.
- **Implementações incorretas:** Usar `role="menu"` sem implementar `roving tabindex` completo (em sites, disclosure com `aria-expanded` + links é mais robusto).
- **Comportamentos a preservar:** Fechamento exclusivo (um painel por vez), `Escape` devolvendo foco e fechamento por clique fora.
- **Limitações:** Na demo o painel renderiza em fluxo interno de `.mm-shell`; em produção pode usar `position: absolute; left: 0; right: 0`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="mega-menu"]`; atributos obrigatórios `data-mm-trigger`, `aria-expanded`, `aria-controls`, `data-mm-panel`, `id` e `hidden`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Estados: fechado (`aria-expanded="false"`, `panel.hidden = true`) e aberto (`aria-expanded="true"`, `panel.hidden = false`, no máximo 1 por vez).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` alterna painel; `ArrowLeft`/`ArrowRight` navega entre gatilhos; `ArrowDown` abre e foca 1º link; `ArrowDown`/`ArrowUp` percorre links; `Escape` e clique fora fecham.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animam `opacity` e `transform` (`mmReveal` 180ms) e rotação de `.mm-chev` (180ms); nenhum item muda de largura ou altura.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS remove `animation` e `transition` sob `prefers-reduced-motion: reduce`; abertura e fechamento ficam instantâneos.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--mm-bg`, `--mm-surface`, `--mm-ink`, `--mm-muted`, `--mm-accent` e `--mm-shadow` com fallback claro e sobrescrita em `html.is-dark`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Botões nativos com `aria-expanded`/`aria-controls`, painéis `role="region"`, teclado completo com devolução de foco no `Escape` e região viva `[data-mm-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Abaixo de `720px`, `.mm-panel` vira 1 coluna (`grid-template-columns: 1fr`), mantendo botões com `min-height: 40px` e zero overflow horizontal.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Trocar de gatilho fecha o anterior; clique fora de `root` limpa estados; clique em item fecha o painel; `Escape` devolve foco ao gatilho certo.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="mega-menu"]` de `website/styles/w1-navegacao.css` e a IIFE `02. Mega Menu` de `website/scripts/w1-navegacao.js`, sem `00-base.css`/`00-shell.js`.
