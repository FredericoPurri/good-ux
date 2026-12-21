# CTA, Full-width, Image & Split Banners

> Contrato canônico de reprodução do Ateliê (`docs/website/banners/banner-cta.md`).

---

## 1. Identificação

- **Nome:** CTA, Full-width, Image & Split Banners
- **ID / Escopo:** `banner-cta` (`[data-pattern="banner-cta"]`)
- **Categoria:** `banners` (Banners)
- **Segmento:** `website`
- **Descrição:** Três composições de banner de conversão intermediária: full-width de alto contraste, imagem SVG offline com scrim de legibilidade e split banner 50%/50%.
- **Objetivo:** Criar pausas visuais de alto impacto no meio ou fim da página para conduzir a pessoa usuária a uma única ação principal.
- **Casos de utilização:**
  - Encerramento de seção convidando para download, contato ou demonstração.
  - Destaque editorial 50/50 combinando arte e texto curto.
  - **Quando não usar:** Não usar quando a chamada exigir cupom copiável ou contador (preferir `banner-promo`).

---

## 2. Estrutura

- **Anatomia:** `.bc-full` (full-width), `.bc-img` (`svg` + `.bc-scrim`), `.bc-split` (`.bc-split__media` + `.bc-split__body`), `.bc-btn` e `[data-bc-status]`.
- **Hierarquia:** `[data-pattern="banner-cta"]` → `.bc-stage` → `[data-variant-tabs]` + `[data-variant-panel]` → `.bc-full` | `.bc-img` | `.bc-split`.
- **Relação:** Abas `[data-variant-tabs]` alternam os três painéis; links `.bc-btn` anunciam a ação em `[data-bc-status]`.
- **Obrigatórios:** `[data-pattern="banner-cta"]`, título, CTA `.bc-btn` e `.bc-scrim` na variação `.bc-img`.
- **Opcionais:** Parágrafo auxiliar, arte SVG inline e `[data-bc-status]`.
- **HTML:**

```html
<div data-pattern="banner-cta">
  <div class="bc-split" role="region" aria-label="Chamada">
    <div class="bc-split__media"><span>Arte offline</span></div>
    <div class="bc-split__body">
      <h3>Título direto</h3>
      <p>Descrição curta.</p>
      <a class="bc-btn" href="#acao">Solicitar proposta</a>
    </div>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** As variações são controladas pelas abas acessíveis da casca; a IIFE escopada intercepta cliques de demonstração para dar feedback imediato na região viva.
- **Estados:** 3 variações visuais selecionáveis via `[data-variant-tabs]` (`hidden`).
- **Eventos:** `click` nos links `.bc-stage a`.
- **Interações:** Alternar abas exibe cada arquitetura de banner; clicar no CTA anuncia o acionamento.
- **Transições:** Sem animações pesadas; troca instantânea e limpa.
- **Regras:** Scrim `.bc-scrim` sempre entre o SVG (`z-index: -2`) e o texto (`isolation: isolate`); zero imagem externa.
- **Exceções:** Em produção, remover o `preventDefault` dos links para navegar ao destino real.

---

## 4. Contrato Visual

- **Dimensões:** CTA `.bc-btn` com `min-height: 42px`; mídia do split com `min-height: 190px`.
- **Proporções:** Split em `minmax(0, 1fr) minmax(0, 1fr)` (50% / 50%).
- **Espaçamentos:** Padding `28px 24px` no full-width, `32px 24px` na imagem e `24px` no corpo do split.
- **Posicionamento:** `position: relative; isolation: isolate` em `.bc-img`; CSS Grid em `.bc-split`.
- **Tipografia:** Títulos em `var(--bc-display)` `clamp(1.2rem, 2.5vw, 1.55rem)`; corpo `0.88rem`.
- **Cores:** Full-width e imagem usam superfície escura de alto contraste com `#fffdf9`; split usa `--bc-surface` (`#fffdf9` claro / `#1d1a17` escuro) e `--bc-accent`.
- **Bordas:** Raio `16px` nos banners, `1px solid var(--bc-line)` no split e `999px` nos botões.
- **Sombras:** Nenhuma sombra externa.
- **Animações:** Nenhuma animação contínua.

---

## 5. Responsividade

- **Desktop:** Full-width em linha, split em 2 colunas 50/50.
- **Tablet:** Mantém 2 colunas no split até `720px`.
- **Mobile:** Em `<= 720px`, `.bc-split` empilha em 1 coluna (`grid-template-columns: 1fr`) e `.bc-full` faz `flex-wrap: wrap`.
- **Alterações de estrutura:** Empilhamento vertical do split mantendo a área visual acima do texto.
- **Comportamentos em telas menores:** Zero overflow horizontal em `390px`; botão preserva `min-height: 42px`.

---

## 6. Acessibilidade

- **Semântica:** `<div role="region" aria-label>`, cabeçalho, parágrafo e `<a class="bc-btn">`.
- **ARIA:** `aria-hidden="true"` na arte SVG e no scrim; `role="status" aria-live="polite"` em `[data-bc-status]`.
- **Teclado:** `Tab` alcança o CTA; `Enter` aciona o link.
- **Foco:** `:focus-visible` de `2px solid var(--bc-accent)` com `outline-offset: 2px`.
- **Leitores de tela:** `[data-bc-status]` confirma o CTA acionado na demo.
- **Reduced motion:** Sem movimento contínuo; 100% compatível com reduced motion.

---

## 7. Extração

- **Arquivos:** `website/styles/w1-banners.css` (bloco `[data-pattern="banner-cta"]`) e `website/scripts/w1-banners.js` (IIFE correspondente). Não copiar `00-base.css` nem `00-shell.js`.
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Token | Valor padrão (claro / escuro) | Efeito |
| --- | --- | --- |
| `--bc-bg` | `#1c1714 / #2a221d` | Fundo do banner full-width |
| `--bc-surface` | `#fffdf9 / #1d1a17` | Fundo do corpo do split banner |
| `--bc-ink` | `#1c1714 / #f4efe8` | Texto no split banner |
| `--bc-accent` | `#c4452b / #e06a4f` | Cor do CTA e foco |

- **Instalação:** Incluir o CSS escopado via `<link rel="stylesheet">`, colar o HTML com `[data-pattern="banner-cta"]` e carregar o script com `<script defer>`.
- **Adaptação visual:** Sobrescrever os tokens locais dentro de `[data-pattern="banner-cta"]` (e `html.is-dark [data-pattern="banner-cta"]`) sem alterar a lógica JS.
- **O que não remover:** `[data-pattern="banner-cta"]`, `.bc-scrim` (na variação imagem) e `minmax(0, 1fr)` (no split).
- **O que substituir:** Títulos, textos, links dos CTAs e arte SVG/gradiente.

---

## 8. Cuidados

- **Erros comuns:** Usar imagem de fundo sem `.bc-scrim`; colocar múltiplos botões competindo no mesmo banner.
- **Implementações incorretas:** Usar `position: absolute` no texto do split causando sobreposição em telas estreitas.
- **Comportamentos a preservar:** Contraste AA/AAA via scrim, empilhamento em `<= 720px` e altura mínima `42px` no CTA.
- **Limitações:** Na demo o JS apenas intercepta cliques para feedback; em produção o banner pode rodar 100% em HTML+CSS puro.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="banner-cta"]`; obrigatórios `.bc-full`/`.bc-img`/`.bc-split`, `.bc-scrim` na variação imagem e `.bc-btn`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Estados: 3 painéis de variação controlados por `[data-variant-tabs]` (`hidden`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Seleção de aba troca o banner visível; `click` em `.bc-btn` anuncia a ação em `[data-bc-status]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Nenhuma animação contínua ou mudança de geometria; zero CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Sem movimento contínuo; 100% compatível com `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--bc-bg`, `--bc-surface`, `--bc-ink`, `--bc-muted` e `--bc-accent` com fallback claro e adaptação em `html.is-dark`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="region"`, SVG/scrim `aria-hidden="true"`, `:focus-visible` de 2px e região viva `[data-bc-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, `.bc-split` passa para `grid-template-columns: 1fr` e `.bc-full` faz wrap sem overflow em `390px`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Remoção do JS opcional não quebra o layout; links reais funcionam nativamente ao remover o interceptador de demo.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="banner-cta"]` de `website/styles/w1-banners.css` (e opcionalmente a IIFE `10. Banner CTA` de `website/scripts/w1-banners.js`).
