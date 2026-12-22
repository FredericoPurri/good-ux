/* ============================================================
   A1-10 · Liquid heart
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="liquid-heart"]
   Arquivos: styles/A1-10-liquid-heart.css + scripts/A1-10-liquid-heart.js
   HTML: <section id="liquid-heart"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-10-liquid-heart.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="liquid-heart"]
   EMPTY_Y = 50 deixa a crista abaixo do coração.
   FULL_Y = -8 põe a crista acima dos lóbulos: o miolo fecha.
   O translate é no <g data-lh-fill>. A crista é refeita
   a cada frame com um seno, só enquanto está na tela e
   (está guardado ou ainda está subindo/descendo).
   .is-pop dura ~700ms e solta as gotas. Reduced motion
   pula a viagem e não balança a onda.
   O id #liquid-heart-clip é único. Duplicou o coração?
   Duplique o id também.

   O QUE É E QUANDO USAR
   - Descrição: O coração esmaga, o líquido sobe dentro do contorno e três gotas saltam. Clicar de novo esvazia.
   - Objetivo: Transformar um botão de curtir/favoritar em um gesto físico memorável onde o coração se enche de líquido com onda viva, gotas e contador animado.
   - Casos de utilização:
     - Ações de curtir, favoritar ou salvar com feedback emocional positivo.
     - Contadores de reação onde o clique merece micro-recompensa visual.
     - Quando não usar: Ações administrativas ou utilitárias sérias (use toggle-squash A1-01).

   COMPORTAMENTO
   - Funcionamento:
     - Observação (IntersectionObserver): pausa o loop de onda quando o coração sai da tela para economizar bateria.
     - Clique (click): alterna aria-pressed e .is-liked, atualiza contador (+1/-1) disparando .is-tick, e se !reduce.matches aplica .is-squashing (lh-squash) e (ao curtir) .is-pop (gotas) + acorda tick().
     - Loop da onda (tick()): interpola o nível vertical entre EMPTY_Y = 50 e FULL_Y = -8 e redesenha wavePath(time) no <path data-lh-wave>; hiberna quando vazio e assentado ou fora da viewport.
     - Encerramento (animationend): remove .is-squashing, .is-tick e .is-pop.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Não curtido | aria-pressed="false" (sem .is-liked) | Líquido recolhido abaixo do clip (EMPTY_Y = 50), contorno visível. |
   | Curtido | .is-liked + aria-pressed="true" | Líquido sobe até FULL_Y = -8 com onda ativa e contador incrementado. |
   | Explosão / Squash / Tick | .is-squashing, .is-pop, .is-tick | Disparam lh-squash, gotas lh-drop-a/b/c e salto do número lh-tick. |

   - Eventos: click, animationend — registrados no escopo de [data-pattern="liquid-heart"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: O clip é o próprio coração. O grupo do líquido sobe de translateY 50 até -8. A crista é um seno refeito no rAF, e o rAF para fora da tela. As gotas são a classe .is-pop, só ao guardar.
   - Transições: animation: lh-squash 520ms linear;; animation: lh-drop-a 680ms ease-out;; animation: lh-drop-b 700ms ease-out;; animation: lh-drop-c 660ms ease-out;; animation: lh-tick 320ms ease;; animation: none;; Keyframes: @keyframes lh-squash, @keyframes lh-drop-a, @keyframes lh-drop-b, @keyframes lh-drop-c, @keyframes lh-tick
   - Lógica / Pseudocódigo real:

       EMPTY_Y = 50; FULL_Y = -8
       onClick():
       liked = !liked
       btn.classList.toggle("is-liked", liked)
       btn.setAttribute("aria-pressed", String(liked))
       updateCount(liked ? +1 : -1)
       if !reduce.matches:
       triggerClass(".is-squashing"); triggerClass(".is-tick")
       if liked: triggerClass(".is-pop")
       wake()
       else:
       paintImmediate(liked ? FULL_Y : EMPTY_Y)

   - Regras:
     - Estado semântico sempre sincronizado em aria-pressed e aria-label.
     - Loop de onda só roda quando visível na tela (via IntersectionObserver) e necessário.
     - Com prefers-reduced-motion: reduce, o coração preenche/esvazia instantaneamente sem onda, squash ou gotas.
   - Exceções:
     - Cliques rápidos consecutivos: popToken evita que um timeout antigo remova .is-pop de um clique mais novo.
     - Fora da viewport: shouldRun() retorna falso e para o rAF.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>, <i>, <svg>, <defs>, <clippath>, <path>, <g>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-pressed, aria-label, aria-hidden.
   - Teclado: Teclas tratadas explicitamente no JS: Space (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-pressed, aria-label) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="liquid-heart"] .lh.is-squashing, [data-pattern="liquid-heart"] .lh.is-pop .lh__drops i, [data-pattern="liquid-heart"] .lh__count span.is-tick { animation: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-10-liquid-heart.css
     - scripts/A1-10-liquid-heart.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --lh-ink | var(--ink, #1c1714) | / [data-pattern="liquid-heart"] |
   | --lh-fill | var(--terracotta, #c24b32) | / [data-pattern="liquid-heart"] |

   - Instalação:
     1. Copie styles/A1-10-liquid-heart.css e scripts/A1-10-liquid-heart.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-10-liquid-heart.css"> e <script src="scripts/A1-10-liquid-heart.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="liquid-heart">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="liquid-heart"] (e em html.is-dark [data-pattern="liquid-heart"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="liquid-heart"], os atributos data-* usados pelo JS (data-pattern, data-lh-fill, data-lh, data-lh-wave, data-lh-count) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Manter a senoide rodando em rAF mesmo quando o coração está fora da tela ou em reduced-motion.
     - Usar aria-checked em vez de aria-pressed em botão de curtir (sem role="switch").
   - Implementações incorretas:
     - Recriar o SVG inteiro com innerHTML a cada frame em vez de atualizar d no <path data-lh-wave> e transform no <g data-lh-fill>.
   - Comportamentos a preservar:
     - Pausa automática fora da viewport via IntersectionObserver.
     - Combinação de 5 keyframes (lh-squash, lh-drop-a/b/c, lh-tick) + onda contínua dentro de <clipPath>.
   - Limitações:
     - O <clipPath> usa id único no documento — se instanciar múltiplos corações na mesma página, cada <clipPath> precisa de id distinto.
     - Escopo inicializa o primeiro [data-pattern="liquid-heart"].

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var EMPTY_Y = 50;
  var FULL_Y = -8;

  var root = document.querySelector('[data-pattern="liquid-heart"]');
  if (!root) return;

  var button = root.querySelector("[data-lh]");
  var fill = root.querySelector("[data-lh-fill]");
  var wave = root.querySelector("[data-lh-wave]");
  var countNode = root.querySelector("[data-lh-count]");
  if (!button || !fill || !wave || !countNode) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var liked = false;
  var level = EMPTY_Y;
  var levelTo = EMPTY_Y;
  var phase = 0;
  var running = false;
  var onScreen = true;
  var count = parseInt(countNode.textContent, 10) || 0;
  var baseCount = count;
  var popToken = 0;

  function wavePath(time) {
    var crest = 14;
    var parts = ["M -8 " + crest];
    var x;
    for (x = -8; x <= 74; x += 4) {
      var y = crest + Math.sin(x * 0.22 + time) * 2.2;
      parts.push("L " + x.toFixed(1) + " " + y.toFixed(2));
    }
    parts.push("L 74 96 L -8 96 Z");
    return parts.join(" ");
  }

  function paint() {
    fill.setAttribute("transform", "translate(0 " + level.toFixed(2) + ")");
    wave.setAttribute("d", wavePath(phase));
  }

  function shouldRun() {
    if (reduce.matches) return false;
    var moving = Math.abs(levelTo - level) > 0.05;
    return onScreen && (liked || moving);
  }

  function tick() {
    level += (levelTo - level) * (reduce.matches ? 1 : 0.08);
    if (Math.abs(levelTo - level) < 0.05) level = levelTo;
    if (liked) phase += 0.09;
    paint();
    if (!shouldRun()) {
      running = false;
      return;
    }
    requestAnimationFrame(tick);
  }

  function wake() {
    if (reduce.matches) {
      level = levelTo;
      paint();
      return;
    }
    if (running) return;
    running = true;
    requestAnimationFrame(tick);
  }

  function syncLabel() {
    button.setAttribute("aria-pressed", liked ? "true" : "false");
    button.setAttribute(
      "aria-label",
      (liked ? "Remover dos guardados. " : "Guardar. ") + count + " pessoas guardaram"
    );
  }

  function tickCount() {
    countNode.textContent = String(count);
    if (reduce.matches) return;
    countNode.classList.remove("is-tick");
    void countNode.offsetWidth;
    countNode.classList.add("is-tick");
  }

  button.addEventListener("click", function () {
    liked = !liked;
    levelTo = liked ? FULL_Y : EMPTY_Y;
    count = baseCount + (liked ? 1 : 0);
    button.classList.toggle("is-liked", liked);
    if (!reduce.matches) {
      button.classList.remove("is-squashing");
      void button.offsetWidth;
      button.classList.add("is-squashing");
      popToken += 1;
      if (liked) {
        button.classList.add("is-pop");
        var token = popToken;
        window.setTimeout(function () {
          if (token === popToken) button.classList.remove("is-pop");
        }, 720);
      } else {
        button.classList.remove("is-pop");
      }
    }
    tickCount();
    syncLabel();
    wake();
  });

  button.addEventListener("animationend", function (event) {
    if (event.animationName === "lh-squash") button.classList.remove("is-squashing");
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      onScreen = entries.some(function (entry) { return entry.isIntersecting; });
      if (onScreen && liked) wake();
    });
    observer.observe(root);
  }

  paint();
  syncLabel();
})();
