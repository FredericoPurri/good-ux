# Split Hero & Product Showcase Hero

> Contrato canônico de reprodução do Ateliê (`docs/website/hero/hero-split.md`).

---

## 1. Identificação

- **Nome:** Split Hero & Product Showcase Hero
- **ID / Escopo:** `hero-split` (`[data-pattern="hero-split"]`)
- **Categoria:** `hero` (Hero)
- **Segmento:** `website`
- **Descrição:** Hero dividido em duas colunas (copy + CTAs de um lado, mockup interativo do produto do outro), com variação invertida e seletor de vistas.
- **Objetivo:** Demonstrar o valor do produto imediatamente ao lado da chamada principal, permitindo inspecionar estados reais antes do cadastro.
- **Casos de utilização:**
  - Produtos SaaS, ferramentas técnicas ou painéis onde a interface explica a proposta.
  - Variação invertida quando a mídia precisa liderar a leitura no desktop.
  - **Quando não usar:** Não usar quando não houver mídia/mockup relevante (preferir `hero-editorial`).

---

## 2. Estrutura

- **Anatomia:** `.hs-grid` (`.hs-grid--reversed`), `.hs-copy`, `.hs-ctas`, `.hs-media`, `.hs-views` + `button.hs-view-btn[data-hs-view]`, `.hs-card-metric` (`[data-hs-metric-title]`, `[data-hs-metric-val]`, `[data-hs-metric-desc]`) e `[data-hs-status]`.
- **Hierarquia:** `[data-pattern="hero-split"]` → `.hs-stage` → `[data-variant-panel]` → `.hs-grid` → `.hs-copy` + `.hs-media`.
- **Relação:** Botões `[data-hs-view]` atualizam os 3 slots de texto da prévia e sincronizam `aria-pressed`.
- **Obrigatórios:** `[data-pattern="hero-split"]`, `.hs-grid`, `.hs-copy`, `.hs-media`; na variação showcase, `[data-hs-view]` + `aria-pressed` e os slots `[data-hs-metric-*]`.
- **Opcionais:** `.hs-mock-head`, `.hs-dots`, variação `.hs-grid--reversed` e `[data-hs-status]`.
- **HTML:**

```html
<div data-pattern="hero-split">
  <div class="hs-grid">
    <div class="hs-copy"><h1>Título</h1><p>Resumo.</p><div class="hs-ctas"><a class="hs-btn hs-btn--primary" href="#">Começar</a></div></div>
    <div class="hs-media">
      <div class="hs-views" role="group" aria-label="Vistas">
        <button type="button" class="hs-view-btn" data-hs-view="resumo" aria-pressed="true">Resumo</button>
        <button type="button" class="hs-view-btn" data-hs-view="fluxo" aria-pressed="false">Fluxo</button>
      </div>
      <div class="hs-card-metric"><span data-hs-metric-title>Visão</span><strong data-hs-metric-val>99,4%</strong><span data-hs-metric-desc>Detalhe.</span></div>
    </div>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** A IIFE liga os botões `[data-hs-view]` ao objeto `views`, alterna `aria-pressed` e escreve `textContent` nos slots do mockup.
- **Estados:** Vista ativa (`aria-pressed="true"`) vs inativas (`false`); layout padrão vs invertido (`.hs-grid--reversed`).
- **Eventos:** `click` em `[data-hs-view]` e nos CTAs `.hs-grid a`.
- **Interações:** Clicar em `Resumo`, `Fluxo` ou `Offline` troca imediatamente o card de métrica do mockup e anuncia a vista ativa.
- **Transições:** Troca instantânea de conteúdo dentro do mesmo card sem alterar a grade de 2 colunas.
- **Regras:** Zero `innerHTML`; colunas sempre com `minmax(0, 1fr)` para impedir estouro horizontal.
- **Exceções:** Chave desconhecida em `data-hs-view` é ignorada sem erro; em mobile `order: 0` restaura a ordem natural (copy antes da mídia).

---

## 4. Contrato Visual

- **Dimensões:** CTAs `min-height: 40px`; botões de vista `min-height: 34px`.
- **Proporções:** Grade `50% / 50%` (`minmax(0, 1fr) minmax(0, 1fr)`) alinhada verticalmente ao centro.
- **Espaçamentos:** Padding `24px` (`18px` em mobile), `gap: 20px` entre colunas, `16px` no mockup.
- **Posicionamento:** CSS Grid; `.hs-grid--reversed .hs-media { order: -1 }` no desktop.
- **Tipografia:** Título `clamp(1.35rem, 2.5vw, 1.8rem)`; métrica em `var(--hs-display)` `1.35rem`.
- **Cores:** Claro: `--hs-bg: #fffdf9`, `--hs-surface: #f5efe6`, `--hs-accent: #c4452b`. Escuro: `--hs-bg: #1d1a17`, `--hs-surface: #26211d`, `--hs-accent: #e06a4f`.
- **Bordas:** `1px solid var(--hs-line)`, raio `16px` no grid, `14px` na mídia e `999px` nos botões.
- **Sombras:** Sem sombra pesada; contraste dado por camadas `--hs-bg` e `--hs-surface`.
- **Animações:** Sem animações pesadas; troca instantânea e responsiva.

---

## 5. Responsividade

- **Desktop:** Duas colunas lado a lado (`copy` + `media`, ou invertido).
- **Tablet:** Mantém duas colunas até `720px`.
- **Mobile:** Em `<= 720px`, `grid-template-columns: 1fr` e `order: 0` em `.hs-grid--reversed .hs-media` para manter copy primeiro.
- **Alterações de estrutura:** Empilhamento em coluna única com padding reduzido para `18px`.
- **Comportamentos em telas menores:** Botões de vista fazem `flex-wrap: wrap` sem overflow horizontal em `390px`.

---

## 6. Acessibilidade

- **Semântica:** Cabeçalho, parágrafo, `<a href>` para CTAs, `<div role="group" aria-label>` e `<button type="button">` para vistas.
- **ARIA:** `aria-pressed` nos botões de vista, `aria-label` na vitrine e `role="status" aria-live="polite"` em `[data-hs-status]`.
- **Teclado:** `Tab` percorre CTAs e botões de vista; `Enter`/`Space` alterna a vista.
- **Foco:** `:focus-visible` de `2px solid var(--hs-accent)` com `outline-offset: 2px`.
- **Leitores de tela:** `[data-hs-status]` anuncia qual vista do produto foi selecionada.
- **Reduced motion:** Totalmente compatível por não depender de movimento contínuo.

---

## 7. Extração

- **Arquivos:** `website/styles/w1-hero.css` (bloco `[data-pattern="hero-split"]`) e `website/scripts/w1-hero.js` (IIFE correspondente). Não copiar `00-base.css` nem `00-shell.js`.
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Token | Valor padrão (claro / escuro) | Efeito |
| --- | --- | --- |
| `--hs-bg` | `#fffdf9 / #1d1a17` | Fundo do grid e cards internos |
| `--hs-surface` | `#f5efe6 / #26211d` | Moldura do mockup |
| `--hs-ink` | `#1c1714 / #f4efe8` | Texto principal |
| `--hs-accent` | `#c4452b / #e06a4f` | CTA primário e botão de vista ativo |

- **Instalação:** Incluir o CSS escopado via `<link rel="stylesheet">`, colar o HTML com `[data-pattern="hero-split"]` e carregar o script com `<script defer>`.
- **Adaptação visual:** Sobrescrever os tokens locais dentro de `[data-pattern="hero-split"]` (e `html.is-dark [data-pattern="hero-split"]`) sem alterar a lógica JS.
- **O que não remover:** `[data-pattern="hero-split"]`, `.hs-grid`, `[data-hs-view]`, `aria-pressed` e os slots `[data-hs-metric-*]`.
- **O que substituir:** Copy, CTAs e o dicionário `views` com métricas/ilustrações reais do produto.

---

## 8. Cuidados

- **Erros comuns:** Usar `1fr 1fr` sem `minmax(0, 1fr)` (conteúdo largo pode estourar a coluna); manter `order: -1` no mobile quando o texto deveria vir primeiro.
- **Implementações incorretas:** Trocar o conteúdo do mockup com `innerHTML` não sanitizado.
- **Comportamentos a preservar:** `minmax(0, 1fr)`, reset de `order: 0` em `<= 720px` e `aria-pressed` sincronizado.
- **Limitações:** O mockup da demo usa 3 vistas textuais; pode ser trocado por SVGs inline mantendo o mesmo contrato de botões.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="hero-split"]`; obrigatórios `.hs-grid`, `[data-hs-view]`, `aria-pressed` e `[data-hs-metric-title|val|desc]`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Estados: vista selecionada (`aria-pressed="true"`) vs inativas (`false`), e variação normal vs `.hs-grid--reversed`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-hs-view]` atualiza `aria-pressed`, escreve `textContent` nos 3 slots e anuncia em `[data-hs-status]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Não há animação de layout; a grade `minmax(0, 1fr)` impede salto horizontal.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Comportamento instantâneo e 100% compatível com `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--hs-bg`, `--hs-surface`, `--hs-ink`, `--hs-muted` e `--hs-accent` com fallback claro e adaptação em `html.is-dark`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="group"`, `<button type="button">`, `aria-pressed`, `:focus-visible` de 2px e região viva `[data-hs-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, vira 1 coluna (`grid-template-columns: 1fr`) e zera `order: 0` na variação invertida, sem overflow em `390px`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Chave ausente em `views` não quebra o script; cliques repetidos na vista já ativa são idempotentes.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="hero-split"]` de `website/styles/w1-hero.css` e a IIFE `07. Hero Split` de `website/scripts/w1-hero.js`.
