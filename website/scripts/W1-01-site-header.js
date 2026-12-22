/* ============================================================
   W1-01 · Website Header & Navigation Bar
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   ID: W1-01 (site-header) | Segmento: Website (Navegação)
   Arquivos: website/scripts/W1-01-site-header.js · website/styles/W1-01-site-header.css
   HTML: website/navegacao.html#site-header ([data-pattern="site-header"])
   ------------------------------------------------------------
   O que faz:      Barra superior editorial com variações padrão, sticky no scroll,
     transparente para sólido e menu mobile expansível.
   Comportamento:  - Funcionamento: Na carga (`defer`), a IIFE localiza
     `[data-pattern="site-header"]`, registra listeners passivos de `scroll` nos quadros
     roláveis e conecta o botão hambúrguer ao drawer mobile e à tecla `Escape`. - Estados:
     Repouso; sticky compactado (`.is-scrolled` quando `scrollTop > 24`); header
     transparente tornado sólido (`.is-solid`…
   Acessibilidade: - Desktop: Links em linha entre marca e CTA sem quebra. - Tablet: Mantém
     barra em linha com `flex-wrap: wrap` seguro caso o container estreite. - Mobile: Em `<=
     720px`, padding cai para `12px 14px`, `gap: 10px` nos links e variação drawer expõe
     alvos verticais de largura total.…
   ============================================================ */
/* --- 01. Site Header --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="site-header"]');
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-sh-variant]"));
  var panels = Array.prototype.slice.call(root.querySelectorAll("[data-sh-panel]"));
  var status = root.querySelector("[data-sh-status]");

  var variantNotes = {
    default: "Variação ativa: Padrão — links com sublinhado elástico e CTA tátil.",
    sticky: "Variação ativa: Sticky — role a prévia para ver vidro fosco, retração e progresso de leitura.",
    transparent: "Variação ativa: Transparente — flutua sobre cena arquitetônica e ganha vidro fosco ao rolar.",
    mobile: "Variação ativa: Mobile — toque no ícone de menu para ver o drawer elástico com stagger."
  };

  function setVariant(name) {
    tabs.forEach(function (tab) {
      var active = tab.getAttribute("data-sh-variant") === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    panels.forEach(function (panel) {
      var active = panel.getAttribute("data-sh-panel") === name;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    if (status) status.textContent = variantNotes[name] || "";
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      setVariant(tab.getAttribute("data-sh-variant") || "default");
    });
  });

  ["sticky", "transparent"].forEach(function (kind) {
    var scroller = root.querySelector('[data-sh-scroller="' + kind + '"]');
    var bar = root.querySelector('[data-sh-bar="' + kind + '"]');
    var progress = root.querySelector('[data-sh-progress="' + kind + '"]');
    var simBtn = root.querySelector('[data-sh-scroll-toggle="' + kind + '"]');
    if (!scroller || !bar) return;

    function updateScroll() {
      var top = scroller.scrollTop;
      var max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
      bar.classList.toggle("is-scrolled", top > 28);
      if (progress) {
        progress.style.transform = "scaleX(" + Math.min(1, top / max).toFixed(3) + ")";
      }
      if (simBtn) {
        simBtn.textContent = top > 28 ? "Voltar ao topo" : "Simular rolagem";
      }
    }

    scroller.addEventListener("scroll", updateScroll, { passive: true });
    if (simBtn) {
      simBtn.addEventListener("click", function () {
        var target = scroller.scrollTop > 28 ? 0 : 210;
        scroller.scrollTo({ top: target, behavior: "smooth" });
      });
    }
    updateScroll();
  });

  var burger = root.querySelector("[data-sh-burger]");
  var drawer = root.querySelector("[data-sh-drawer]");
  if (burger && drawer) {
    var drawerLinks = Array.prototype.slice.call(drawer.querySelectorAll("a"));
    function setDrawer(open) {
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Fechar menu mobile" : "Abrir menu mobile");
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      drawerLinks.forEach(function (a) {
        a.setAttribute("tabindex", open ? "0" : "-1");
      });
      if (status) {
        status.textContent = open
          ? "Drawer mobile aberto com entrada elástica e stagger nos itens."
          : "Drawer mobile recolhido.";
      }
    }
    burger.addEventListener("click", function () {
      setDrawer(!drawer.classList.contains("is-open"));
    });
  }

  Array.prototype.slice.call(root.querySelectorAll("a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      var nav = a.closest(".sh-nav");
      if (nav) {
        Array.prototype.slice.call(nav.querySelectorAll(".sh-link")).forEach(function (l) {
          l.classList.toggle("is-current", l === a);
        });
      }
      if (status) status.textContent = "Ação selecionada: " + (a.textContent || "").trim() + ".";
    });
  });
})();
