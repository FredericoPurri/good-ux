/* ============================================================
   04 · Tap pill glide
   Escopo: [data-pattern="tap-pill-glide"]
   A pílula lê offsetLeft/offsetWidth do tab ativo.
   Isso inclui o padding do tablist, porque a pílula está
   em left: 0 dentro do mesmo pai.
   Roving tabindex: só o tab ativo fica no Tab.
   Setas, Home e End trocam. A ativação é automática.
   fonts.ready reposiciona: a largura muda quando a fonte cai.
   ============================================================ */
(function () {
  "use strict";

  var COPY = {
    dia: "Hoje, até agora.",
    semana: "Os últimos sete dias.",
    mes: "O mês corrente.",
    ano: "O ano inteiro."
  };

  var root = document.querySelector('[data-pattern="tap-pill-glide"]');
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-glide-tab]"));
  var pill = root.querySelector("[data-glide-pill]");
  var panel = root.querySelector("[data-glide-panel]");
  if (!tabs.length || !pill || !panel) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function place(tab, glide) {
    pill.style.width = tab.offsetWidth + "px";
    pill.style.translate = tab.offsetLeft + "px 0";
    if (!glide || reduce.matches) return;
    pill.classList.remove("is-gliding");
    void pill.offsetWidth;
    pill.classList.add("is-gliding");
  }

  function select(tab, glide) {
    tabs.forEach(function (item) {
      var on = item === tab;
      item.setAttribute("aria-selected", on ? "true" : "false");
      item.tabIndex = on ? 0 : -1;
    });
    panel.textContent = COPY[tab.dataset.value] || "";
    panel.setAttribute("aria-labelledby", tab.id);
    place(tab, glide);
  }

  function indexOfSelected() {
    var index = tabs.findIndex(function (tab) {
      return tab.getAttribute("aria-selected") === "true";
    });
    return index < 0 ? 0 : index;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      select(tab, true);
    });
    tab.addEventListener("keydown", function (event) {
      var index = indexOfSelected();
      var next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(tabs[next], true);
      tabs[next].focus();
    });
  });

  pill.addEventListener("animationend", function () {
    pill.classList.remove("is-gliding");
  });

  function sync() {
    var current = tabs[indexOfSelected()];
    select(current, false);
  }

  sync();
  window.addEventListener("resize", sync);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
})();
