/* ============================================================
   W2-11 · FAQ Section
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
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
