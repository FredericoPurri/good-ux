/* ============================================================
   W1-03 · Floating Navigation
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   ID: W1-03 (floating-nav) | Segmento: Website (Navegação)
   Arquivos: website/scripts/W1-03-floating-nav.js · website/styles/W1-03-floating-nav.css
   HTML: website/navegacao.html#floating-nav ([data-pattern="floating-nav"])
   ------------------------------------------------------------
   O que faz:      Barra flutuante em pílula centrada no topo ou base com indicador ativo
     deslizante (pill glide).
   Comportamento:  - Funcionamento: Na inicialização, `requestAnimationFrame` posiciona o
     indicador no primeiro botão ativo; cliques, setas e `resize` recalculam `width` e
     `translateX`. - Estados: Item ativo (`aria-current="true"`) vs inativo
     (`aria-current="false"`); posição topo (padrão) vs base (`.is-bottom` em
     `.fn-viewport`, `aria-pressed="true"` em `…
   Acessibilidade: - Desktop: Pílula centrada com folga lateral sobre o conteúdo. - Tablet:
     Mesmo comportamento sem quebras. - Mobile: Em `390px`, `max-width: 100%` + `overflow-x:
     auto` evita qualquer overflow da página; modo `.is-bottom` facilita o uso com polegar.
     - Alterações de estrutura: `.fn…
   ============================================================ */
/* --- 03. Floating Nav (glide elástico real) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="floating-nav"]');
  if (!root) return;

  var scrollBox = root.querySelector("[data-fn-scroll]");
  var pill = root.querySelector("[data-fn-pill]");
  var indicator = root.querySelector("[data-fn-indicator]");
  var items = Array.prototype.slice.call(root.querySelectorAll("[data-fn-target]"));
  var sections = Array.prototype.slice.call(root.querySelectorAll("[data-fn-section]"));
  var status = root.querySelector("[data-fn-status]");

  var activeId = "manifesto";

  function positionIndicator(btn) {
    if (!indicator || !btn) return;
    indicator.style.width = btn.offsetWidth + "px";
    indicator.style.transform = "translateX(" + btn.offsetLeft + "px)";
  }

  function setActive(id, shouldScroll) {
    activeId = id;
    var activeBtn = null;
    items.forEach(function (btn) {
      var on = btn.getAttribute("data-fn-target") === id;
      btn.classList.toggle("is-active", on);
      if (on) {
        btn.setAttribute("aria-current", "true");
        activeBtn = btn;
      } else {
        btn.removeAttribute("aria-current");
      }
    });
    sections.forEach(function (sec) {
      var on = sec.getAttribute("data-fn-section") === id;
      sec.classList.toggle("is-active", on);
      if (on && shouldScroll && scrollBox) {
        scrollBox.scrollTo({ top: sec.offsetTop - 22, behavior: "smooth" });
      }
    });
    if (activeBtn) positionIndicator(activeBtn);
    if (status && activeBtn) {
      status.textContent = "Seção ativa: " + activeBtn.textContent.trim() + " — indicador alinhado com mola.";
    }
  }

  items.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setActive(btn.getAttribute("data-fn-target") || "manifesto", true);
    });
  });

  if (scrollBox) {
    scrollBox.addEventListener("scroll", function () {
      var pos = scrollBox.scrollTop + 90;
      var found = sections[0];
      sections.forEach(function (sec) {
        if (sec.offsetTop <= pos) found = sec;
      });
      if (found) {
        var id = found.getAttribute("data-fn-section");
        if (id && id !== activeId) setActive(id, false);
      }
    }, { passive: true });
  }

  window.addEventListener("resize", function () {
    var current = root.querySelector(".fn-item.is-active");
    if (current) positionIndicator(current);
  });

  requestAnimationFrame(function () {
    setActive("manifesto", false);
  });
})();
