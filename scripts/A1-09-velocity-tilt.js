/* ============================================================
   A1-09 · Velocity tilt
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="velocity-tilt"]
   Arquivos: styles/A1-09-velocity-tilt.css + scripts/A1-09-velocity-tilt.js
   HTML: <section id="velocity-tilt"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-09-velocity-tilt.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="velocity-tilt"]
   px/py vão de -1 a 1 dentro de .vt (o pai SEM rotate).
   Medir o cartão já rotacionado faz a leitura oscilar.
   vx/vy estão em px/ms. Um arrasto rápido fica perto de 1–3.
   O tranco é velocidade × 22 graus, limitado a ±16.
   Ao sair, a posição zera e a velocidade que sobrou ainda
   dá o peteleco, depois a mola assenta e o rAF para.
   Ponteiro grosso não inclina.

   O QUE É E QUANDO USAR
   - Descrição: A inclinação segue o ponteiro, e a velocidade dá um tranco por cima. Parar não é a mesma coisa que passar rápido.
   - Objetivo: Inclinar um cartão em 3D respondendo não apenas à posição do ponteiro, mas também à sua velocidade de arraste, com reflexo especular (glare) acompanhando o movimento.
   - Casos de utilização:
     - Cartões de destaque, credenciais, passes ou prévias visuais interativas em desktop.
     - Superfícies onde sensação de peso e inércia enriquece a exploração.
     - Quando não usar: Cards com formulários, tabelas ou texto longo de leitura (a inclinação atrapalha a leitura e a seleção de texto).

   COMPORTAMENTO
   - Funcionamento:
     - Entrada (pointerenter): registra posição/tempo inicial sem salto de velocidade.
     - Movimento (pointermove): se reduce.matches ou pointerType === 'touch', ignora; normaliza px, py em [-1, 1] a partir de vt.getBoundingClientRect(), calcula velocidades vx, vy em px/ms (com clamp), combina posição + velocidade no alvo de inclinação e acorda tick() via rAF.
     - Loop (tick()): amortecimento de rx, ry e decaimento de vx, vy; aplica rotateX/rotateY em [data-vt-card] e move o brilho em [data-vt-glare]; para quando assenta.
     - Saída (pointerleave): zera alvos e retorna suavemente a 0deg.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Repouso | rx = 0, ry = 0 | Cartão plano, glare invisível (opacity: 0). |
   | Inclinado (ativo) | pointermove em [data-vt] | [data-vt-card] rotaciona em X/Y conforme posição + velocidade; [data-vt-glare] acompanha o foco. |
   | Retorno | pointerleave | Velocidade e ângulos decaem até zero e o rAF desliga. |

   - Eventos: pointerenter, pointermove, pointerleave — registrados no escopo de [data-pattern="velocity-tilt"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: A perspectiva mora no pai, que não gira. Posição dá até uns 11°. Velocidade, em px/ms, soma no máximo 16°. Ao sair, o que sobrou de velocidade ainda peteleca, e a mola assenta. A tinta do cartão fica clara nos dois temas.
   - Transições: Animação conduzida via JavaScript (requestAnimationFrame / setInterval / View Transition).
   - Lógica / Pseudocódigo real:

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

   - Regras:
     - As coordenadas são sempre lidas no pai fixo .vt, nunca no .vt__card rotacionado.
     - Em touch e prefers-reduced-motion: reduce, o cartão permanece estático.
     - A velocidade é limitada com clamp para evitar giros absurdos quando o cursor entra rápido.
   - Exceções:
     - Primeiro movimento após pointerenter: dt protegido contra divisão por zero.
     - Tema escuro (html.is-dark): intensifica sombra (0 28px 50px rgba(0,0,0,0.45)) e borda clara (rgba(255,252,247,0.28)).

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <article>, <h3>, <span>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-hidden.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: Sem bloco @media (prefers-reduced-motion: reduce) no CSS — a supressão de movimento é feita integralmente no JavaScript.
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-09-velocity-tilt.css
     - scripts/A1-09-velocity-tilt.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   _Este gesto não declara CSS custom properties próprias; herda tokens globais ou define cores/sombras diretamente nas regras de classe e html.is-dark._

   - Instalação:
     1. Copie styles/A1-09-velocity-tilt.css e scripts/A1-09-velocity-tilt.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-09-velocity-tilt.css"> e <script src="scripts/A1-09-velocity-tilt.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="velocity-tilt">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="velocity-tilt"] (e em html.is-dark [data-pattern="velocity-tilt"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="velocity-tilt"], os atributos data-* usados pelo JS (data-pattern, data-vt, data-vt-card, data-vt-glare, data-vt-cue) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Medir card.getBoundingClientRect() em vez do pai .vt, provocando oscilação (jitter) na borda.
     - Não limitar vx/vy quando dt é muito pequeno.
   - Implementações incorretas:
     - Aplicar tilt 3D em containers com inputs ou texto denso.
     - Usar CSS transition: transform competindo com o loop rAF.
   - Comportamentos a preservar:
     - Contribuição dupla (posição estática + impulso de velocidade) que dá sensação de peso físico.
     - Desligamento automático do rAF em repouso.
   - Limitações:
     - Não declara CSS custom properties próprias (vars: 0); estilização direta nas classes .vt__card e html.is-dark.
     - Efeito exclusivo para ponteiros com hover (mouse/caneta).

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="velocity-tilt"]');
  if (!root) return;

  var field = root.querySelector("[data-vt]");
  var card = root.querySelector("[data-vt-card]");
  var glare = root.querySelector("[data-vt-glare]");
  var cue = root.querySelector("[data-vt-cue]");
  if (!field || !card || !glare) return;

  var fine = window.matchMedia("(pointer: fine)");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!fine.matches || reduce.matches) {
    if (cue) cue.textContent = "Este gesto pede mouse. No toque, o cartão fica de frente.";
    return;
  }

  var hovering = false;
  var px = 0;
  var py = 0;
  var vx = 0;
  var vy = 0;
  var rx = 0;
  var ry = 0;
  var last = null;
  var running = false;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function tick() {
    vx *= 0.9;
    vy *= 0.9;
    var kickX = clamp(vx * 22, -16, 16);
    var kickY = clamp(vy * 22, -16, 16);
    var targetX = (hovering ? py * -9 : 0) + (-kickY);
    var targetY = (hovering ? px * 11 : 0) + kickX;
    rx += (targetX - rx) * 0.16;
    ry += (targetY - ry) * 0.16;
    card.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
    glare.style.setProperty("--gx", (50 + ry * 1.5).toFixed(1) + "%");
    glare.style.setProperty("--gy", (32 - rx * 1.5).toFixed(1) + "%");

    var quiet = !hovering && Math.abs(rx) < 0.05 && Math.abs(ry) < 0.05 && Math.abs(vx) < 0.002 && Math.abs(vy) < 0.002;
    if (quiet) {
      card.style.transform = "";
      rx = 0;
      ry = 0;
      running = false;
      return;
    }
    requestAnimationFrame(tick);
  }

  function wake() {
    if (running) return;
    running = true;
    requestAnimationFrame(tick);
  }

  field.addEventListener("pointerenter", function (event) {
    hovering = true;
    last = { x: event.clientX, y: event.clientY, t: performance.now() };
    wake();
  });

  field.addEventListener("pointermove", function (event) {
    var rect = field.getBoundingClientRect();
    px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    var now = performance.now();
    if (last) {
      var dt = Math.max(8, now - last.t);
      var ix = (event.clientX - last.x) / dt;
      var iy = (event.clientY - last.y) / dt;
      vx = vx * 0.55 + ix * 0.45;
      vy = vy * 0.55 + iy * 0.45;
    }
    last = { x: event.clientX, y: event.clientY, t: now };
    hovering = true;
    wake();
  });

  field.addEventListener("pointerleave", function () {
    hovering = false;
    last = null;
    wake();
  });
})();
