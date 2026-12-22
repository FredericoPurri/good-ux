/* ============================================================
   A2-12 · Toast Messages, Notifications & Inline Alerts
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="toasts-notifications"]
   Arquivos: styles/A2-12-toasts-notifications.css + scripts/A2-12-toasts-notifications.js
   HTML: <section id="toasts-notifications"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-12-toasts-notifications.css.

   O QUE É E QUANDO USAR
   - Descrição: Pilha de toasts disparáveis (sucesso, aviso, erro, info) com auto-fechamento pausável em hover/foco, botão Desfazer, aria-live adequada e alertas inline dispensáveis.
   - Objetivo: Entregar feedback transitório não bloqueante com oportunidade de desfazer, combinado com alertas inline persistentes quando a atenção precisa permanecer na tela.
   - Casos de utilização:
     - Confirmação de salvamento, aviso de fila offline, falha de validação de lote e alertas no topo de formulários.
     - Quando não usar: Fechar automaticamente um toast enquanto o usuário está com o mouse ou foco sobre o botão Desfazer.

   TOKENS E ESTILO
   - Tokens locais com fallback: --tn-surface, --tn-surface-2, --tn-ink, --tn-muted, --tn-line, --tn-ok, --tn-warn, --tn-err, --tn-info
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="toasts-notifications"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="toasts-notifications"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Toast ativo empilhado no topo com borda semântica (--success, --warning, --error, --info).
   - Timer pausado durante mouseenter/focusin e retomado em mouseleave/focusout.
   - Alerta inline dispensado recebe hidden.

   COMPORTAMENTO E EVENTOS
   - click em [data-tn-fire] cria toast no topo de [data-tn-stack] e inicia timer de 5000ms.
   - click em [data-tn-undo] cancela timer, remove toast e anuncia «Ação desfeita».
   - click em [data-tn-dismiss] oculta o alerta inline.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Entrada e saída diretas na pilha sem deslocar o cabeçalho ou travar a leitura.
   - Movimento reduzido: Sem animações dependentes de movimento.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: Toasts de erro usam role="alert" aria-live="assertive"; demais usam role="status" aria-live="polite"; pausa em focusin protege usuários de teclado.
   - Responsividade (mobile <= 720px): .tn-triggers e .tn-toast usam flex-wrap: wrap para manter botões legíveis em 390px sem overflow.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Disparar vários toasts em sequência empilha todos com timers independentes; clicar em Desfazer/Fechar limpa o setTimeout evitando referências órfãs.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="toasts-notifications"]');
  if (!root) return;

  var stack = root.querySelector("[data-tn-stack]");
  var cue = root.querySelector("[data-tn-cue]");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MESSAGES = {
    success: "Pedido #412 salvo e enfileirado na produção.",
    warning: "Prazo do lote #398 vence em 2 horas.",
    error: "Falha ao validar etiqueta — revise o código de barras.",
    info: "Sincronização em segundo plano concluída."
  };

  function dismissToast(el) {
    if (!el || el.dataset.leaving) return;
    el.dataset.leaving = "1";
    if (reduceMotion) {
      el.remove();
      return;
    }
    el.classList.add("is-leaving");
    setTimeout(function () { el.remove(); }, 240);
  }

  function spawnToast(type) {
    if (!stack) return;
    var t = document.createElement("div");
    t.className = "tn-toast tn-toast--" + type;
    t.setAttribute("role", type === "error" ? "alert" : "status");

    var body = document.createElement("div");
    body.className = "tn-toast__body";

    var msg = document.createElement("span");
    msg.className = "tn-toast__msg";
    var dot = document.createElement("span");
    dot.className = "tn-toast__dot";
    dot.setAttribute("aria-hidden", "true");
    var txt = document.createElement("span");
    txt.textContent = MESSAGES[type] || MESSAGES.info;
    msg.appendChild(dot);
    msg.appendChild(txt);

    var acts = document.createElement("span");
    acts.className = "tn-toast__acts";

    var undoBtn = document.createElement("button");
    undoBtn.type = "button";
    undoBtn.className = "tn-mini";
    undoBtn.textContent = "Desfazer";
    undoBtn.addEventListener("click", function () {
      clearTimeout(timer);
      dismissToast(t);
      if (cue) cue.textContent = "Ação do toast («" + type + "») desfeita.";
    });

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "tn-mini";
    closeBtn.textContent = "Fechar";
    closeBtn.addEventListener("click", function () {
      clearTimeout(timer);
      dismissToast(t);
    });

    acts.appendChild(undoBtn);
    acts.appendChild(closeBtn);
    body.appendChild(msg);
    body.appendChild(acts);
    t.appendChild(body);

    var timerBar = document.createElement("div");
    timerBar.className = "tn-toast__timer";
    timerBar.setAttribute("aria-hidden", "true");
    t.appendChild(timerBar);

    var remaining = 4500;
    var startedAt = Date.now();
    var timer = setTimeout(function () { dismissToast(t); }, remaining);

    function pause() {
      clearTimeout(timer);
      remaining = Math.max(400, remaining - (Date.now() - startedAt));
    }
    function resume() {
      startedAt = Date.now();
      timer = setTimeout(function () { dismissToast(t); }, remaining);
    }

    t.addEventListener("mouseenter", pause);
    t.addEventListener("mouseleave", resume);
    t.addEventListener("focusin", pause);
    t.addEventListener("focusout", resume);

    stack.prepend(t);
    if (cue) cue.textContent = "Toast disparado (" + type + "): " + (MESSAGES[type] || "");
  }

  root.querySelectorAll("[data-tn-fire]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      spawnToast(btn.getAttribute("data-tn-fire") || "info");
    });
  });

  root.querySelectorAll("[data-tn-dismiss]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var banner = btn.closest(".tn-alert");
      if (banner) banner.remove();
      if (cue) cue.textContent = "Banner de alerta dispensado.";
    });
  });
})();
