/* ============================================================
   17 · Sidebar collapse
   Escopo: [data-pattern="sidebar-collapse"]
   .is-collapsed troca a coluna de 160px para 64px.
   Os nomes saem da vista e ficam no texto do botão.
   A seção ativa é aria-current. Não há rota: o miolo
   troca o texto. Recarregar abre a barra de novo.
   ============================================================ */
(function () {
  "use strict";

  var COPY = {
    "Início": "A casa do atelier, com a mesa posta.",
    "Gestos": "Os gestos ficam à mão, mesmo com a barra estreita.",
    "Ficha": "Ana Martins, revisão de movimento.",
    "Ajustes": "A largura mora na classe. Recarregar abre de novo."
  };

  var root = document.querySelector('[data-pattern="sidebar-collapse"]');
  if (!root) return;

  var frame = root.querySelector("[data-sb]");
  var toggle = root.querySelector("[data-sb-toggle]");
  var title = root.querySelector("[data-sb-title]");
  var copy = root.querySelector("[data-sb-copy]");
  var cue = root.querySelector("[data-sb-status]");
  var items = Array.prototype.slice.call(root.querySelectorAll("[data-sb-item]"));
  if (!frame || !toggle || !items.length) return;

  var collapsed = false;

  function setCollapsed(next) {
    collapsed = next;
    frame.classList.toggle("is-collapsed", next);
    toggle.setAttribute("aria-expanded", next ? "false" : "true");
    toggle.setAttribute("aria-label", next ? "Abrir a barra" : "Recolher a barra");
    if (cue) cue.textContent = next ? "A barra está recolhida. Os nomes continuam no botão." : "A barra está aberta.";
  }

  function select(item) {
    items.forEach(function (button) {
      if (button === item) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    var name = item.querySelector(".sb__label").textContent.trim();
    if (title) title.textContent = name;
    if (copy) copy.textContent = COPY[name] || "";
  }

  toggle.addEventListener("click", function () { setCollapsed(!collapsed); });
  items.forEach(function (item) {
    item.addEventListener("click", function () { select(item); });
  });

  setCollapsed(false);
})();
