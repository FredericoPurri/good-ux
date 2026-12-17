/* ============================================================
   00 · Shell
   Só mexe no trilho: marca o gesto que está no centro da leitura.
   Não anima nenhum padrão. Não exporta função.
   Os gestos não dependem deste arquivo.
   ============================================================ */
(function () {
  "use strict";

  var links = Array.prototype.slice.call(document.querySelectorAll(".rail ol a[href^='#']"));
  var sections = links.map(function (link) {
    return {
      link: link,
      section: document.getElementById(link.getAttribute("href").slice(1))
    };
  }).filter(function (item) {
    return item.section;
  });

  if (!sections.length) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var scheduled = false;
  var currentId = "";

  function update() {
    var mark = window.innerHeight * 0.3;
    var current = sections[0];
    sections.forEach(function (item) {
      if (item.section.getBoundingClientRect().top - 72 <= mark) current = item;
    });

    sections.forEach(function (item) {
      var on = item === current;
      item.link.classList.toggle("is-active", on);
      if (on) item.link.setAttribute("aria-current", "true");
      else item.link.removeAttribute("aria-current");
    });

    if (current.section.id === currentId) return;
    currentId = current.section.id;
    nudge(current.link);
  }

  /* Só rola a lista horizontal do trilho estreito. Não puxa a página. */
  function nudge(link) {
    var list = link.closest("ol");
    if (!list || list.scrollWidth <= list.clientWidth + 8) return;
    var left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: reduce.matches ? "auto" : "smooth" });
  }

  function requestUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      update();
    });
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();
})();
