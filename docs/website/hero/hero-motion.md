# Video Hero & Animated Hero

> Contrato canônico de reprodução do Ateliê (`docs/website/hero/hero-motion.md`).

---

## 1. Identificação

- **Nome:** Video Hero & Animated Hero
- **ID / Escopo:** `hero-motion` (`[data-pattern="hero-motion"]`)
- **Categoria:** `hero` (Hero)
- **Segmento:** `website`
- **Descrição:** Hero com fundo fluido em `<canvas>` 100% offline simulando vídeo ambiente + botão Pausar/Reproduzir obrigatório, e variação de entrada coreografada com botão de replay.
- **Objetivo:** Entregar atmosfera visual dinâmica sem depender de arquivos de vídeo externos e cumprindo rigorosamente WCAG 2.2.2 e `prefers-reduced-motion`.
- **Casos de utilização:**
  - Aberturas de marca que precisam de fundo vivo leve e 100% offline.
  - Entrada escalonada curta de título, subtítulo e badge sob controle do usuário.
  - **Quando não usar:** Não usar em páginas com texto denso acima da dobra (preferir `hero-editorial`).

---

## 2. Estrutura

- **Anatomia:** `.hm-frame`, `canvas.hm-canvas[data-hm-canvas]`, `.hm-scrim`, `button.hm-ctrl[data-hm-toggle]`, `.hm-content`, `.hm-choreo[data-hm-choreo]`, `[data-hm-step="1|2|3"]`, `button[data-hm-replay]` e `[data-hm-status]`.
- **Hierarquia:** `[data-pattern="hero-motion"]` → `.hm-stage` → `[data-variant-panel]` → `.hm-frame` (`canvas` + `.hm-scrim` + `.hm-top` + `.hm-content`).
- **Relação:** `[data-hm-toggle]` controla o loop `requestAnimationFrame` de `[data-hm-canvas]` e espelha em `aria-pressed`; `[data-hm-replay]` reinicia `.is-entered` em `[data-hm-choreo]`.
- **Obrigatórios:** `[data-pattern="hero-motion"]`, `[data-hm-canvas]` e `[data-hm-toggle]` (`aria-pressed`) na variação vídeo; `[data-hm-choreo]`, `[data-hm-step]` e `[data-hm-replay]` na coreografia.
- **Opcionais:** `.hm-badge`, `.hm-cta` e `[data-hm-status]`.
- **HTML:**

```html
<div data-pattern="hero-motion">
  <div class="hm-frame">
    <canvas class="hm-canvas" data-hm-canvas width="640" height="320" aria-hidden="true"></canvas>
    <div class="hm-scrim" aria-hidden="true"></div>
    <div class="hm-top">
      <span class="hm-badge">Ambiente</span>
      <button type="button" class="hm-ctrl" data-hm-toggle aria-pressed="false">Pausar fundo</button>
    </div>
    <div class="hm-content"><h1>Título</h1><p>Resumo.</p></div>
  </div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Desenha o frame inicial no canvas 2D; se `prefers-reduced-motion` não estiver ativo, inicia `requestAnimationFrame`. Ao pausar, chama `cancelAnimationFrame`. Na variação coreografada, aplica `.is-entered` para animar os 3 degraus.
- **Estados:** Fundo reproduzindo (`aria-pressed="false"`, texto `Pausar fundo`) vs pausado (`aria-pressed="true"`, texto `Reproduzir fundo`); coreografia aguardando vs concluída (`.is-entered`).
- **Eventos:** `click` em `[data-hm-toggle]`, `[data-hm-replay]` e links `.hm-frame a`.
- **Interações:** Clicar em `Pausar fundo` congela o canvas no frame atual; clicar novamente retoma; clicar em `Reproduzir entrada` refaz o escalonamento de 3 passos.
- **Transições:** Canvas atualiza `phase += 0.014` por frame; coreografia anima `opacity` e `transform: translateY(14px → 0)` em `420ms` com atrasos `0 / 110 / 220ms`.
- **Regras:** Botão de pausa é obrigatório e nunca oculto; `cancelAnimationFrame` sempre é chamado ao pausar; scrim garante contraste constante sobre o canvas.
- **Exceções:** Se o contexto 2D do canvas não existir, o fundo sólido `--hm-bg` preserva a leitura sem erro; em reduced motion, canvas fica no 1º frame estático e coreografia fica visível sem delay.

---

## 4. Contrato Visual

- **Dimensões:** `.hm-frame` com `min-height: 280px`; botão `.hm-ctrl` com `min-height: 36px`; CTA `min-height: 40px`.
- **Proporções:** Canvas `640x320` escalado por `width: 100%; height: 100%`.
- **Espaçamentos:** Padding `28px 24px`, `gap: 18px` entre topo e conteúdo.
- **Posicionamento:** `position: relative; isolation: isolate` em `.hm-frame`; canvas `z-index: -2` e scrim `z-index: -1`.
- **Tipografia:** Display `clamp(1.4rem, 3vw, 2rem)`, `line-height: 1.15`; parágrafo `0.9rem`.
- **Cores:** Paleta escura de palco (`--hm-bg: #171412`, `--hm-ink: #fffdf9`, `--hm-accent: #e06a4f`) consistente nos temas claro e escuro.
- **Bordas:** Raio `16px` no frame, `999px` em badges, botão de pausa e CTA.
- **Sombras:** Sem sombra externa; contraste por scrim vertical.
- **Animações:** Canvas 2D `requestAnimationFrame` + `opacity`/`transform` em `420ms cubic-bezier(0.22, 1, 0.36, 1)`.

---

## 5. Responsividade

- **Desktop:** Topo em linha e título amplo sobre o canvas.
- **Tablet:** Escala fluida sem quebras.
- **Mobile:** `.hm-top` usa `flex-wrap: wrap` mantendo o botão de pausa acessível em `390px`.
- **Alterações de estrutura:** Tipografia reduz via `clamp()` sem overflow horizontal.
- **Comportamentos em telas menores:** Botão de pausa mantém `min-height: 36px` e alto contraste.

---

## 6. Acessibilidade

- **Semântica:** `<canvas aria-hidden="true">`, `<button type="button">` para pausa e replay, `<a href>` para CTA.
- **ARIA:** `aria-pressed` no botão de pausa, `aria-hidden="true"` no canvas e scrim, região viva `[data-hm-status]`.
- **Teclado:** `Tab` alcança o botão de pausa, CTA e replay; `Enter`/`Space` aciona.
- **Foco:** `:focus-visible` de `2px solid var(--hm-accent)`.
- **Leitores de tela:** `[data-hm-status]` anuncia pausa/reprodução do fundo e replay da entrada.
- **Reduced motion:** Em JS, `paused = reduce.matches` impede o loop de iniciar e `runChoreo` aplica `.is-entered` direto; em CSS, `@media (prefers-reduced-motion: reduce)` fixa `opacity: 1; transform: none; transition: none`.

---

## 7. Extração

- **Arquivos:** `website/styles/w1-hero.css` (bloco `[data-pattern="hero-motion"]`) e `website/scripts/w1-hero.js` (IIFE correspondente). Não copiar `00-base.css` nem `00-shell.js`.
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Token | Valor padrão (claro / escuro) | Efeito |
| --- | --- | --- |
| `--hm-bg` | `#171412` | Fundo base de fallback do palco |
| `--hm-ink` | `#fffdf9` | Texto principal sobre o scrim |
| `--hm-accent` | `#e06a4f` | CTA e anel de foco |

- **Instalação:** Incluir o CSS escopado via `<link rel="stylesheet">`, colar o HTML com `[data-pattern="hero-motion"]` e carregar o script com `<script defer>`.
- **Adaptação visual:** Sobrescrever os tokens locais dentro de `[data-pattern="hero-motion"]` (e `html.is-dark [data-pattern="hero-motion"]`) sem alterar a lógica JS.
- **O que não remover:** `[data-pattern="hero-motion"]`, `[data-hm-canvas]`, `[data-hm-toggle]`, `aria-pressed`, `[data-hm-choreo]` e `[data-hm-step]`.
- **O que substituir:** Cores dos orbes do canvas, título, texto e CTA.

---

## 8. Cuidados

- **Erros comuns:** Autoplay de fundo animado sem botão de pausa; ignorar `prefers-reduced-motion` no JavaScript.
- **Implementações incorretas:** Carregar `.mp4` externo sem fallback offline; animar `top`/`margin` na entrada coreografada.
- **Comportamentos a preservar:** Cancelamento real de `requestAnimationFrame`, scrim de contraste e estado inicial pausado em reduced motion.
- **Limitações:** O canvas continua desenhando apenas quando o painel está ativo e não pausado.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="hero-motion"]`; obrigatórios `data-hm-canvas`, `data-hm-toggle` (`aria-pressed`), `data-hm-choreo`, `data-hm-step` e `data-hm-replay`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Estados: fundo ativo (`aria-pressed="false"`) vs pausado (`aria-pressed="true"`); coreografia inicial vs `.is-entered`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-hm-toggle]` alterna `paused` e inicia/cancela `requestAnimationFrame`; `click` em `[data-hm-replay]` remove e reaplica `.is-entered`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Canvas anima gradiente radial em 60fps; coreografia anima apenas `opacity` e `transform` (`420ms`, delays `0/110/220ms`) sem CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS fixa `opacity: 1; transform: none; transition: none` e JS inicia `paused = true` (frame estático) sob `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Palco escuro próprio (`--hm-bg`, `--hm-ink`, `--hm-accent`) com scrim garante contraste idêntico em tema claro e `html.is-dark`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Canvas e scrim `aria-hidden="true"`, botão de pausa nativo com `aria-pressed`, foco visível e região viva `[data-hm-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.hm-top` faz `flex-wrap: wrap` e `clamp()` ajusta o título sem overflow em `390px`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Ausência de contexto 2D cai no fundo sólido; cliques rápidos em pausa/replay cancelam o frame anterior sem vazamento.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="hero-motion"]` de `website/styles/w1-hero.css` e a IIFE `08. Hero Motion` de `website/scripts/w1-hero.js`.
