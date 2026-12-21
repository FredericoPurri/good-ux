# Hero Sections (Editorial, Imagem & Fullscreen)

> Contrato canônico de reprodução do Ateliê (`docs/website/hero/hero-editorial.md`).

---

## 1. Identificação

- **Nome:** Hero Sections (Editorial, Imagem & Fullscreen)
- **ID / Escopo:** `hero-editorial` (`[data-pattern="hero-editorial"]`)
- **Categoria:** `hero` (Hero)
- **Segmento:** `website`
- **Descrição:** Três variações de hero acima da dobra: centralizado tipográfico, imagem SVG/gradiente offline com scrim legível e fullscreen com indicador clicável de scroll.
- **Objetivo:** Apresentar a proposta central da página com hierarquia clara, contraste protegido e passagem suave para a segunda dobra.
- **Casos de utilização:**
  - Homepages editoriais, páginas de campanha e manifestos onde o título lidera.
  - Aberturas sobre ilustração/foto onde um scrim direcional garante contraste AA/AAA.
  - **Quando não usar:** Não usar quando o produto precisar de demonstração lateral interativa (preferir `hero-split`).

---

## 2. Estrutura

- **Anatomia:** `.he-box`, `.he-centered`, `.he-kicker`, `.he-title`, `.he-lead`, `.he-actions`, `.he-bg-hero` (+ `svg.he-bg-art` + `.he-scrim`), `.he-full-wrap[data-he-full-wrap]`, `button[data-he-scroll-to-fold]` e `.he-fold[data-he-fold]`.
- **Hierarquia:** `[data-pattern="hero-editorial"]` → `.he-stage` → `[data-variant-tabs]` + `[data-variant-panel]` → `.he-box`.
- **Relação:** `[data-he-scroll-to-fold]` rola `[data-he-full-wrap]` até `fold.offsetTop` (`[data-he-fold]`) e anuncia em `[data-he-status]`.
- **Obrigatórios:** `[data-pattern="hero-editorial"]`, título e CTA; na variação imagem, `.he-scrim` sobre `.he-bg-art`; na fullscreen, `[data-he-full-wrap]`, `[data-he-scroll-to-fold]` e `[data-he-fold]`.
- **Opcionais:** `.he-kicker`, CTA secundário `.he-btn--ghost` e `[data-he-status]`.
- **HTML:**

```html
<div data-pattern="hero-editorial">
  <div class="he-box he-centered">
    <span class="he-kicker">Edição 2026</span>
    <h1 class="he-title">Título principal claro.</h1>
    <p class="he-lead">Subtítulo curto que explica o valor.</p>
    <div class="he-actions"><a class="he-btn he-btn--primary" href="#acao">Começar</a></div>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** O script liga o botão `[data-he-scroll-to-fold]` ao `scrollTo` do contêiner fullscreen respeitando `prefers-reduced-motion`.
- **Estados:** 3 variações via `[data-variant-tabs]`; posição topo vs segunda dobra alcançada no painel fullscreen.
- **Eventos:** `click` em `[data-he-scroll-to-fold]` e nos links `.he-box a`.
- **Interações:** Trocar abas alterna entre centralizado, imagem+scrim e fullscreen; clicar em `Descer para o conteúdo ↓` rola até `.he-fold`.
- **Transições:** Rolagem `smooth` por padrão ou `auto` quando `prefers-reduced-motion: reduce` está ativo.
- **Regras:** Arte de fundo sempre `aria-hidden="true"` e `pointer-events: none`; scrim nunca bloqueia cliques (`z-index: -1` com `isolation: isolate`).
- **Exceções:** Se a variação fullscreen não estiver presente na página extraída, o script encerra sem erro.

---

## 4. Contrato Visual

- **Dimensões:** Botões `min-height: 42px`; indicador de scroll `min-height: 38px`; viewport fullscreen simulado `height: 330px`.
- **Proporções:** Título limitado a `max-width: 18ch`; subtítulo a `48ch` para leitura confortável.
- **Espaçamentos:** Padding `40px 24px` no centralizado e `44px 26px` na variação com imagem.
- **Posicionamento:** `position: relative; isolation: isolate` em `.he-bg-hero` para empilhar SVG (`z-index: -2`) e scrim (`z-index: -1`) atrás do texto.
- **Tipografia:** Display `clamp(1.5rem, 3.2vw, 2.2rem)`, `line-height: 1.12`; corpo `0.94rem`.
- **Cores:** Claro/escuro via `--he-bg`, `--he-ink`, `--he-accent`; variação imagem mantém texto `#fffdf9` protegido por scrim escuro `rgba(16,14,13,0.82)`.
- **Bordas:** `1px solid var(--he-line)`, raio `16px` no card e `999px` nos botões.
- **Sombras:** Nenhuma sombra externa; profundidade criada por gradiente e scrim.
- **Animações:** Apenas rolagem suave nativa (`scroll-behavior: smooth`), desligada em reduced motion.

---

## 5. Responsividade

- **Desktop:** Tipografia ampla com CTAs lado a lado.
- **Tablet:** `clamp()` escala o título suavemente.
- **Mobile:** Em `390px`, CTAs fazem `flex-wrap: wrap` e padding preserva leitura sem overflow horizontal.
- **Alterações de estrutura:** Escala tipográfica fluida sem media queries extras.
- **Comportamentos em telas menores:** Botões mantêm `min-height: 42px` e toque confortável.

---

## 6. Acessibilidade

- **Semântica:** Cabeçalhos hierárquicos, `<a href>` para navegação e `<button type="button">` para o gatilho de rolagem.
- **ARIA:** `aria-hidden="true"` na arte SVG e no scrim; `role="status" aria-live="polite"` em `[data-he-status]`.
- **Teclado:** `Tab` alcança CTAs e indicador de scroll; `Enter`/`Space` rola até a dobra.
- **Foco:** `:focus-visible` de `2px solid var(--he-accent)` com `outline-offset: 2px`.
- **Leitores de tela:** Anuncia a chegada à segunda dobra e o acionamento dos CTAs.
- **Reduced motion:** CSS troca `scroll-behavior: auto` e JS passa `behavior: "auto"` no `scrollTo`.

---

## 7. Extração

- **Arquivos:** `website/styles/w1-hero.css` (bloco `[data-pattern="hero-editorial"]`) e `website/scripts/w1-hero.js` (IIFE correspondente). Não copiar `00-base.css` nem `00-shell.js`.
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Token | Valor padrão (claro / escuro) | Efeito |
| --- | --- | --- |
| `--he-bg` | `#fffdf9 / #1d1a17` | Fundo do hero centralizado e da dobra |
| `--he-surface` | `#f5efe6 / #26211d` | Fundo do kicker e fullscreen |
| `--he-ink` | `#1c1714 / #f4efe8` | Texto principal |
| `--he-accent` | `#c4452b / #e06a4f` | CTA primário e foco |

- **Instalação:** Incluir o CSS escopado via `<link rel="stylesheet">`, colar o HTML com `[data-pattern="hero-editorial"]` e carregar o script com `<script defer>`.
- **Adaptação visual:** Sobrescrever os tokens locais dentro de `[data-pattern="hero-editorial"]` (e `html.is-dark [data-pattern="hero-editorial"]`) sem alterar a lógica JS.
- **O que não remover:** `[data-pattern="hero-editorial"]`, `.he-scrim`, `[data-he-full-wrap]`, `[data-he-scroll-to-fold]` e `[data-he-fold]`.
- **O que substituir:** Kicker, título, subtítulo, textos/URLs dos CTAs e a ilustração SVG inline.

---

## 8. Cuidados

- **Erros comuns:** Colocar texto branco sobre imagem sem `.he-scrim`; usar `100vh` rígido sem considerar barras móveis.
- **Implementações incorretas:** Usar imagem externa sem fallback offline; esquecer `isolation: isolate` ao usar `z-index` negativo.
- **Comportamentos a preservar:** Largura máxima de leitura (`18ch`/`48ch`), scrim direcional e respeito a reduced motion no `scrollTo`.
- **Limitações:** Na demo o fullscreen usa `330px` internos; em produção usar `min-height: 100svh`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="hero-editorial"]`; obrigatórios `.he-scrim` na variação imagem e `data-he-full-wrap`, `data-he-scroll-to-fold`, `data-he-fold` na variação fullscreen.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Estados: 3 painéis de variação via `[data-variant-tabs]` (`hidden`) e posição de scroll topo vs segunda dobra.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-he-scroll-to-fold]` chama `wrap.scrollTo({ top: fold.offsetTop })`; `click` em CTAs anuncia a ação.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Sem animação contínua; apenas rolagem suave nativa, sem alteração de dimensões ou CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS define `scroll-behavior: auto` e JS passa `behavior: "auto"` quando `prefers-reduced-motion: reduce` está ativo.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--he-bg`, `--he-surface`, `--he-ink`, `--he-muted` e `--he-accent` com fallback claro e sobrescrita `html.is-dark`; variação imagem usa scrim escuro fixo para contraste.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Arte SVG `aria-hidden="true"`, `<button type="button">` para scroll, `:focus-visible` de 2px e `[data-he-status]` com `aria-live="polite"`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Tipografia `clamp()` + `flex-wrap: wrap` nos CTAs garantem leitura e alvos `>= 42px` sem overflow em `390px`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Cliques repetidos no botão de scroll apenas reposicionam em `fold.offsetTop`; ausência de painel fullscreen não quebra a IIFE.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="hero-editorial"]` de `website/styles/w1-hero.css` e a IIFE `06. Hero Editorial` de `website/scripts/w1-hero.js`.
