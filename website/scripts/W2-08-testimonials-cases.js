/* ============================================================
   W2-08 · Testimonials & Case Studies
   ID: W2-08 (testimonials-cases) | Segmento: Website (Apresentação de Conteúdo)
   Arquivos: website/scripts/W2-08-testimonials-cases.js · website/styles/W2-08-testimonials-cases.css
   HTML: website/conteudo.html#testimonials-cases ([data-pattern="testimonials-cases"])
   ------------------------------------------------------------
   O que faz:      Grade de depoimentos filtrável por perfil e estudo de caso estruturado em
     Desafio, Solução e Resultado com métricas.
   Comportamento:  - Funcionamento: Clicar em `[data-tc-filter]` compara o valor com
     `data-tc-role` de cada cartão, aplica `hidden` nos não correspondentes e anuncia a
     contagem em `[data-tc-status]`. - Estados: Filtro ativo (`.is-active`,
     `aria-pressed="true"`); depoimento visível vs `hidden`. - Eventos: `click` nos botões
     `[data-tc-filter]`.
   Acessibilidade: - Contrato ARIA e teclado: `<blockquote>` + `<footer>` nos depoimentos,
     `aria-pressed` nos filtros, `<dl>` nas métricas do estudo de caso e `[data-tc-status]`
     (`role="status" aria-live="polite"`).
   ============================================================ */
/* --- 08. Testimonials & Case Studies --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="testimonials-cases"]');
  if (!root) return;

  var filters = Array.prototype.slice.call(root.querySelectorAll("[data-tc-filter]"));
  var quotes = Array.prototype.slice.call(root.querySelectorAll("[data-tc-role]"));
  var statusEl = root.querySelector("[data-tc-status]");
  if (filters.length === 0) return;

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var role = btn.getAttribute("data-tc-filter") || "all";
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var count = 0;
      quotes.forEach(function (q) {
        var match = role === "all" || q.getAttribute("data-tc-role") === role;
        q.hidden = !match;
        if (match) {
          q.classList.remove("is-entering");
          q.style.animationDelay = (count * 45) + "ms";
          void q.offsetWidth;
          q.classList.add("is-entering");
          count += 1;
        }
      });
      if (statusEl) {
        statusEl.textContent = count + (count === 1 ? " depoimento visível" : " depoimentos visíveis") + " · Filtro: " + (role === "all" ? "todos" : role) + ".";
      }
    });
  });
})();

/* --- Botão Copiar ID e título (testimonials-cases) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="testimonials-cases"]');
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
