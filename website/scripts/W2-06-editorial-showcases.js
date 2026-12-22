/* ============================================================
   W2-06 · Editorial, Product & Service Showcases
   ID: W2-06 (editorial-showcases) | Segmento: Website (Apresentação de Conteúdo)
   Arquivos: website/scripts/W2-06-editorial-showcases.js · website/styles/W2-06-editorial-showcases.css
   HTML: website/conteudo.html#editorial-showcases ([data-pattern="editorial-showcases"])
   ------------------------------------------------------------
   O que faz:      Layout editorial longo com capitular e pull-quote somado a vitrine
     interativa de produto/serviço com seletor de destaque.
   Comportamento:  - Funcionamento: Clicar em `[data-es-pick]` marca o botão com
     `.is-active` e `aria-pressed="true"`, exibe apenas o painel `[data-es-detail]`
     correspondente (demais recebem `hidden`) e atualiza `[data-es-status]`. - Estados: Item
     selecionado (`.is-active`, `aria-pressed="true"`, painel `hidden = false`) vs inativo
     (`aria-pressed="false"`,…
   Acessibilidade: - Contrato ARIA e teclado: `role="group" aria-label` no seletor,
     `aria-pressed` nos botões, `<dl>` para especificações, `<blockquote>` + `<cite>` na
     pull-quote e região viva `[data-es-status]`.
   ============================================================ */
/* --- 06. Editorial & Product Showcases --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="editorial-showcases"]');
  if (!root) return;

  var picks = Array.prototype.slice.call(root.querySelectorAll("[data-es-pick]"));
  var details = Array.prototype.slice.call(root.querySelectorAll("[data-es-detail]"));
  var statusEl = root.querySelector("[data-es-status]");
  if (picks.length === 0) return;

  picks.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-es-pick");
      picks.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      details.forEach(function (panel) {
        var match = panel.getAttribute("data-es-detail") === id;
        panel.hidden = !match;
        if (match) {
          panel.classList.remove("is-entering");
          void panel.offsetWidth;
          panel.classList.add("is-entering");
        }
      });
      var title = btn.querySelector("strong");
      if (statusEl) {
        statusEl.textContent = "Destaque ativo: " + (title ? title.textContent : id) + ".";
      }
    });
  });
})();

/* --- Botão Copiar ID e título (editorial-showcases) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="editorial-showcases"]');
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
