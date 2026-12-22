/* ============================================================
   W2-05 · Feature, Benefits & Alternating Image/Text Sections
   ID: W2-05 (feature-benefits) | Segmento: Website (Apresentação de Conteúdo)
   Arquivos: website/scripts/W2-05-feature-benefits.js · website/styles/W2-05-feature-benefits.css
   HTML: website/conteudo.html#feature-benefits ([data-pattern="feature-benefits"])
   ------------------------------------------------------------
   O que faz:      Grade de recursos com ícones SVG inline, lista de benefícios orientada a
     métricas e blocos alternados imagem/texto (zigue-zague).
   Comportamento:  - Funcionamento: Layout puramente declarativo em CSS Grid e Flexbox; na
     demonstração, as abas `[data-variant-tabs]` alternam entre as três variações sem
     recarregar a página. - Estados: Aba selecionada (`aria-selected="true"`) e painel
     visível vs `hidden`. - Eventos: Interação de abas gerenciada por `00-shell.js` na
     demonstração; em produ…
   Acessibilidade: - Contrato ARIA e teclado: `<article>`, `<ul>`/`<li>`, ícones decorativos
     com `aria-hidden="true"` e hierarquia sequencial de títulos (`h2` → `h3`).
   ============================================================ */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="feature-benefits"]');
  if (!sec) return;
  function initLocalVariantTabs(sec) {
    if (!sec) return;
    sec.querySelectorAll("[data-variant-tabs]").forEach(function (group) {
      if (group.dataset.variantTabsBound) return;
      group.dataset.variantTabsBound = "1";
      var tabs = Array.prototype.slice.call(group.querySelectorAll("[data-variant-target]"));
      var stage = group.closest(".pattern__stage") || sec;
      function activate(tab, moveFocus) {
        var target = tab.getAttribute("data-variant-target");
        tabs.forEach(function (t) {
          var isOn = t === tab;
          t.setAttribute("aria-selected", isOn ? "true" : "false");
          t.tabIndex = isOn ? 0 : -1;
        });
        stage.querySelectorAll("[data-variant-panel]").forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-variant-panel") !== target;
        });
        if (moveFocus) tab.focus();
      }
      tabs.forEach(function (tab, idx) {
        tab.addEventListener("click", function () { activate(tab, false); });
        tab.addEventListener("keydown", function (e) {
          var next = idx;
          if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
          else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
          else if (e.key === "Home") next = 0;
          else if (e.key === "End") next = tabs.length - 1;
          else return;
          e.preventDefault();
          activate(tabs[next], true);
        });
      });
    });
  }
  initLocalVariantTabs(sec);
})();

/* --- Botão Copiar ID e título (feature-benefits) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="feature-benefits"]');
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
