# Promotional & Announcement Banners

> Contrato canônico de reprodução do Ateliê (`docs/website/banners/banner-promo.md`).

---

## 1. Identificação

- **Nome:** Promotional & Announcement Banners
- **ID / Escopo:** `banner-promo` (`[data-pattern="banner-promo"]`)
- **Categoria:** `banners` (Banners)
- **Segmento:** `website`
- **Descrição:** Faixa promocional com contador regressivo pausável, botão de cupom copiável 100% compatível com `file://` e variação announcement discreta.
- **Objetivo:** Destacar campanhas com prazo e código de desconto facilitando a cópia com um clique e oferecendo alternativa discreta para comunicados.
- **Casos de utilização:**
  - Campanhas promocionais com cupom copiável e contagem regressiva.
  - Comunicados editoriais discretos inseridos entre seções da página.
  - **Quando não usar:** Não usar no topo global permanente (preferir `announcement-bar`).

---

## 2. Estrutura

- **Anatomia:** `.bp-card`, `.bp-tag`, `.bp-title`, `.bp-timer` (`[data-bp-timer]`), `button.bp-coupon[data-bp-coupon]` (`[data-bp-coupon-label]`), `button.bp-pause[data-bp-pause]`, `.bp-subtle` e `[data-bp-status]`.
- **Hierarquia:** `[data-pattern="banner-promo"]` → `.bp-stage` → `[data-variant-tabs]` + `[data-variant-panel]` → `.bp-card` (ou `.bp-subtle`).
- **Relação:** `[data-bp-coupon]` guarda o código no próprio atributo; `[data-bp-pause]` controla o `setInterval` que atualiza `[data-bp-timer]`.
- **Obrigatórios:** `[data-pattern="banner-promo"]`, `[data-bp-timer]`, `[data-bp-pause]` (`aria-pressed`), `[data-bp-coupon]` e `[data-bp-coupon-label]`.
- **Opcionais:** `.bp-tag`, variação `.bp-subtle` e `[data-bp-status]`.
- **HTML:**

```html
<div data-pattern="banner-promo">
  <div class="bp-card" role="region" aria-label="Oferta">
    <div class="bp-row">
      <h3 class="bp-title">20% off na licença anual</h3>
      <div class="bp-timer"><strong data-bp-timer>03:42:18</strong></div>
    </div>
    <div class="bp-tools">
      <button type="button" class="bp-coupon" data-bp-coupon="ATELIER20"><span data-bp-coupon-label>Copiar cupom: ATELIER20</span></button>
      <button type="button" class="bp-pause" data-bp-pause aria-pressed="false">Pausar contador</button>
    </div>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Formata e decrementa o contador a cada 1s (pausado por padrão em reduced motion). Ao clicar no cupom, tenta `navigator.clipboard.writeText` e cai automaticamente para `textarea` + `document.execCommand("copy")` em `file://`, aplicando `.is-copied` por `2200ms`.
- **Estados:** Contador rodando (`aria-pressed="false"`) vs pausado (`aria-pressed="true"`); cupom em repouso vs copiado (`.is-copied` por `2200ms`).
- **Eventos:** `click` em `[data-bp-pause]`, `[data-bp-coupon]` e links internos.
- **Interações:** Clicar no cupom copia o código, destaca borda/texto verde e anuncia na região viva; clicar em pausar congela ou retoma o relógio.
- **Transições:** Números usam `font-variant-numeric: tabular-nums` para não tremer a largura a cada segundo.
- **Regras:** Cópia nunca lança exceção não tratada em `file://`; timer de reset de `.is-copied` é limpo antes de reagendar.
- **Exceções:** Quando o contador zera, reinicia o ciclo de demo (`3h`); se `navigator.clipboard` rejeitar por origem `file://`, o fallback síncrono completa o fluxo sem erro de console.

---

## 4. Contrato Visual

- **Dimensões:** Botões `.bp-coupon` e `.bp-pause` com `min-height: 40px`.
- **Proporções:** Card ocupa `100%` da largura; linha superior e barra de ferramentas usam `flex-wrap: wrap`.
- **Espaçamentos:** Padding `20px` no card promocional e `14px 18px` na faixa discreta; `gap: 14px`.
- **Posicionamento:** Fluxo normal de bloco.
- **Tipografia:** Título em `var(--bp-display)` `1.2rem`; contador em `0.92rem` `tabular-nums`.
- **Cores:** Card escuro `--bp-bg: #1c1714` (`#2a221d` no escuro) com `--bp-accent: #e06a4f` e confirmação `--bp-ok: #5cd697`; faixa discreta acompanha claro/escuro via `--bp-surface`.
- **Bordas:** Raio `16px` no card; borda tracejada (`dashed`) no cupom que vira sólida verde em `.is-copied`.
- **Sombras:** Nenhuma sombra externa.
- **Animações:** Atualização discreta a cada `1000ms` sem movimento espacial.

---

## 5. Responsividade

- **Desktop:** Título à esquerda, relógio à direita e ferramentas abaixo em linha.
- **Tablet:** Wrap natural sem cortes.
- **Mobile:** Em `390px`, relógio e botões quebram de linha com folga e zero overflow horizontal.
- **Alterações de estrutura:** `flex-wrap: wrap` em `.bp-row`, `.bp-tools` e `.bp-subtle`.
- **Comportamentos em telas menores:** Botões preservam `min-height: 40px`.

---

## 6. Acessibilidade

- **Semântica:** `<div role="region" aria-label>`, `<button type="button">` para cupom e pausa.
- **ARIA:** `aria-pressed` no botão de pausa, `aria-label="Tempo restante"` no contador, `role="status" aria-live="polite"` em `[data-bp-status]`.
- **Teclado:** `Tab` alcança cupom, pausa e links; `Enter`/`Space` aciona.
- **Foco:** `:focus-visible` de `2px solid var(--bp-accent)`.
- **Leitores de tela:** Anuncia a cópia do código e o estado de pausa do contador.
- **Reduced motion:** Em JS, `paused = reduce.matches` faz o contador iniciar pausado.

---

## 7. Extração

- **Arquivos:** `website/styles/w1-banners.css` (bloco `[data-pattern="banner-promo"]`) e `website/scripts/w1-banners.js` (IIFE correspondente). Não copiar `00-base.css` nem `00-shell.js`.
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Token | Valor padrão (claro / escuro) | Efeito |
| --- | --- | --- |
| `--bp-bg` | `#1c1714 / #2a221d` | Fundo do banner promocional |
| `--bp-surface` | `#f5efe6 / #1d1a17` | Fundo do announcement discreto |
| `--bp-accent` | `#e06a4f` | Badge e foco |
| `--bp-ok` | `#5cd697` | Estado .is-copied do cupom |

- **Instalação:** Incluir o CSS escopado via `<link rel="stylesheet">`, colar o HTML com `[data-pattern="banner-promo"]` e carregar o script com `<script defer>`.
- **Adaptação visual:** Sobrescrever os tokens locais dentro de `[data-pattern="banner-promo"]` (e `html.is-dark [data-pattern="banner-promo"]`) sem alterar a lógica JS.
- **O que não remover:** `[data-pattern="banner-promo"]`, `[data-bp-timer]`, `[data-bp-pause]`, `[data-bp-coupon]` e `[data-bp-coupon-label]`.
- **O que substituir:** Texto da oferta, valor inicial do contador e código em `data-bp-coupon`.

---

## 8. Cuidados

- **Erros comuns:** Assumir que `navigator.clipboard` sempre funciona em `file://` sem fallback; omitir `tabular-nums` no relógio.
- **Implementações incorretas:** Deixar contador rodando sem botão de pausa nem respeito a reduced motion.
- **Comportamentos a preservar:** Fallback `execCommand("copy")`, `tabular-nums` e pausa inicial em reduced motion.
- **Limitações:** O tempo restante é demonstrativo e não sincronizado com relógio de servidor.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="banner-promo"]`; obrigatórios `data-bp-timer`, `data-bp-pause`, `data-bp-coupon` e `data-bp-coupon-label`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Estados: contador ativo vs pausado (`aria-pressed`), cupom repouso vs `.is-copied` (2200ms).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-bp-coupon]` copia via Clipboard API ou fallback `execCommand` e aplica `.is-copied`; `click` em `[data-bp-pause]` liga/desliga o `setInterval`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Não há animação de geometria; `tabular-nums` garante zero CLS a cada segundo.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   JS inicializa `paused = reduce.matches`, mantendo o contador parado quando `prefers-reduced-motion: reduce` está ativo.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--bp-bg`, `--bp-surface`, `--bp-surface-ink`, `--bp-accent` e `--bp-ok` com fallback claro e adaptação em `html.is-dark`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="region"`, `aria-pressed`, `aria-label` no contador, foco visível e região viva `[data-bp-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.bp-row`, `.bp-tools` e `.bp-subtle` fazem `flex-wrap: wrap` mantendo alvos `>= 40px` sem overflow em `390px`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Rejeição de `navigator.clipboard` em `file://` aciona `copyFallback` sem erro; cliques repetidos limpam o timeout anterior.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="banner-promo"]` de `website/styles/w1-banners.css` e a IIFE `09. Banner Promo` de `website/scripts/w1-banners.js`.
