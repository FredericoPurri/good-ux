/* ============================================================
   W1-05 · Website Footer
   ID: W1-05 (site-footer) | Segmento: Website (Navegação)
   Arquivos: website/scripts/W1-05-site-footer.js · website/styles/W1-05-site-footer.css
   HTML: website/navegacao.html#site-footer ([data-pattern="site-footer"])
   ------------------------------------------------------------
   O que faz:      Rodapé multi-coluna completo com marca, links, newsletter funcional
     offline e variação compacta minimalista.
   Comportamento:  - Funcionamento: O listener de `submit` intercepta o envio
     (`preventDefault`), valida o formato do e-mail via regex simples e exibe feedback
     inline sem reload nem `fetch()`. - Estados: Feedback neutro; sucesso (`.is-ok`, campo
     limpo); erro de validação (`.is-err`, foco devolvido ao input). - Eventos: `submit` em
     `[data-sf-form]`; `click`…
   Acessibilidade: - Desktop: 4 colunas equilibradas + barra legal horizontal. - Tablet:
     Mantém colunas proporcionais sem overflow. - Mobile: Em `<= 720px`, `.sf-grid` vira 1
     coluna e `.sf-form` empilha input sobre botão em largura total. - Alterações de
     estrutura: `grid-template-columns: 1fr` e `…
   ============================================================ */
/* --- 05. Site Footer (newsletter com visto SVG desenhado) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="site-footer"]');
  if (!root) return;

  var form = root.querySelector("[data-sf-form]");
  var input = root.querySelector("[data-sf-input]");
  var confirmBox = root.querySelector("[data-sf-confirm]");
  var confirmEmail = root.querySelector("[data-sf-confirm-email]");
  var resetBtn = root.querySelector("[data-sf-reset]");
  var msg = root.querySelector("[data-sf-msg]");
  var status = root.querySelector("[data-sf-status]");

  if (form && input && confirmBox) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = (input.value || "").trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!valid) {
        form.classList.remove("is-shake");
        void form.offsetWidth;
        form.classList.add("is-shake");
        if (msg) {
          msg.textContent = "Informe um e-mail válido (ex.: nome@estudio.com.br).";
          msg.classList.add("is-error");
        }
        input.focus();
        return;
      }

      if (msg) {
        msg.textContent = "Carta mensal confirmada. Você pode cancelar quando quiser.";
        msg.classList.remove("is-error");
      }
      if (confirmEmail) confirmEmail.textContent = "Confirmado para " + value + ".";
      form.hidden = true;
      confirmBox.hidden = false;
      confirmBox.classList.remove("is-drawn");
      void confirmBox.offsetWidth;
      confirmBox.classList.add("is-drawn");
      if (status) status.textContent = "Newsletter confirmada com animação de visto SVG desenhado.";
    });
  }

  if (resetBtn && form && confirmBox && input) {
    resetBtn.addEventListener("click", function () {
      confirmBox.hidden = true;
      confirmBox.classList.remove("is-drawn");
      form.hidden = false;
      input.value = "";
      input.focus();
      if (msg) {
        msg.textContent = "Sem spam. Uma carta editorial por mês.";
        msg.classList.remove("is-error");
      }
    });
  }

  Array.prototype.slice.call(root.querySelectorAll("a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "Link do rodapé acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();

/* --- Botão Copiar ID e título (site-footer) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="site-footer"]');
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
