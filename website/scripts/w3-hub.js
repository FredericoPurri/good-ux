/* ============================================================
   ATELIER · WEBSITE · W3 — Hub do Segmento Website
   Lê window.ATELIER_CATALOG, calcula contagens vivas das 7
   categorias e filtra o índice em tempo real (100% file://).
   ============================================================ */
(function () {
  "use strict";

  const CATEGORIES = [
    {
      id: "navegacao",
      num: "01",
      title: "Estrutura & Navegação",
      href: "navegacao.html",
      sprint: "W1",
      desc: "Site header, mega menu, navegação flutuante, barra de anúncios e rodapé completo."
    },
    {
      id: "hero",
      num: "02",
      title: "Hero & Apresentação",
      href: "hero.html",
      sprint: "W1",
      desc: "Aberturas editoriais, split-screen com mídia offline e hero com movimento pausável."
    },
    {
      id: "banners",
      num: "03",
      title: "Banners & Chamadas",
      href: "banners.html",
      sprint: "W1",
      desc: "Faixas promocionais dispensáveis e banners de CTA em destaque."
    },
    {
      id: "galerias",
      num: "04",
      title: "Carousels & Galerias",
      href: "galerias.html",
      sprint: "W2",
      desc: "Grades fotográficas, vitrines de produto e carrosséis editoriais acessíveis."
    },
    {
      id: "conteudo",
      num: "05",
      title: "Apresentação de Conteúdo",
      href: "conteudo.html",
      sprint: "W2",
      desc: "Blocos de leitura longa, depoimentos, FAQ acessível e comparativos claros."
    },
    {
      id: "conversao",
      num: "06",
      title: "Conversão & Comunicação",
      href: "conversao.html",
      sprint: "W3",
      desc: "Seções de CTA, captura de newsletter/leads, contato 2 colunas e prova social."
    },
    {
      id: "visuais",
      num: "07",
      title: "Elementos Visuais Complementares",
      href: "visuais.html",
      sprint: "W3",
      desc: "Padrões e gradientes ajustáveis, máscaras/transições, scroll reveal/parallax e fundo aurora pausável."
    }
  ];

  function getWebsiteItems() {
    const cat = window.ATELIER_CATALOG;
    const raw = Array.isArray(cat) ? cat : (cat && Array.isArray(cat.items) ? cat.items : []);
    return raw.filter(function (item) {
      return item && item.segment === "website";
    });
  }

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");
  }

  function toLocalHref(href) {
    if (!href) return "#";
    if (href.indexOf("website/") === 0) return href.slice("website/".length);
    return "../" + href;
  }

  function toLocalDoc(doc) {
    if (!doc) return "";
    return "../" + doc;
  }

  function init() {
    const items = getWebsiteItems();
    const byCat = {};
    items.forEach(function (it) {
      byCat[it.category] = (byCat[it.category] || 0) + 1;
    });

    const totalEl = document.querySelector("[data-whub-total]");
    const readyCatsEl = document.querySelector("[data-whub-ready-cats]");
    const catsGrid = document.querySelector("[data-whub-cats]");
    const chipsWrap = document.querySelector("[data-whub-chips]");
    const listWrap = document.querySelector("[data-whub-list]");
    const countStatus = document.querySelector("[data-whub-status]");
    const searchInput = document.querySelector("[data-whub-search]");

    const readyCats = CATEGORIES.filter(function (c) { return (byCat[c.id] || 0) > 0; }).length;
    if (totalEl) totalEl.textContent = String(items.length);
    if (readyCatsEl) readyCatsEl.textContent = readyCats + " / " + CATEGORIES.length;

    if (catsGrid) {
      catsGrid.innerHTML = "";
      CATEGORIES.forEach(function (cat) {
        const count = byCat[cat.id] || 0;
        const isSoon = count === 0;
        const card = document.createElement(isSoon ? "article" : "a");
        card.className = "whub-cat" + (isSoon ? " whub-cat--soon" : "");
        card.id = "cat-" + cat.id;
        if (!isSoon) card.setAttribute("href", cat.href);

        const badgeText = isSoon
          ? "Em breve · " + cat.sprint
          : count + (count === 1 ? " referência" : " referências");
        const footText = isSoon
          ? "Previsto na Sprint " + cat.sprint + " (" + cat.href + ")"
          : "Abrir " + cat.href + " →";

        card.innerHTML =
          '<div>' +
            '<div class="whub-cat__top">' +
              '<span class="whub-cat__num">' + cat.num + '</span>' +
              '<span class="whub-cat__badge">' + badgeText + '</span>' +
            '</div>' +
            '<h2>' + cat.title + '</h2>' +
            '<p>' + cat.desc + '</p>' +
          '</div>' +
          '<span class="whub-cat__foot">' + footText + '</span>';

        catsGrid.appendChild(card);
      });
    }

    let activeCat = "all";
    let query = "";

    function renderChips() {
      if (!chipsWrap) return;
      chipsWrap.innerHTML = "";
      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "whub-chip";
      allBtn.setAttribute("data-whub-cat", "all");
      allBtn.setAttribute("aria-pressed", activeCat === "all" ? "true" : "false");
      allBtn.textContent = "Todas (" + items.length + ")";
      chipsWrap.appendChild(allBtn);

      CATEGORIES.forEach(function (cat) {
        const count = byCat[cat.id] || 0;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "whub-chip";
        btn.setAttribute("data-whub-cat", cat.id);
        btn.setAttribute("aria-pressed", activeCat === cat.id ? "true" : "false");
        btn.textContent = cat.title.split(" ")[0] + " (" + count + ")";
        chipsWrap.appendChild(btn);
      });

      chipsWrap.querySelectorAll("[data-whub-cat]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeCat = btn.getAttribute("data-whub-cat") || "all";
          chipsWrap.querySelectorAll("[data-whub-cat]").forEach(function (b) {
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });
          renderList();
        });
      });
    }

    function renderList() {
      if (!listWrap) return;
      const q = normalize(query.trim());
      const filtered = items.filter(function (it) {
        if (activeCat !== "all" && it.category !== activeCat) return false;
        if (!q) return true;
        const hay = normalize([
          it.id,
          it.number,
          it.name,
          it.categoryLabel,
          it.summary,
          (it.tags || []).join(" "),
          (it.variations || []).join(" ")
        ].join(" "));
        return hay.indexOf(q) !== -1;
      });

      listWrap.innerHTML = "";
      if (filtered.length === 0) {
        const empty = document.createElement("p");
        empty.className = "whub-empty";
        empty.textContent = activeCat !== "all" && (byCat[activeCat] || 0) === 0
          ? "Categoria prevista para a Sprint W2. Assim que registrada no catálogo, as referências aparecerão aqui automaticamente."
          : "Nenhuma referência encontrada para esse filtro.";
        listWrap.appendChild(empty);
      } else {
        filtered.forEach(function (it) {
          const card = document.createElement("article");
          card.className = "whub-item";
          const docHref = toLocalDoc(it.docPath || it.doc);
          card.innerHTML =
            '<div>' +
              '<div class="whub-item__meta">' +
                '<span class="whub-item__num">' + (it.number || "") + '</span>' +
                '<span>' + (it.categoryLabel || it.category || "") + '</span>' +
              '</div>' +
              '<h3>' + it.name + '</h3>' +
              '<p>' + (it.summary || "") + '</p>' +
            '</div>' +
            '<div class="whub-item__actions">' +
              '<a class="whub-item__link" href="' + toLocalHref(it.href) + '">Abrir demo →</a>' +
              (docHref ? '<a class="whub-item__link" href="' + docHref + '">Contrato .md</a>' : '') +
            '</div>';
          listWrap.appendChild(card);
        });
      }

      if (countStatus) {
        countStatus.textContent = "Exibindo " + filtered.length + " de " + items.length + " referências de Website.";
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        query = searchInput.value || "";
        renderList();
      });
    }

    renderChips();
    renderList();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
