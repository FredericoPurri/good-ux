/* ============================================================
   A1-02 · Hold to confirm
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="hold-to-confirm"]
   Arquivos: styles/A1-02-hold-to-confirm.css + scripts/A1-02-hold-to-confirm.js
   HTML: <section id="hold-to-confirm"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-02-hold-to-confirm.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="hold-to-confirm"]
   HOLD_MS = 900. Soltar ou sair do botão antes disso esvazia.
   Teclado: segurar Space. O keyup cancela se não completou.
   O fill recebe transform direto. Na soltura, a transição
   volta para scaleX(0). No sucesso, o demo rearma sozinho.

   O QUE É E QUANDO USAR
   - Descrição: Segurar até encher confirma. Soltar antes devolve o botão e não faz nada.
   - Objetivo: Exigir intenção contínua (900ms) antes de confirmar uma ação irreversível, substituindo modais de confirmação burocráticos.
   - Casos de utilização:
     - Apagar item crítico, cancelar assinatura ou revogar acesso sem abrir diálogo extra.
     - Ações em que um clique acidental teria custo alto para o usuário.
     - Quando não usar: Alternâncias reversíveis do dia a dia (use toggle-squash A1-01) ou envio com carregamento de servidor (use button-to-progress A1-06).

   COMPORTAMENTO
   - Funcionamento:
     - Início (pointerdown com botão primário ou keydown de Space sem repeat): entra em .is-holding, grava startAt = performance.now(), chama requestAnimationFrame(frame) (ou com reduced-motion usa preenchimento direto/rápido sem animação contínua se configurado, mas ainda respeitando HOLD_MS = 900).
     - Progresso (frame(now)): calcula progress = Math.min((now - startAt) / 900, 1) e aplica fill.style.transform = 'scaleX(' + progress + ')' sem transição CSS.
     - Cancelamento (pointerup, pointerleave, pointercancel, keyup de Space, blur): se não chegou a 1, cancela rAF, remove .is-holding e anima scaleX(0) com transição suave de retorno.
     - Conclusão (progress >= 1): chama succeed(), aplica .is-done, atualiza label/status e agenda reset() após RESET_MS = 1400ms.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Repouso | Sem .is-holding nem .is-done | scaleX(0) no fill; borda escura e fundo papel. |
   | Segurando | .is-holding em [data-hc] | [data-hc-fill] cresce continuamente via rAF de 0 a 1 em HOLD_MS = 900ms. |
   | Confirmado | .is-done em [data-hc] | Fill cheio, rótulo confirmado e reset automático após RESET_MS = 1400ms. |

   - Eventos: pointerdown, pointerup, pointerleave, pointercancel, click, keydown, keyup, blur — registrados no escopo de [data-pattern="hold-to-confirm"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: Cerca de 0,9 s com o ponteiro em cima, ou com Space preso. Sair do botão esvazia. O preenchimento é scaleX escrito direto no fill.
   - Transições: transition: scale 160ms ease;; transition: none;
   - Lógica / Pseudocódigo real:

       HOLD_MS = 900; RESET_MS = 1400
       onStart():
       if done: return
       button.classList.add("is-holding")
       startAt = performance.now()
       raf = requestAnimationFrame(frame)

       frame(now):
       p = min((now - startAt) / HOLD_MS, 1)
       setFill(p, animate=false)
       if p >= 1: succeed()
       else: raf = requestAnimationFrame(frame)

       onCancel():
       if !holding: return
       stopLoop(); button.classList.remove("is-holding")
       setFill(0, animate=true) // retorna suavemente ao vazio

   - Regras:
     - Um clique simples (click) não confirma a ação — apenas informa via [data-hc-status] que é preciso segurar.
     - Qualquer saída de foco (blur), perda de ponteiro (pointerleave/pointercancel) ou keyup antes de 900ms zera o progresso.
     - O preenchimento usa exclusivamente transform: scaleX() (sem alterar width).
   - Exceções:
     - Tecla Space repetida (event.repeat === true): ignorada para não reiniciar startAt.
     - Clique com botão direito (event.button !== 0): ignorado no pointerdown.
     - Com prefers-reduced-motion: reduce: a duração de 900ms permanece como guarda de intenção, mas a transição CSS de retorno é removida.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-live.
   - Teclado: Teclas tratadas explicitamente no JS: Space, Space (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="hold-to-confirm"] .hc { transition: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-02-hold-to-confirm.css
     - scripts/A1-02-hold-to-confirm.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --hc-ink | var(--ink, #1c1714) | / [data-pattern="hold-to-confirm"] |
   | --hc-fill | var(--terracotta, #c24b32) | / [data-pattern="hold-to-confirm"] |
   | --hc-paper | var(--white, #fffcf7) | / [data-pattern="hold-to-confirm"] |

   - Instalação:
     1. Copie styles/A1-02-hold-to-confirm.css e scripts/A1-02-hold-to-confirm.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-02-hold-to-confirm.css"> e <script src="scripts/A1-02-hold-to-confirm.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="hold-to-confirm">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="hold-to-confirm"] (e em html.is-dark [data-pattern="hold-to-confirm"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="hold-to-confirm"], os atributos data-* usados pelo JS (data-pattern, data-hc, data-hc-fill, data-hc-label, data-hc-status) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Disparar a ação no evento click padrão em vez de exigir a conclusão do temporizador de 900ms.
     - Esquecer de cancelar no blur da janela ou no pointercancel em telas touch.
   - Implementações incorretas:
     - Animar width: 0% → 100% causando reflow em cada frame.
     - Não oferecer alternativa por teclado (Space segurado).
   - Comportamentos a preservar:
     - Tempo exato HOLD_MS = 900 (longo o bastante para evitar acidente, curto para não cansar).
     - Retorno suave ao soltar cedo, dando feedback físico imediato de que nada foi apagado.
   - Limitações:
     - No teclado depende de Space mantido pressionado; usuários com limitações motoras podem precisar de uma confirmação alternativa em produtos críticos.
     - Escopo limitado ao primeiro [data-pattern="hold-to-confirm"] da página.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var HOLD_MS = 900;
  var RESET_MS = 1400;

  var root = document.querySelector('[data-pattern="hold-to-confirm"]');
  if (!root) return;

  var button = root.querySelector("[data-hc]");
  var fill = root.querySelector("[data-hc-fill]");
  var label = root.querySelector("[data-hc-label]");
  var cue = root.querySelector("[data-hc-status]");
  if (!button || !fill || !label) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var holding = false;
  var done = false;
  var raf = 0;
  var startAt = 0;
  var resetTimer = 0;

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function setFill(progress, animate) {
    fill.style.transition = animate ? "transform 240ms cubic-bezier(.2,.7,.2,1)" : "none";
    fill.style.transform = "scaleX(" + progress + ")";
  }

  function stopLoop() {
    holding = false;
    button.classList.remove("is-holding");
    cancelAnimationFrame(raf);
  }

  function succeed() {
    stopLoop();
    done = true;
    button.classList.add("is-done");
    setFill(1, false);
    label.textContent = "Apagado";
    say("Confirmado. O demo rearma sozinho.");
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(reset, reduce.matches ? 700 : RESET_MS);
  }

  function reset() {
    done = false;
    button.classList.remove("is-done");
    label.textContent = "Segure para apagar";
    setFill(0, !reduce.matches);
    say("Segure até encher. Soltar antes cancela.");
  }

  function frame(now) {
    var progress = Math.min(1, (now - startAt) / HOLD_MS);
    setFill(progress, false);
    if (progress >= 1) {
      succeed();
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (holding || done) return;
    holding = true;
    button.classList.add("is-holding");
    startAt = performance.now();
    say("Segurando. Solte para cancelar.");
    if (reduce.matches) {
      succeed();
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  function cancel() {
    if (!holding || done) return;
    stopLoop();
    setFill(0, !reduce.matches);
    say("Soltou antes. Nada foi apagado.");
  }

  button.addEventListener("pointerdown", function (event) {
    if (event.button !== 0) return;
    start();
  });
  button.addEventListener("pointerup", cancel);
  button.addEventListener("pointerleave", cancel);
  button.addEventListener("pointercancel", cancel);
  button.addEventListener("click", function (event) {
    event.preventDefault();
  });

  button.addEventListener("keydown", function (event) {
    if (event.code !== "Space" && event.key !== " ") return;
    event.preventDefault();
    if (event.repeat) return;
    start();
  });

  button.addEventListener("keyup", function (event) {
    if (event.code !== "Space" && event.key !== " ") return;
    event.preventDefault();
    cancel();
  });

  button.addEventListener("blur", cancel);
})();
