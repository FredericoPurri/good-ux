# 09 · Velocity tilt

> Contrato canônico de reprodução do Ateliê (`docs/application/interacoes/velocity-tilt.md`).
> Fonte de verdade: `styles/09-velocity-tilt.css`, `scripts/09-velocity-tilt.js` e `<section id="velocity-tilt">` em `application/index.html`.

---

## 1. Identificação

- **Nome:** Velocity tilt (`#09`)
- **ID / Escopo:** `velocity-tilt` (`[data-pattern="velocity-tilt"]`)
- **Categoria:** `interacoes` (Interações)
- **Segmento:** `application`
- **Descrição:** A inclinação segue o ponteiro, e a velocidade dá um tranco por cima. Parar não é a mesma coisa que passar rápido.
- **Objetivo:** Inclinar um cartão em 3D respondendo não apenas à posição do ponteiro, mas também à sua velocidade de arraste, com reflexo especular (glare) acompanhando o movimento.
- **Casos de utilização:**
  - Cartões de destaque, credenciais, passes ou prévias visuais interativas em desktop.
  - Superfícies onde sensação de peso e inércia enriquece a exploração.
  - **Quando não usar:** Cards com formulários, tabelas ou texto longo de leitura (a inclinação atrapalha a leitura e a seleção de texto).
- **Relacionados:**
- `#magnetic-button` — **Magnetic button** (`docs/application/controles/magnetic-button.md`)
- `#carousel-depth` — **Carousel depth** (`docs/application/dados/carousel-depth.md`)

---

## 2. Estrutura

- **Anatomia:**
  - `div.vt[data-vt]`: contêiner externo fixo com `perspective` (nunca rotacionado) usado como referência de coordenadas.
  - `div.vt__card[data-vt-card]`: cartão 3D que recebe `transform: rotateX(...) rotateY(...)`.
  - `div.vt__glare[data-vt-glare][aria-hidden="true"]`: camada de brilho radial posicionada segundo o ponteiro.
  - `p.cue[data-vt-cue]`: legenda descritiva.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="velocity-tilt"]`, garantindo isolamento total de seletores CSS e buscas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` (`data-vt`, `data-vt-card`, `data-vt-glare`, `data-vt-cue`, `data-pattern`) conectam o script aos nós sem acoplar a lógica a classes puramente visuais; atributos ARIA (`aria-hidden`) e papéis (Sem `role` customizado (usa semântica nativa das tags)) mantêm acessibilidade sincronizada.
- **Obrigatórios:** Container `[data-pattern="velocity-tilt"]` e os seletores `data-*` consultados em `scripts/09-velocity-tilt.js` (`data-pattern`, `data-vt`, `data-vt-card`, `data-vt-glare`, `data-vt-cue`).
- **Opcionais:** Legendas auxiliares `.cue` (o script verifica existência antes de escrever `textContent`) e botões de replay/demonstração do palco.

```html
<!-- Estrutura mínima real dentro de [data-pattern="velocity-tilt"] -->
<div data-pattern="velocity-tilt">
<p class="stage__tag">Ao vivo</p>
              <div class="vt" data-vt>
                <article class="vt__card" data-vt-card>
                  <div class="vt__glare" data-vt-glare aria-hidden="true"></div>
                  <p class="vt__kicker">Passe</p>
                  <h3>Atelier 10</h3>
                  <p>Um cartão com espessura.</p>
                  <span class="vt__chip">Gestos</span>
                </article>
              </div>
              <p class="cue" data-vt-cue>Devagar encosta. Rápido dá um tranco.</p>
</div>
```

---

## 3. Comportamento

- **Funcionamento:**
  - Entrada (`pointerenter`): registra posição/tempo inicial sem salto de velocidade.
  - Movimento (`pointermove`): se `reduce.matches` ou `pointerType === 'touch'`, ignora; normaliza `px, py` em `[-1, 1]` a partir de `vt.getBoundingClientRect()`, calcula velocidades `vx, vy` em `px/ms` (com `clamp`), combina posição + velocidade no alvo de inclinação e acorda `tick()` via `rAF`.
  - Loop (`tick()`): amortecimento de `rx, ry` e decaimento de `vx, vy`; aplica `rotateX`/`rotateY` em `[data-vt-card]` e move o brilho em `[data-vt-glare]`; para quando assenta.
  - Saída (`pointerleave`): zera alvos e retorna suavemente a `0deg`.
- **Estados:**

| Estado | Marcador no DOM | Efeito visual / comportamental |
| --- | --- | --- |
| Repouso | `rx = 0, ry = 0` | Cartão plano, glare invisível (`opacity: 0`). |
| Inclinado (ativo) | `pointermove` em `[data-vt]` | `[data-vt-card]` rotaciona em X/Y conforme posição + velocidade; `[data-vt-glare]` acompanha o foco. |
| Retorno | `pointerleave` | Velocidade e ângulos decaem até zero e o `rAF` desliga. |

- **Eventos:** `pointerenter`, `pointermove`, `pointerleave` — registrados no escopo de `[data-pattern="velocity-tilt"]` (com listeners de `document`/`window` apenas quando necessário para clique fora, `resize` ou `Escape`).
- **Interações:** A perspectiva mora no pai, que não gira. Posição dá até uns 11°. Velocidade, em px/ms, soma no máximo 16°. Ao sair, o que sobrou de velocidade ainda peteleca, e a mola assenta. A tinta do cartão fica clara nos dois temas.
- **Transições:** Animação conduzida via JavaScript (`requestAnimationFrame` / `setInterval` / View Transition).
- **Lógica / Pseudocódigo real:**

```text
onPointerMove(e):
  if reduce.matches || e.pointerType === "touch": return
  rect = vt.getBoundingClientRect() // pai SEM rotate!
  px = ((e.clientX - rect.left) / rect.width) * 2 - 1
  py = ((e.clientY - rect.top) / rect.height) * 2 - 1
  dt = max(e.timeStamp - lastT, 1)
  vx = clamp((e.clientX - lastX) / dt, -VMAX, VMAX)
  vy = clamp((e.clientY - lastY) / dt, -VMAX, VMAX)
  wake()

tick():
  // interpola rx, ry combinando posição (px, py) e impulso (vx, vy)
  // atualiza transform do card e gradiente/posição do glare
```

- **Regras:**
  - As coordenadas são sempre lidas no pai fixo `.vt`, nunca no `.vt__card` rotacionado.
  - Em touch e `prefers-reduced-motion: reduce`, o cartão permanece estático.
  - A velocidade é limitada com `clamp` para evitar giros absurdos quando o cursor entra rápido.
- **Exceções:**
  - Primeiro movimento após `pointerenter`: `dt` protegido contra divisão por zero.
  - Tema escuro (`html.is-dark`): intensifica sombra (`0 28px 50px rgba(0,0,0,0.45)`) e borda clara (`rgba(255,252,247,0.28)`).

---

## 4. Contrato Visual

- **Dimensões:** `width: min(340px, 100%)`, `height: 220px`, `height: 100%`, `height: 0.95`, `max-width: 16rem`
- **Proporções:** Mantém área clicável confortável (`>= 40px` nos controles principais) e alinhamento interno sem salto de layout durante transições.
- **Espaçamentos:** `margin: 0`, `padding: 22px 22px 18px`, `inset: 0`, `inset: -30%`, `margin: 14px 0 0`, `margin: 10px 0 0`, `padding: 4px 10px`
- **Posicionamento:** `position: relative`, `position: absolute`
- **Tipografia:** `font-size: 0.72rem`, `letter-spacing: 0.16em`, `font-family: var(--serif, Georgia, serif)`, `font-weight: 520`, `font-size: 2.4rem`, `letter-spacing: -0.04em`, `line-height: 0.95`, `font-size: 0.92rem`
- **Cores (claro e `html.is-dark`):**
  - Tokens locais definidos no CSS: nenhum token customizado próprio (usa regras diretas).
  - Tema escuro: `html.is-dark [data-pattern="velocity-tilt"] .vt__card { box-shadow: 0 28px 50px rgba(0, 0, 0, 0.45); }`; `html.is-dark [data-pattern="velocity-tilt"] .vt__card::after { border-color: rgba(255, 252, 247, 0.28); }`
- **Bordas:** `border-radius: 26px`, `border-radius: inherit`, `border: 1px solid rgba(255, 252, 247, 0.16)`, `border: 1px solid rgba(255, 252, 247, 0.28)`, `border-radius: 999px`
- **Sombras:** `box-shadow: 0 28px 50px rgba(28, 23, 20, 0.16)`, `box-shadow: 0 28px 50px rgba(0, 0, 0, 0.45)`
- **Animações:** Animação conduzida via JavaScript (`requestAnimationFrame` / `setInterval` / View Transition).

---

## 5. Responsividade

- **Desktop (`> 980px`):** Layout e interações completas (incluindo hover/ponteiro fino quando aplicável) dentro do palco de demonstração ou container da aplicação.
- **Tablet (`721px–980px`):** Mantém estrutura e espaçamentos sem comprimir áreas clicáveis.
- **Mobile (`<= 720px` e `pointer: coarse`):** Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`).
- **Alterações de estrutura:** Containers respeitam `max-width: 100%` para impedir `overflow-x` em telas estreitas.
- **Comportamentos em telas menores:** Gestos dependentes de ponteiro fino (hover/magnetismo/tilt) degradam limpo em touch; controles de lista/menu preservam alternativas clicáveis e por teclado.

---

## 6. Acessibilidade

- **Semântica:** Tags utilizadas no palco real: `<div>`, `<p>`, `<article>`, `<h3>`, `<span>`.
- **ARIA:** Papéis: Sem `role` customizado (usa semântica nativa das tags). Atributos: `aria-hidden`.
- **Teclado:** Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante).
- **Foco:** Preserva `:focus-visible` nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
- **Leitores de tela:** Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar `.cue` (`aria-live="polite"` quando presente).
- **Reduced motion:**
  - **CSS:** Sem bloco `@media (prefers-reduced-motion: reduce)` no CSS — a supressão de movimento é feita integralmente no JavaScript.
  - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

---

## 7. Extração

- **Arquivos:**
  - `styles/09-velocity-tilt.css`
  - `scripts/09-velocity-tilt.js`
  - _(Não copiar `styles/00-base.css` nem `scripts/00-shell.js`.)_
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, zero ES Modules (`type="module"`) — 100% compatível com `file://`.
- **Variáveis personalizáveis:**

_Este gesto não declara CSS custom properties próprias; herda tokens globais ou define cores/sombras diretamente nas regras de classe e `html.is-dark`._

- **Instalação:**
  1. Copie `styles/09-velocity-tilt.css` e `scripts/09-velocity-tilt.js` para o projeto destino.
  2. Inclua `<link rel="stylesheet" href="styles/09-velocity-tilt.css">` e `<script src="scripts/09-velocity-tilt.js" defer></script>`.
  3. Cole o HTML mínimo encapsulado em `<div data-pattern="velocity-tilt">...</div>`.
- **Adaptação visual:** Sobrescreva as variáveis locais no seletor `[data-pattern="velocity-tilt"]` (e em `html.is-dark [data-pattern="velocity-tilt"]`) sem alterar a lógica do JS.
- **O que não remover:** O container `[data-pattern="velocity-tilt"]`, os atributos `data-*` usados pelo JS (`data-pattern`, `data-vt`, `data-vt-card`, `data-vt-glare`, `data-vt-cue`) e os atributos `aria-*` / `role` obrigatórios.
- **O que substituir:** Textos de demonstração, séries/itens fictícios, rótulos e legendas `.cue` de exemplo.

---

## 8. Cuidados

- **Erros comuns:**
  - Medir `card.getBoundingClientRect()` em vez do pai `.vt`, provocando oscilação (jitter) na borda.
  - Não limitar `vx`/`vy` quando `dt` é muito pequeno.
- **Implementações incorretas:**
  - Aplicar tilt 3D em containers com inputs ou texto denso.
  - Usar CSS `transition: transform` competindo com o loop `rAF`.
- **Comportamentos a preservar:**
  - Contribuição dupla (posição estática + impulso de velocidade) que dá sensação de peso físico.
  - Desligamento automático do `rAF` em repouso.
- **Limitações:**
  - Não declara CSS custom properties próprias (`vars: 0`); estilização direta nas classes `.vt__card` e `html.is-dark`.
  - Efeito exclusivo para ponteiros com hover (mouse/caneta).

---

## 9. REPRODUCTION CONTRACT

Respostas objetivas e verificáveis no código real (`styles/09-velocity-tilt.css` + `scripts/09-velocity-tilt.js`):

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   O seletor raiz é `[data-pattern="velocity-tilt"]`. Os atributos `data-*` consultados pelo script são: `data-pattern`, `data-vt`, `data-vt-card`, `data-vt-glare`, `data-vt-cue`. Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (`if (!root) return`) sem lançar exceção.

2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Classes de estado no JS: Sem classes `.is-*` (estado controlado via estilos inline / atributos). Atributos ARIA dinâmicos: sem ARIA mutado por JS. Transições completas conforme a tabela da Seção 3: **Repouso** (`rx = 0, ry = 0`); **Inclinado (ativo)** (`pointermove` em `[data-vt]`); **Retorno** (`pointerleave`).

3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Eventos registrados: `pointerenter`, `pointermove`, `pointerleave`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Fluxo principal: Entrada (`pointerenter`): registra posição/tempo inicial sem salto de velocidade. Movimento (`pointermove`): se `reduce.matches` ou `pointerType === 'touch'`, ignora; normaliza `px, py` em `[-1, 1]` a partir de `vt.getBoundingClientRect()`, calcula velocidades `vx, vy` em `px/ms` (com `clamp`), combina posição + velocidade no alvo de inclinação e acorda `tick()` via `rAF`.

4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animações/transições reais: Animação conduzida via JavaScript (`requestAnimationFrame` / `setInterval` / View Transition).. Regra de estabilidade: preservar o contrato físico sem salto de layout (CLS = 0) e sem misturar propriedades concorrentes — Contribuição dupla (posição estática + impulso de velocidade) que dá sensação de peso físico..

5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   - **CSS:** Sem bloco `@media (prefers-reduced-motion: reduce)` no CSS — a supressão de movimento é feita integralmente no JavaScript.
   - **JS:** Lê `window.matchMedia('(prefers-reduced-motion: reduce)')` e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens locais: sem tokens locais próprios. Adaptação ao escuro: `html.is-dark [data-pattern="velocity-tilt"] .vt__card { box-shadow: 0 28px 50px rgba(0, 0, 0, 0.45); }`; `html.is-dark [data-pattern="velocity-tilt"] .vt__card::after { border-color: rgba(255, 252, 247, 0.28); }`

7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Semântica: `<div>`, `<p>`, `<article>`, `<h3>`, `<span>`; papéis: Sem `role` customizado (usa semântica nativa das tags); ARIA: `aria-hidden`. Ativação nativa de `<button>` via `Tab`, `Enter` e `Space` (sem listener `keydown` redundante). Anúncios feitos via ARIA + região `.cue` quando presente.

8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Sem media query de largura dedicada no CSS do componente — adapta-se por largura fluida (`max-width: 100%` / layout flex-grid) e pela casca responsiva do Ateliê (`<= 720px`). Interações dependentes de ponteiro fino degradam de forma segura em touch (`pointerType === 'touch'` ou alternativa clicável/teclado), mantendo `max-width: 100%` e áreas tocáveis confortáveis.

9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Primeiro movimento após `pointerenter`: `dt` protegido contra divisão por zero. Tema escuro (`html.is-dark`): intensifica sombra (`0 28px 50px rgba(0,0,0,0.45)`) e borda clara (`rgba(255,252,247,0.28)`). As coordenadas são sempre lidas no pai fixo `.vt`, nunca no `.vt__card` rotacionado.

10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair exclusivamente `styles/09-velocity-tilt.css`, `scripts/09-velocity-tilt.js` e o miolo HTML dentro de `<div data-pattern="velocity-tilt">` (Seção 2). Deixar de fora `styles/00-base.css`, `scripts/00-shell.js`, `<aside class="notes">` e botões de demonstração/replay que não façam parte do produto final.

### Checklist de verificação rápida
- [ ] Container `[data-pattern="velocity-tilt"]` e todos os `data-*` obrigatórios presentes no HTML.
- [ ] Zero erro de console ao abrir via `file://`.
- [ ] Todos os estados (Repouso, Inclinado (ativo), Retorno) verificados por ponteiro e teclado.
- [ ] Tema claro e `html.is-dark` conferidos com contraste legível.
- [ ] `prefers-reduced-motion: reduce` conferido sem animação indesejada e sem travar o estado.
