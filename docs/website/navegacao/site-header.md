# Website Header & Navigation Bar

> Contrato canônico de reprodução do Ateliê (`docs/website/navegacao/site-header.md`).

---

## 1. Identificação

- **Nome:** Website Header & Navigation Bar
- **ID / Escopo:** `site-header` (`[data-pattern="site-header"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `website`
- **Descrição:** Cabeçalho público editorial com 4 variações: padrão com links + CTA, sticky que compacta no scroll, transparente que fica sólido sobre imagem e menu mobile expansível.
- **Objetivo:** Manter orientação e acesso ao CTA principal sem roubar espaço vertical nem perder contraste durante a rolagem.
- **Casos de utilização:**
  - Topo de páginas institucionais e landing pages com até 5 links de primeiro nível.
  - Páginas com hero visual escuro onde o header inicia transparente e precisa ganhar fundo sólido após a dobra.
  - **Quando não usar:** Não usar quando houver mais de 8 categorias hierárquicas (preferir `mega-menu`).

---

## 2. Estrutura

- **Anatomia:** `.sh-frame` (contêiner do palco), `.sh-bar` (barra principal), `.sh-brand` (marca), `.sh-nav` + `.sh-link` (destinos), `.sh-cta` (ação principal), `.sh-burger` + `.sh-drawer` (painel mobile), `[data-sh-status]` (região viva).
- **Hierarquia:** `[data-pattern="site-header"]` → `.sh-stage` → `[data-variant-tabs]` + `[data-variant-panel]` → `.sh-frame` → `header.sh-bar` + `nav.sh-drawer` + `.sh-filler`.
- **Relação:** `[data-sh-scroll-sticky]` controla `[data-sh-bar-sticky]`; `[data-sh-scroll-over]` controla `[data-sh-bar-over]`; `[data-sh-burger]` conecta-se a `#sh-mobile-drawer` (`[data-sh-drawer]`) via `aria-controls` e `aria-expanded`.
- **Obrigatórios:** `[data-pattern="site-header"]`, `[data-sh-scroll-sticky]` + `[data-sh-bar-sticky]` para o sticky, `[data-sh-scroll-over]` + `[data-sh-bar-over]` para o transparente, e `[data-sh-burger]` + `[data-sh-drawer]` + `aria-controls`/`aria-expanded` para o mobile.
- **Opcionais:** `.sh-dot`, `.sh-pill-row`, textos de preenchimento `.sh-filler` e `[data-sh-status]` (recomendado para leitores de tela).
- **HTML:**

```html
<div data-pattern="site-header">
  <div class="sh-frame sh-frame--scroll" data-sh-scroll-sticky tabindex="0">
    <header class="sh-bar sh-bar--sticky" data-sh-bar-sticky>
      <a class="sh-brand" href="#topo"><span class="sh-dot" aria-hidden="true"></span>Marca</a>
      <nav class="sh-nav" aria-label="Principal">
        <a class="sh-link" href="#produto" aria-current="page">Produto</a>
        <a class="sh-link" href="#precos">Preços</a>
      </nav>
      <a class="sh-cta" href="#comecar">Começar</a>
    </header>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Na carga (`defer`), a IIFE localiza `[data-pattern="site-header"]`, registra listeners passivos de `scroll` nos quadros roláveis e conecta o botão hambúrguer ao drawer mobile e à tecla `Escape`.
- **Estados:** Repouso; sticky compactado (`.is-scrolled` quando `scrollTop > 24`); header transparente tornado sólido (`.is-solid` quando `scrollTop > 36`); menu mobile aberto (`aria-expanded="true"`, `drawer.hidden = false`) e fechado (`aria-expanded="false"`, `drawer.hidden = true`).
- **Eventos:** `scroll` (`{ passive: true }`) em `[data-sh-scroll-sticky]` e `[data-sh-scroll-over]`; `click` em `[data-sh-burger]` e links de demonstração; `keydown` (`Escape`) em `root`.
- **Interações:** Rolar os quadros altera `.is-scrolled`/`.is-solid`; clicar em `Menu` alterna o drawer e move o foco ao primeiro link; pressionar `Escape` fecha o drawer e devolve o foco ao botão.
- **Transições:** Padding, background-color, box-shadow e color transicionam em `220ms cubic-bezier(0.22, 1, 0.36, 1)` sem mudar largura nem causar reflow horizontal.
- **Regras:** Listeners nunca saem de `[data-pattern="site-header"]`; foco sempre retorna a `[data-sh-burger]` ao fechar com `Escape`; zero `innerHTML`.
- **Exceções:** Cliques repetidos no botão apenas alternam o booleano `aria-expanded`; com `prefers-reduced-motion: reduce`, todas as transições de barra são desligadas (`transition: none`).

---

## 4. Contrato Visual

- **Dimensões:** Links com `min-height: 36px`; CTA `min-height: 38px`; botão mobile `min-width: 42px; min-height: 42px`; quadros roláveis com `height: 280px`.
- **Proporções:** Barra ocupa `100%` da largura do contêiner; marca e CTA com `flex-shrink: 0`.
- **Espaçamentos:** Padding padrão `14px 18px` (`9px 18px` em `.is-scrolled`); gap `14px` na barra e `16px` entre links.
- **Posicionamento:** `position: sticky; top: 0; z-index: 4` nas variações sticky e transparente; fluxo normal na variação padrão.
- **Tipografia:** Marca em `var(--sh-display)` (`Fraunces`, Georgia, serif, `1rem`, peso `600`); links em `var(--sh-font)` (`Outfit`, system-ui, `0.88rem`, peso `500`).
- **Cores:** Claro: `--sh-bg: #fffdf9`, `--sh-ink: #1c1714`, `--sh-accent: #c4452b`. Escuro (`html.is-dark`): `--sh-bg: #1d1a17`, `--sh-ink: #f4efe8`, `--sh-accent: #e06a4f`.
- **Bordas:** `1px solid var(--sh-line)`, raio `--sh-radius: 14px` no frame e `999px` no CTA.
- **Sombras:** `--sh-shadow` aplicada apenas em `.is-scrolled` e `.is-solid` (`0 10px 26px rgba(28,23,20,0.12)` no claro; `0 12px 30px rgba(0,0,0,0.45)` no escuro).
- **Animações:** `padding`, `background-color`, `box-shadow`, `border-color` e `color` em `220ms`.

---

## 5. Responsividade

- **Desktop:** Links em linha entre marca e CTA sem quebra.
- **Tablet:** Mantém barra em linha com `flex-wrap: wrap` seguro caso o container estreite.
- **Mobile:** Em `<= 720px`, padding cai para `12px 14px`, `gap: 10px` nos links e variação drawer expõe alvos verticais de largura total.
- **Alterações de estrutura:** `.sh-bar` permite wrap limpo; `.sh-drawer` empilha links em coluna com fundo `--sh-surface`.
- **Comportamentos em telas menores:** Sem overflow horizontal em `390px`; quadros roláveis usam `overscroll-behavior: contain`.

---

## 6. Acessibilidade

- **Semântica:** `<header>`, `<nav aria-label>`, `<a href>` e `<button type="button">` nativos.
- **ARIA:** `aria-current="page"` no destino ativo, `aria-expanded` e `aria-controls` no botão mobile, `role="status" aria-live="polite"` na região de feedback.
- **Teclado:** `Tab` percorre links e botões; `Enter`/`Space` aciona o menu mobile; `Escape` fecha o drawer e devolve o foco ao botão.
- **Foco:** `:focus-visible` com `outline: 2px solid var(--sh-accent); outline-offset: 2px`; foco vai ao primeiro link ao abrir o drawer e retorna ao botão ao fechar com `Escape`.
- **Leitores de tela:** `[data-sh-status]` anuncia compactação sticky, troca para sólido, abertura/fechamento do drawer e destino simulado.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` zera transições em `.sh-bar` e `.sh-link`.

---

## 7. Extração

- **Arquivos:** `website/styles/w1-navegacao.css` (bloco `[data-pattern="site-header"]`) e `website/scripts/w1-navegacao.js` (IIFE correspondente). Não copiar `00-base.css` nem `00-shell.js`.
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Token | Valor padrão (claro / escuro) | Efeito |
| --- | --- | --- |
| `--sh-bg` | `#fffdf9 / #1d1a17` | Fundo da barra sólida |
| `--sh-surface` | `#f5efe6 / #26211d` | Fundo do palco e itens do drawer |
| `--sh-ink` | `#1c1714 / #f4efe8` | Texto principal |
| `--sh-accent` | `#c4452b / #e06a4f` | CTA, ponto da marca e anel de foco |

- **Instalação:** Incluir o CSS escopado via `<link rel="stylesheet">`, colar o HTML com `[data-pattern="site-header"]` e carregar o script com `<script defer>`.
- **Adaptação visual:** Sobrescrever os tokens locais dentro de `[data-pattern="site-header"]` (e `html.is-dark [data-pattern="site-header"]`) sem alterar a lógica JS.
- **O que não remover:** `[data-pattern="site-header"]`, `[data-sh-scroll-sticky]`, `[data-sh-bar-sticky]`, `[data-sh-scroll-over]`, `[data-sh-bar-over]`, `[data-sh-burger]`, `[data-sh-drawer]` e `aria-controls`.
- **O que substituir:** Nome da marca, links de navegação, texto do CTA e parágrafos de preenchimento `.sh-filler`.

---

## 8. Cuidados

- **Erros comuns:** Usar `overflow: hidden` no ancestral do `position: sticky` (quebra a fixação); esquecer contraste na variação transparente.
- **Implementações incorretas:** Trocar `<button>` do menu mobile por `<div>` sem `aria-expanded`; disparar animação de altura com `height: auto` em JS.
- **Comportamentos a preservar:** Limiar de scroll (`24px` sticky / `36px` sólido), devolução de foco no `Escape` e listener passivo.
- **Limitações:** Na demonstração, a rolagem ocorre dentro de `.sh-frame--scroll`; em produção, ligar o listener à `window` (`window.scrollY`).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="site-header"]`; atributos obrigatórios `data-sh-scroll-sticky`, `data-sh-bar-sticky`, `data-sh-scroll-over`, `data-sh-bar-over`, `data-sh-burger`, `data-sh-drawer` e `aria-controls`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Estados: repouso, `.is-scrolled` (`scrollTop > 24`), `.is-solid` (`scrollTop > 36`), e drawer aberto/fechado (`aria-expanded="true"|"false"` + `hidden`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `scroll` passivo nos quadros atualiza `.is-scrolled`/`.is-solid`; `click` em `[data-sh-burger]` alterna o drawer e foca o primeiro link; `Escape` fecha o drawer e devolve o foco ao botão.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animam `padding`, `background-color`, `box-shadow`, `border-color` e `color` em `220ms`; a largura e a ordem horizontal dos itens não mudam.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS desativa todas as transições com `@media (prefers-reduced-motion: reduce) { transition: none; }`; JS mantém troca instantânea de classes.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro usa `--sh-bg: #fffdf9` e `--sh-ink: #1c1714`; escuro (`html.is-dark`) sobrescreve para `--sh-bg: #1d1a17`, `--sh-ink: #f4efe8` e `--sh-accent: #e06a4f`, todos com fallback local.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<header>`, `<nav aria-label>`, `<button type="button">`, `aria-current="page"`, `aria-expanded`, `aria-controls`, `:focus-visible` de 2px e região viva `[data-sh-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, padding cai para `12px 14px`, `.sh-bar` faz wrap limpo, links têm `min-height: 36px` e botão mobile `42x42px` sem overflow horizontal.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Clique repetido alterna o estado sem duplicar listeners; `Escape` com drawer fechado não faz nada; links de demo previnem navegação real.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="site-header"]` de `website/styles/w1-navegacao.css` e a IIFE `01. Site Header` de `website/scripts/w1-navegacao.js`; deixar de fora `00-base.css`, `00-shell.js` e a casca `.pattern`.
