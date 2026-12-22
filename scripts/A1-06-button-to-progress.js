/* ============================================================
   A1-06 · Button to progress
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="button-to-progress"]
   Arquivos: styles/A1-06-button-to-progress.css + scripts/A1-06-button-to-progress.js
   HTML: <section id="button-to-progress"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-06-button-to-progress.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="button-to-progress"]
   Fases: idle → shrinking → running → done → expanding → idle
   SHRINK espera transitionend de width (fallback 700ms,
   porque a transição não dispara se a aba estiver oculta
   ou se a largura não mudar).
   PROGRESS_MS = 1300 no arco. Circunferência = 2π·15.
   Reduced motion: não encolhe. Troca o fundo e o texto.

   O QUE É E QUANDO USAR
   - Descrição: O mesmo botão encolhe até um círculo, o arco anda, vira confirmação e volta a ser botão.
   - Objetivo: Transformar o próprio botão acionado em indicador circular de progresso e depois em confirmação, mantendo foco e contexto no mesmo elemento.
   - Casos de utilização:
     - Ações assíncronas com duração real (publicar, enviar formulário, gerar relatório).
     - Fluxos em que trocar o botão por um spinner externo quebraria a continuidade visual.
     - Quando não usar: Ações instantâneas locais (use toggle-squash A1-01) ou carregamento de página inteira (use loading-screen A1-15).

   COMPORTAMENTO
   - Funcionamento:
     - Idle → Shrinking (click): trava novos cliques, adiciona .is-loading e aria-busy="true", aguarda transitionend de width (com fallback setTimeout de 700ms caso a transição não dispare).
     - Running (runProgress()): anima stroke-dashoffset de CIRC até 0 em PROGRESS_MS = 1300ms via requestAnimationFrame.
     - Done (finish()): troca .is-loading por .is-done, aria-busy="false", exibe o check SVG e muda cor para --b2p-done.
     - Expanding → Idle (expand()): após pausa de confirmação, remove .is-done devolvendo a largura original do botão.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Idle (repouso) | Sem .is-loading nem .is-done | Botão em largura cheia exibindo [data-b2p-label]. |
   | Loading (encolhido + arco) | .is-loading + aria-busy="true" | Botão encolhe para círculo; circle[data-b2p-ring] percorre o arco em 1300ms. |
   | Done (confirmado) | .is-done + aria-busy="false" | Fundo --b2p-done e check SVG visível com b2p-pop. |

   - Eventos: click, transitionend — registrados no escopo de [data-pattern="button-to-progress"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: Fases: encolher, arco (1,3 s), confirmação, voltar. O arco só começa no transitionend da largura. Um timeout de 700 ms segura se a transição não disparar.
   - Transições: transition: width 420ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 320ms ease;; transition: opacity 140ms ease;; transition: none;; animation: b2p-pop 360ms cubic-bezier(0.2, 0.8, 0.2, 1);; Keyframes: @keyframes b2p-pop
   - Lógica / Pseudocódigo real:

       PROGRESS_MS = 1300; CIRC = 2 * PI * 15
       onClick():
       if state !== "idle": return
       state = "shrinking"
       if reduce.matches:
       // não encolhe; troca texto e fundo, espera PROGRESS_MS e confirma
       else:
       btn.classList.add("is-loading"); btn.setAttribute("aria-busy", "true")
       waitTransitionEnd(width, fallback=700ms) -> runProgress()

       runProgress():
       rAF(step): p = (now - start) / PROGRESS_MS
       ring.style.strokeDashoffset = CIRC * (1 - p)
       if p >= 1: finish() -> setTimeout(expand, doneDelay)

   - Regras:
     - Cliques extras durante shrinking, running ou done são ignorados pela máquina de estados.
     - Fallback de 700ms garante que o progresso nunca fique preso se transitionend não disparar.
     - Com prefers-reduced-motion: reduce, o botão não encolhe — mantém geometria e comunica via texto/cor/status.
   - Exceções:
     - Aba em segundo plano durante transitionend: o fallback de 700ms assume o avanço.
     - Reduced motion: pula encolhimento e arco, trocando apenas texto, cor e aria-busy.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>, <svg>, <circle>, <path>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-hidden, aria-live, aria-busy.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-busy) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="button-to-progress"] .b2p, [data-pattern="button-to-progress"] .b2p.is-loading, [data-pattern="button-to-progress"] .b2p.is-done { transition: none; width: 168px; } [data-pattern="button-to-progress"] .b2p__ring, [data-pattern="button-to-progress"] .b2p.is-done .
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-06-button-to-progress.css
     - scripts/A1-06-button-to-progress.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --b2p-ink | var(--ink, #1c1714) | / [data-pattern="button-to-progress"] |
   | --b2p-paper | var(--white, #fffcf7) | / [data-pattern="button-to-progress"] |
   | --b2p-done | var(--pine, #1e4a42) | / [data-pattern="button-to-progress"] |

   - Instalação:
     1. Copie styles/A1-06-button-to-progress.css e scripts/A1-06-button-to-progress.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-06-button-to-progress.css"> e <script src="scripts/A1-06-button-to-progress.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="button-to-progress">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="button-to-progress"] (e em html.is-dark [data-pattern="button-to-progress"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="button-to-progress"], os atributos data-* usados pelo JS (data-pattern, data-b2p, data-b2p-label, data-b2p-ring, data-b2p-status) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Não colocar fallback de timeout para transitionend (se a largura já estiver igual ou a aba estiver oculta, trava para sempre).
     - Esquecer de atualizar aria-busy durante o carregamento.
   - Implementações incorretas:
     - Remover o botão do DOM e inserir um spinner no lugar, perdendo o foco do teclado.
     - Usar disabled nativo sem avisar o status via aria-live.
   - Comportamentos a preservar:
     - Sequência de 4 fases (encolher → arco 1,3s → confirmar → voltar) no mesmo <button>.
     - Cálculo exato da circunferência 2 * Math.PI * 15 para r="15".
   - Limitações:
     - O raio RADIUS = 15 no JS deve casar exatamente com r="15" no <circle> do SVG.
     - Em produção, o PROGRESS_MS simulado deve ser substituído pelo progresso real ou por conclusão da Promise.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var PROGRESS_MS = 1300;
  var RADIUS = 15;
  var CIRC = 2 * Math.PI * RADIUS;

  var root = document.querySelector('[data-pattern="button-to-progress"]');
  if (!root) return;

  var button = root.querySelector("[data-b2p]");
  var label = root.querySelector("[data-b2p-label]");
  var ring = root.querySelector("[data-b2p-ring]");
  var cue = root.querySelector("[data-b2p-status]");
  if (!button || !label || !ring) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var phase = "idle";
  var raf = 0;
  var shrinkTimer = 0;
  var doneTimer = 0;

  ring.style.strokeDasharray = String(CIRC);
  ring.style.strokeDashoffset = String(CIRC);

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function setProgress(progress) {
    ring.style.strokeDashoffset = String(CIRC * (1 - progress));
  }

  function finish() {
    phase = "done";
    button.classList.remove("is-loading");
    button.classList.add("is-done");
    button.removeAttribute("aria-busy");
    say("Publicado.");
    window.clearTimeout(doneTimer);
    doneTimer = window.setTimeout(expand, reduce.matches ? 700 : 1100);
  }

  function expand() {
    phase = "expanding";
    button.classList.remove("is-done");
    button.classList.remove("is-loading");
    button.removeAttribute("aria-busy");
    label.textContent = "Publicar";
    setProgress(0);
    say("Pronto para publicar de novo.");
    if (reduce.matches) {
      phase = "idle";
      button.disabled = false;
    }
  }

  /* Só sai de "shrinking". Timeout e transitionend podem chegar juntos. */
  function runProgress() {
    if (phase !== "shrinking") return;
    phase = "running";
    var started = performance.now();
    function step(now) {
      var progress = Math.min(1, (now - started) / PROGRESS_MS);
      setProgress(progress);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      finish();
    }
    raf = requestAnimationFrame(step);
  }

  button.addEventListener("click", function () {
    if (phase !== "idle") return;
    button.disabled = true;
    if (reduce.matches) {
      label.textContent = "Publicado";
      button.classList.add("is-done");
      say("Publicado sem encolher.");
      window.clearTimeout(doneTimer);
      doneTimer = window.setTimeout(expand, 900);
      return;
    }
    phase = "shrinking";
    label.textContent = "Publicar";
    button.classList.add("is-loading");
    button.setAttribute("aria-busy", "true");
    say("Encolhendo, depois o arco anda.");
    window.clearTimeout(shrinkTimer);
    shrinkTimer = window.setTimeout(runProgress, 700);
  });

  button.addEventListener("transitionend", function (event) {
    if (event.target !== button || event.propertyName !== "width") return;
    if (phase === "shrinking") {
      window.clearTimeout(shrinkTimer);
      runProgress();
    } else if (phase === "expanding") {
      phase = "idle";
      button.disabled = false;
    }
  });
})();
