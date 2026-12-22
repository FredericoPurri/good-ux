/* ============================================================
   W2-11 · FAQ Section
   ID: W2-11 (faq-section) | Segmento: Website (Apresentação de Conteúdo)
   Arquivos: website/scripts/W2-11-faq-section.js · website/styles/W2-11-faq-section.css
   HTML: website/conteudo.html#faq-section ([data-pattern="faq-section"])
   ------------------------------------------------------------
   O que faz:      Acordeão acessível com busca/filtro em tempo real sem acento, estado
     vazio e botão Expandir/Recolher tudo.
   Comportamento:  - Funcionamento: Cada botão `[data-faq-q]` alterna `aria-expanded` e
     `hidden` do painel vinculado; `[data-faq-search]` filtra itens ignorando maiúsculas e
     acentos; `[data-faq-toggle-all]` expande ou recolhe todos os itens visíveis e
     `[data-faq-status]` anuncia a contagem. - Estados: Item expandido
     (`aria-expanded="true"`, painel visível)…
   Acessibilidade: - Contrato ARIA e teclado: `<label class="skip">` associado ao campo de
     busca, `<button>` dentro de `<h3>` com `aria-expanded` e `aria-controls`, foco visível
     de 2px e região viva `[data-faq-status]`.
   ============================================================ */
/* --- 11. FAQ Section (Grid Height Smooth + Busca + Expandir/Recolher) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="faq-section"]');
  if (!root) return;

  var searchInput = root.querySelector("[data-faq-search]");
  var toggleAllBtn = root.querySelector("[data-faq-toggle-all]");
  var items = Array.prototype.slice.call(root.querySelectorAll("[data-faq-item]"));
  var emptyEl = root.querySelector("[data-faq-empty]");
  var statusEl = root.querySelector("[data-faq-status]");
  if (items.length === 0) return;

  function normalize(str) {
    return (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function setItemOpen(btn, open) {
    var panelId = btn.getAttribute("aria-controls");
    var panel = panelId ? document.getElementById(panelId) : null;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (panel) {
      panel.setAttribute("data-open", open ? "true" : "false");
      panel.setAttribute("aria-hidden", open ? "false" : "true");
    }
  }

  function updateStatus() {
    var visible = items.filter(function (it) { return !it.hidden; });
    var expanded = visible.filter(function (it) {
      var btn = it.querySelector("[data-faq-q]");
      return btn && btn.getAttribute("aria-expanded") === "true";
    });
    if (emptyEl) emptyEl.hidden = visible.length > 0;
    if (toggleAllBtn) {
      var allOpen = visible.length > 0 && expanded.length === visible.length;
      toggleAllBtn.setAttribute("aria-pressed", allOpen ? "true" : "false");
      toggleAllBtn.textContent = allOpen ? "Recolher tudo" : "Expandir tudo";
    }
    if (statusEl) {
      statusEl.textContent = visible.length + (visible.length === 1 ? " pergunta visível" : " perguntas visíveis") + " · " + expanded.length + " expandida" + (expanded.length === 1 ? "." : "s.");
    }
  }

  items.forEach(function (item) {
    var btn = item.querySelector("[data-faq-q]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      setItemOpen(btn, !open);
      updateStatus();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", function () {
      var visible = items.filter(function (it) { return !it.hidden; });
      var allOpen = visible.length > 0 && visible.every(function (it) {
        var b = it.querySelector("[data-faq-q]");
        return b && b.getAttribute("aria-expanded") === "true";
      });
      var nextOpen = !allOpen;
      visible.forEach(function (it) {
        var b = it.querySelector("[data-faq-q]");
        if (b) setItemOpen(b, nextOpen);
      });
      updateStatus();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      var q = normalize(searchInput.value.trim());
      items.forEach(function (it) {
        var text = normalize(it.textContent);
        var match = q.length === 0 || text.indexOf(q) !== -1;
        it.hidden = !match;
        it.classList.toggle("is-match", q.length > 0 && match);
      });
      updateStatus();
    });
  }

  updateStatus();
})();

/* --- Botão Copiar ID e título (faq-section) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="faq-section"]');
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
