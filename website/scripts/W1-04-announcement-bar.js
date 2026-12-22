/* ============================================================
   W1-04 · Announcement Bar
   ID: W1-04 (announcement-bar) | Segmento: Website (Navegação)
   Arquivos: website/scripts/W1-04-announcement-bar.js · website/styles/W1-04-announcement-bar.css
   HTML: website/navegacao.html#announcement-bar ([data-pattern="announcement-bar"])
   ------------------------------------------------------------
   O que faz:      Faixa superior dispensável (fechar/reabrir) com badge + CTA e ticker
     alternável com pausa e reduced motion.
   Comportamento:  - Funcionamento: Inicializa o fechamento/reabertura com transferência de
     foco e o ticker rotativo a cada `3800ms` (já pausado se `prefers-reduced-motion:
     reduce`). - Estados: Faixa visível (`hidden = false`) vs dispensada (`hidden = true`,
     botão reabrir visível); ticker rodando (`aria-pressed="false"`) vs pausado
     (`aria-pressed="true"`).…
   Acessibilidade: - Desktop: Mensagem, badge e controles na mesma linha. - Tablet: Wrap
     suave quando o texto cresce. - Mobile: `.ab-main` faz `flex-wrap: wrap` em `390px`
     mantendo botões acessíveis e zero overflow horizontal. - Alterações de estrutura:
     Quebra automática de linha entre texto e con…
   ============================================================ */
/* --- 04. Announcement Bar --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="announcement-bar"]');
  if (!root) return;

  var collapse = root.querySelector("[data-ab-collapse]");
  var reopenRow = root.querySelector("[data-ab-reopen-row]");
  var reopenBtn = root.querySelector("[data-ab-reopen]");
  var closeBtn = root.querySelector("[data-ab-close]");
  var prevBtn = root.querySelector("[data-ab-prev]");
  var nextBtn = root.querySelector("[data-ab-next]");
  var pauseBtn = root.querySelector("[data-ab-pause]");
  var badge = root.querySelector("[data-ab-badge]");
  var msg = root.querySelector("[data-ab-msg]");
  var link = root.querySelector("[data-ab-link]");
  var status = root.querySelector("[data-ab-status]");

  var messages = [
    { badge: "Novo", text: "Coleção Outono 2026 aberta para encomendas com envio em 48h.", cta: "Ver coleção" },
    { badge: "Visita", text: "Ateliê aberto neste sábado das 10h às 16h — café e fornada recém-aberta.", cta: "Agendar horário" },
    { badge: "Frete", text: "Embalagem reforçada e frete cortesia em pedidos acima de R$ 380.", cta: "Ver condições" }
  ];

  var idx = 0;
  var paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var timer = null;
  var swapTimeout = null;

  function renderSlide(nextIdx) {
    idx = (nextIdx + messages.length) % messages.length;
    var item = messages[idx];
    if (msg) {
      msg.classList.remove("is-entering");
      msg.classList.add("is-leaving");
      if (swapTimeout) clearTimeout(swapTimeout);
      swapTimeout = setTimeout(function () {
        if (badge) badge.textContent = item.badge;
        msg.textContent = item.text;
        if (link) link.querySelector("span").textContent = item.cta;
        msg.classList.remove("is-leaving");
        void msg.offsetWidth;
        msg.classList.add("is-entering");
      }, 170);
    }
    if (status) status.textContent = "Recado " + (idx + 1) + " de " + messages.length + ": " + item.text;
  }

  function startTimer() {
    stopTimer();
    if (paused) return;
    timer = setInterval(function () {
      if (!collapse.classList.contains("is-closed")) renderSlide(idx + 1);
    }, 4800);
  }

  function stopTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { renderSlide(idx - 1); startTimer(); });
  if (nextBtn) nextBtn.addEventListener("click", function () { renderSlide(idx + 1); startTimer(); });

  if (pauseBtn) {
    pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    pauseBtn.textContent = paused ? "▶" : "❚❚";
    pauseBtn.addEventListener("click", function () {
      paused = !paused;
      pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      pauseBtn.setAttribute("aria-label", paused ? "Retomar rotação" : "Pausar rotação");
      pauseBtn.textContent = paused ? "▶" : "❚❚";
      if (paused) stopTimer(); else startTimer();
      if (status) status.textContent = paused ? "Rotação automática pausada." : "Rotação automática retomada.";
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      collapse.classList.add("is-closed");
      if (reopenRow) reopenRow.classList.add("is-visible");
      if (status) status.textContent = "Faixa fechada com colapso suave de altura.";
    });
  }

  if (reopenBtn) {
    reopenBtn.addEventListener("click", function () {
      collapse.classList.remove("is-closed");
      if (reopenRow) reopenRow.classList.remove("is-visible");
      if (status) status.textContent = "Faixa reaberta com transição suave.";
    });
  }

  if (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA da faixa acionado: " + link.textContent.trim() + ".";
    });
  }

  startTimer();
})();

/* --- Botão Copiar ID e título (announcement-bar) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="announcement-bar"]');
  if (!sec) return;
  var btn = sec.querySelector("[data-copy-ref]");
  if (!btn || btn.dataset.copyBound) return;
  btn.dataset.copyBound = "1";
  var label = btn.querySelector("[data-copy-label]");
  var status = sec.querySelector("[data-copy-status]");
  var defaultText = label ? label.textContent : btn.textContent;
  var timer = null;

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function showCopied(text) {
    btn.classList.add("is-copied");
    if (label) label.textContent = "Copiado";
    else btn.textContent = "Copiado";
    if (status) status.textContent = "Copiado: " + text;
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      btn.classList.remove("is-copied");
      if (label) label.textContent = defaultText;
      else btn.textContent = defaultText;
    }, 1800);
  }

  btn.addEventListener("click", function () {
    var text = btn.getAttribute("data-copy-ref") || "";
    if (!text) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        showCopied(text);
      }).catch(function () {
        if (fallbackCopy(text)) showCopied(text);
      });
    } else {
      if (fallbackCopy(text)) showCopied(text);
    }
  });
})();
