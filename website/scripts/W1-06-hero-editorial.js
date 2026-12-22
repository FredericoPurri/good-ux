/* ============================================================
   W1-06 · Hero Sections (Editorial, Imagem & Fullscreen)
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   ID: W1-06 (hero-editorial) | Segmento: Website (Hero)
   Arquivos: website/scripts/W1-06-hero-editorial.js · website/styles/W1-06-hero-editorial.css
   HTML: website/hero.html#hero-editorial ([data-pattern="hero-editorial"])
   ------------------------------------------------------------
   O que faz:      Aberturas editoriais em três variações: centralizado tipográfico, imagem
     SVG offline com scrim e fullscreen com rolagem.
   Comportamento:  - Funcionamento: O script liga o botão `[data-he-scroll-to-fold]` ao
     `scrollTo` do contêiner fullscreen respeitando `prefers-reduced-motion`. - Estados: 3
     variações via `[data-variant-tabs]`; posição topo vs segunda dobra alcançada no painel
     fullscreen. - Eventos: `click` em `[data-he-scroll-to-fold]` e nos links `.he-box a`. -
     Interaçõe…
   Acessibilidade: - Desktop: Tipografia ampla com CTAs lado a lado. - Tablet: `clamp()`
     escala o título suavemente. - Mobile: Em `390px`, CTAs fazem `flex-wrap: wrap` e
     padding preserva leitura sem overflow horizontal. - Alterações de estrutura: Escala
     tipográfica fluida sem media queries extras.…
   ============================================================ */
/* --- 06. Hero Editorial --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="hero-editorial"]');
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-he-variant]"));
  var canvas = root.querySelector("[data-he-canvas]");
  var replayBtn = root.querySelector("[data-he-replay]");
  var status = root.querySelector("[data-he-status]");

  var labels = {
    classic: "Clássico",
    image: "Imagem de fundo",
    fullscreen: "Fullscreen"
  };

  function replayEntrance() {
    if (!canvas) return;
    canvas.classList.remove("is-entered");
    void canvas.offsetWidth;
    canvas.classList.add("is-entered");
  }

  function setVariant(kind) {
    tabs.forEach(function (t) {
      var active = t.getAttribute("data-he-variant") === kind;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (canvas) {
      canvas.classList.remove("is-classic", "is-image", "is-fullscreen");
      canvas.classList.add("is-" + kind);
      replayEntrance();
    }
    if (status) {
      status.textContent = "Variação: " + (labels[kind] || kind) + " — entrada coreografada executada.";
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      setVariant(tab.getAttribute("data-he-variant") || "classic");
    });
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", function () {
      replayEntrance();
      if (status) status.textContent = "Coreografia de entrada (stagger) reproduzida novamente.";
    });
  }

  Array.prototype.slice.call(root.querySelectorAll("a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA do Hero Editorial acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();
