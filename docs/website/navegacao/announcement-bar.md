# Announcement Bar

> Contrato canônico de reprodução do Ateliê (`docs/website/navegacao/announcement-bar.md`).

---

## 1. Identificação

- **Nome:** Announcement Bar
- **ID / Escopo:** `announcement-bar` (`[data-pattern="announcement-bar"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `website`
- **Descrição:** Faixa de aviso superior dispensável (fechar + reabrir) com badge + CTA e variação ticker com controle de pausa e respeito a reduced motion.
- **Objetivo:** Comunicar novidades, campanhas ou avisos operacionais no topo do site sem interromper a navegação com um modal.
- **Casos de utilização:**
  - Avisos de lançamento, frete ou janela de manutenção no topo da página.
  - Sequência curta de 2 a 4 recados rotativos com controle explícito de pausa (WCAG 2.2.2).
  - **Quando não usar:** Não usar para mensagens longas ou com código de cupom + contador (preferir `banner-promo`).

---

## 2. Estrutura

- **Anatomia:** `.ab-frame`, `.ab-bar[data-ab-dismissible]`, `.ab-badge`, `.ab-link`, `button[data-ab-close]`, `button[data-ab-reopen]`, `[data-ab-ticker-text]`, `[data-ab-prev]`, `[data-ab-next]`, `[data-ab-pause]` e `[data-ab-status]`.
- **Hierarquia:** `[data-pattern="announcement-bar"]` → `.ab-stage` → `[data-variant-panel]` → `.ab-frame` → `.ab-bar` + `.ab-body`.
- **Relação:** `[data-ab-close]` oculta `[data-ab-dismissible]` e revela `[data-ab-reopen]`; `[data-ab-pause]` controla o `setInterval` de `[data-ab-ticker-text]` e espelha em `aria-pressed`.
- **Obrigatórios:** `[data-pattern="announcement-bar"]`, `[data-ab-dismissible]` + `[data-ab-close]` + `[data-ab-reopen]` na variação dispensável; `[data-ab-ticker-text]` + `[data-ab-pause]` no ticker.
- **Opcionais:** `.ab-badge`, `.ab-link`, `[data-ab-prev]`, `[data-ab-next]` e `[data-ab-status]`.
- **HTML:**

```html
<div data-pattern="announcement-bar">
  <div class="ab-frame">
    <div class="ab-bar" data-ab-dismissible role="region" aria-label="Aviso">
      <div class="ab-main"><span class="ab-badge">Novo</span><span>Mensagem curta.</span><a class="ab-link" href="#">Saiba mais</a></div>
      <button type="button" class="ab-icon-btn" data-ab-close aria-label="Fechar aviso">Fechar ✕</button>
    </div>
    <div class="ab-body"><button type="button" class="ab-reopen" data-ab-reopen hidden>Reabrir aviso</button></div>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Inicializa o fechamento/reabertura com transferência de foco e o ticker rotativo a cada `3800ms` (já pausado se `prefers-reduced-motion: reduce`).
- **Estados:** Faixa visível (`hidden = false`) vs dispensada (`hidden = true`, botão reabrir visível); ticker rodando (`aria-pressed="false"`) vs pausado (`aria-pressed="true"`).
- **Eventos:** `click` em `[data-ab-close]`, `[data-ab-reopen]`, `[data-ab-prev]`, `[data-ab-next]`, `[data-ab-pause]` e `.ab-link`.
- **Interações:** Fechar oculta a faixa e move o foco para `Reabrir aviso`; reabrir mostra a faixa e devolve o foco ao botão `Fechar`; `‹`/`›` trocam recados manualmente; `Pausar`/`Retomar` controla o timer.
- **Transições:** Troca direta sem salto lateral; altura da faixa acompanha o conteúdo com `flex-wrap: wrap`.
- **Regras:** Foco nunca fica preso em elemento `hidden`; `clearInterval` é chamado antes de criar novo timer; zero `innerHTML`.
- **Exceções:** Com `prefers-reduced-motion: reduce`, `paused` nasce `true` e o ticker só muda sob clique manual ou se a pessoa clicar em `Retomar`.

---

## 4. Contrato Visual

- **Dimensões:** Botões `.ab-icon-btn` com `min-width: 34px; min-height: 34px`; `.ab-reopen` com `min-height: 36px`.
- **Proporções:** Faixa ocupa `100%` da largura de `.ab-frame`.
- **Espaçamentos:** Padding `10px 14px` na faixa, `gap: 12px`, `18px 16px` no corpo de contexto.
- **Posicionamento:** Topo do contêiner em fluxo normal (em produção, acima do `<header>`).
- **Tipografia:** Texto `0.85rem`; badge `0.72rem` peso `700` uppercase.
- **Cores:** Fundo escuro de alto contraste `--ab-bg: #1c1714` (`#2e2621` em `html.is-dark`), texto `#fffdf9`, badge `--ab-accent: #e06a4f`.
- **Bordas:** `1px solid var(--ab-line)`, raio `14px` no frame, `8px` nos botões de ação e `999px` no badge.
- **Sombras:** Nenhuma sombra externa; separação por contraste de superfície.
- **Animações:** Sem animação contínua de marquee; alternância discreta de texto a cada `3800ms` com pausa obrigatória.

---

## 5. Responsividade

- **Desktop:** Mensagem, badge e controles na mesma linha.
- **Tablet:** Wrap suave quando o texto cresce.
- **Mobile:** `.ab-main` faz `flex-wrap: wrap` em `390px` mantendo botões acessíveis e zero overflow horizontal.
- **Alterações de estrutura:** Quebra automática de linha entre texto e controles sem cortar texto.
- **Comportamentos em telas menores:** Alvos de toque preservados (`>= 34px`).

---

## 6. Acessibilidade

- **Semântica:** `<div role="region" aria-label>` para a faixa, `<button type="button">` para controles e `<a href>` para o CTA.
- **ARIA:** `aria-label` descritivo em fechar/anterior/próximo, `aria-pressed` no botão pausar, `role="status" aria-live="polite"` em `[data-ab-status]`.
- **Teclado:** `Tab` percorre link e botões; `Enter`/`Space` aciona fechar, reabrir, anterior, próximo e pausar.
- **Foco:** Ao fechar, foco vai para `[data-ab-reopen]`; ao reabrir, foco volta para `[data-ab-close]`; `:focus-visible` de `2px solid var(--ab-accent)`.
- **Leitores de tela:** `[data-ab-status]` anuncia dispensa, reabertura, troca manual de recado e estado de pausa.
- **Reduced motion:** `window.matchMedia('(prefers-reduced-motion: reduce)').matches` inicializa o ticker já pausado.

---

## 7. Extração

- **Arquivos:** `website/styles/w1-navegacao.css` (bloco `[data-pattern="announcement-bar"]`) e `website/scripts/w1-navegacao.js` (IIFE correspondente). Não copiar `00-base.css` nem `00-shell.js`.
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Token | Valor padrão (claro / escuro) | Efeito |
| --- | --- | --- |
| `--ab-bg` | `#1c1714 / #2e2621` | Fundo da faixa de aviso |
| `--ab-ink` | `#fffdf9 / #f4efe8` | Texto e controles da faixa |
| `--ab-accent` | `#e06a4f / #f08469` | Badge de destaque e foco |

- **Instalação:** Incluir o CSS escopado via `<link rel="stylesheet">`, colar o HTML com `[data-pattern="announcement-bar"]` e carregar o script com `<script defer>`.
- **Adaptação visual:** Sobrescrever os tokens locais dentro de `[data-pattern="announcement-bar"]` (e `html.is-dark [data-pattern="announcement-bar"]`) sem alterar a lógica JS.
- **O que não remover:** `[data-pattern="announcement-bar"]`, `[data-ab-dismissible]`, `[data-ab-close]`, `[data-ab-reopen]`, `[data-ab-ticker-text]`, `[data-ab-pause]`.
- **O que substituir:** Texto do anúncio, rótulo do badge, link CTA e array `messages` no script.

---

## 8. Cuidados

- **Erros comuns:** Criar ticker automático sem botão de pausa (viola WCAG 2.2.2); perder o foco ao esconder a faixa.
- **Implementações incorretas:** Usar `<marquee>` ou rolagem horizontal infinita impossível de pausar.
- **Comportamentos a preservar:** Transferência de foco entre fechar e reabrir, pausa por padrão em reduced motion e `clearInterval` limpo.
- **Limitações:** O estado dispensado não grava em `localStorage` na demo para facilitar testes repetidos.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="announcement-bar"]`; obrigatórios `data-ab-dismissible`, `data-ab-close`, `data-ab-reopen`, `data-ab-ticker-text` e `data-ab-pause`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Estados: faixa visível vs dispensada (`hidden` alternado com `[data-ab-reopen]`); ticker ativo vs pausado (`aria-pressed="false"|"true"`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em fechar/reabrir alterna `hidden` e move o foco; `click` em `‹`/`›` muda o índice manualmente; `click` em pausar liga/desliga o `setInterval`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Não há animação de layout ou marquee; apenas atualização de texto em `3800ms` sem CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Em JS, `window.matchMedia('(prefers-reduced-motion: reduce)').matches` faz o ticker nascer pausado (`paused = true`, `aria-pressed="true"`).
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--ab-bg`, `--ab-ink`, `--ab-surface`, `--ab-surface-ink` e `--ab-accent` com fallback claro e adaptação em `html.is-dark`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="region"`, `aria-label` nos botões, `aria-pressed` na pausa, transferência explícita de foco ao fechar/reabrir e região viva `[data-ab-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.ab-main` usa `flex-wrap: wrap` e `min-width: 0`, evitando qualquer overflow em `390px`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Cliques repetidos em pausar sempre chamam `clearInterval` antes de agendar novo timer; índice usa aritmética modular segura.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="announcement-bar"]` de `website/styles/w1-navegacao.css` e a IIFE `04. Announcement Bar` de `website/scripts/w1-navegacao.js`.
