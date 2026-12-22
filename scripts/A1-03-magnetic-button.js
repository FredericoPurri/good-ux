/* ============================================================
   A1-03 · Magnetic button
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="magnetic-button"]
   Arquivos: styles/A1-03-magnetic-button.css + scripts/A1-03-magnetic-button.js
   HTML: <section id="magnetic-button"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-03-magnetic-button.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="magnetic-button"]
   O centro de repouso é o centro de .mag-field, que não
   se transforma. Medir o botão já translate()'d cria um
   laço: o botão foge do ponteiro. Não faça isso.
   Ponteiro grosso (toque) não puxa. Teclado só clica.
   O rAF para quando o botão assentou no alvo.

   O QUE É E QUANDO USAR
   - Descrição: O botão anda uma fração do caminho até o ponteiro e volta com mola quando o ponteiro sai.
   - Objetivo: Criar atração tátil sutil entre o ponteiro e um CTA principal, devolvendo o botão ao centro com amortecimento quando o cursor sai.
   - Casos de utilização:
     - Botões de ação principal (CTAs) em áreas de destaque com respiro ao redor.
     - Controles interativos de desktop onde o hover merece presença física.
     - Quando não usar: Grupos densos de botões adjacentes (o deslocamento causaria colisão visual) ou interfaces exclusivamente touch.

   COMPORTAMENTO
   - Funcionamento:
     - Entrada/movimento (pointermove em [data-mag-field]): ignora se reduce.matches ou pointerType === 'touch'; mede field.getBoundingClientRect(), calcula deslocamento relativo ao centro e define targetX, targetY como fração (pull) limitada, acordando o loop wake().
     - Loop (tick()): interpola currentX += (targetX - currentX) * factor (lerp) em requestAnimationFrame e aplica translate3d; para automaticamente quando a distância restante fica abaixo do limiar.
     - Saída (pointerleave): zera targetX = 0, targetY = 0 e acorda o loop para retornar ao repouso com suavidade.
     - Clique (click): atualiza [data-mag-cue] confirmando a ativação.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Repouso | currentX = 0, currentY = 0 (sem classe extra) | Botão centralizado dentro de .mag-field. |
   | Atraído | pointermove ativo dentro de [data-mag-field] | [data-mag] desloca uma fração do vetor do ponteiro em translate3d via rAF. |
   | Retorno | pointerleave em [data-mag-field] | Alvo volta a (0, 0) e o loop amortecido traz o botão de volta, parando ao assentar. |

   - Eventos: click, pointermove, pointerleave — registrados no escopo de [data-pattern="magnetic-button"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: A conta usa o centro do campo, que não se move. Medir o botão já deslocado faz ele fugir. O rAF para quando assenta.
   - Transições: Animação conduzida via JavaScript (requestAnimationFrame / setInterval / View Transition).
   - Lógica / Pseudocódigo real:

       onPointerMove(e):
       if reduce.matches || e.pointerType === "touch": return
       rect = field.getBoundingClientRect() // pai FIXO, nunca o botão!
       dx = e.clientX - (rect.left + rect.width / 2)
       dy = e.clientY - (rect.top + rect.height / 2)
       targetX = dx * PULL; targetY = dy * PULL
       wake()

       tick():
       currentX += (targetX - currentX) * EASE
       currentY += (targetY - currentY) * EASE
       button.style.transform = translate3d(currentX, currentY, 0)
       if abs(targetX - currentX) > 0.05 || abs(targetY - currentY) > 0.05:
       raf = requestAnimationFrame(tick)

   - Regras:
     - O centro de repouso é sempre medido em .mag-field (elemento pai sem transform), nunca no próprio botão transformado.
     - O loop requestAnimationFrame desliga sozinho quando o botão assenta (zero CPU ociosa).
     - Em pointerType === 'touch' e prefers-reduced-motion: reduce, nenhum deslocamento magnético é aplicado.
   - Exceções:
     - Touch: clique funciona normalmente sem atração de ponteiro.
     - Janela redimensionada ou rolada: getBoundingClientRect() é lido dinamicamente no pointermove, evitando coordenadas obsoletas.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: Sem ARIA adicional além da semântica HTML nativa.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="magnetic-button"] .mag-field { border-style: solid; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-03-magnetic-button.css
     - scripts/A1-03-magnetic-button.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --mag-ink | var(--ink, #1c1714) | / [data-pattern="magnetic-button"] |
   | --mag-paper | var(--white, #fffcf7) | / [data-pattern="magnetic-button"] |

   - Instalação:
     1. Copie styles/A1-03-magnetic-button.css e scripts/A1-03-magnetic-button.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-03-magnetic-button.css"> e <script src="scripts/A1-03-magnetic-button.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="magnetic-button">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="magnetic-button"] (e em html.is-dark [data-pattern="magnetic-button"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="magnetic-button"], os atributos data-* usados pelo JS (data-pattern, data-mag-field, data-mag, data-mag-cue) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Chamar button.getBoundingClientRect() dentro do pointermove — como o botão já está transladado, cria um laço de retroalimentação que faz o botão fugir do cursor.
     - Deixar o requestAnimationFrame rodando para sempre mesmo com o ponteiro parado fora do campo.
   - Implementações incorretas:
     - Usar transition: transform no CSS junto com atualização a cada frame no JS (gera lag e briga de interpolação).
     - Exagerar no deslocamento a ponto de o botão sair da zona clicável do cursor.
   - Comportamentos a preservar:
     - Wrapper fixo .mag-field maior que o botão como área de captura estável.
     - Parada automática do loop rAF ao atingir o repouso.
   - Limitações:
     - Efeito visual é exclusivo de ponteiros finos (mouse/caneta); em touch comporta-se como botão padrão.
     - Não altera a área de hit-test fora de .mag-field.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="magnetic-button"]');
  if (!root) return;

  var field = root.querySelector("[data-mag-field]");
  var button = root.querySelector("[data-mag]");
  var label = root.querySelector(".mag__label");
  var cue = root.querySelector("[data-mag-cue]");
  if (!field || !button || !label) return;

  var fine = window.matchMedia("(pointer: fine)");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var currentX = 0;
  var currentY = 0;
  var targetX = 0;
  var targetY = 0;
  var running = false;

  if (!fine.matches || reduce.matches) {
    if (cue) cue.textContent = "Este gesto pede mouse. No toque, o botão fica quieto.";
    button.addEventListener("click", function () {
      if (cue) cue.textContent = "Clicou. Sem mouse fino, não há ímã.";
    });
    return;
  }

  function tick() {
    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    button.style.translate = currentX.toFixed(2) + "px " + currentY.toFixed(2) + "px";
    label.style.translate = (currentX * 0.12).toFixed(2) + "px " + (currentY * 0.12).toFixed(2) + "px";

    var settled = Math.abs(targetX - currentX) < 0.08 && Math.abs(targetY - currentY) < 0.08;
    if (settled && targetX === 0 && targetY === 0) {
      button.style.translate = "0px 0px";
      label.style.translate = "0px 0px";
      currentX = 0;
      currentY = 0;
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

  field.addEventListener("pointermove", function (event) {
    var rect = field.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var radius = Math.min(rect.width, rect.height) / 2;
    var dx = event.clientX - cx;
    var dy = event.clientY - cy;
    var dist = Math.hypot(dx, dy) || 1;

    if (dist > radius) {
      targetX = 0;
      targetY = 0;
    } else {
      var closeness = 1 - dist / radius;
      var cap = dist * 0.65;
      var pull = Math.min(cap, 48 * Math.pow(closeness, 0.55));
      targetX = (dx / dist) * pull;
      targetY = (dy / dist) * pull;
    }
    wake();
  });

  field.addEventListener("pointerleave", function () {
    targetX = 0;
    targetY = 0;
    wake();
  });

  button.addEventListener("click", function () {
    button.animate(
      [{ scale: "1 1" }, { scale: "0.96 0.96" }, { scale: "1 1" }],
      { duration: 280, easing: "ease-out" }
    );
    if (cue) cue.textContent = "Clicou, ainda dentro do tracejado.";
  });
})();
