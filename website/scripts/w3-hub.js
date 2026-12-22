/* ============================================================
   ATELIER · WEBSITE · P4 — Hub Editorial do Segmento Website
   Lê window.ATELIER_CATALOG, monta as 7 salas com prévia SVG
   editorial, luz sutil ao ponteiro e filtro vivo em tempo real.
   100% file:// offline.
   ============================================================ */
(function () {
  "use strict";

  var PREVIEWS = {
    navegacao:
      '<svg viewBox="0 0 260 98" fill="none" aria-hidden="true">' +
        '<rect x="14" y="14" width="232" height="24" rx="12" fill="var(--white)" stroke="var(--line)"/>' +
        '<circle cx="28" cy="26" r="5" fill="var(--terracotta)"/>' +
        '<rect x="44" y="23" width="32" height="6" rx="3" fill="var(--ink)" opacity="0.22"/>' +
        '<rect x="86" y="23" width="28" height="6" rx="3" fill="var(--ink)" opacity="0.16"/>' +
        '<rect x="124" y="23" width="28" height="6" rx="3" fill="var(--ink)" opacity="0.16"/>' +
        '<rect x="196" y="20" width="40" height="12" rx="6" fill="var(--pine)"/>' +
        '<rect x="34" y="46" width="144" height="38" rx="10" fill="var(--white)" stroke="var(--line)"/>' +
        '<rect x="46" y="56" width="52" height="6" rx="3" fill="var(--terracotta)" opacity="0.75"/>' +
        '<rect x="46" y="68" width="96" height="5" rx="2.5" fill="var(--ink)" opacity="0.18"/>' +
        '<rect x="188" y="46" width="58" height="38" rx="10" fill="var(--pine)" opacity="0.14"/>' +
      '</svg>',
    hero:
      '<svg viewBox="0 0 260 98" fill="none" aria-hidden="true">' +
        '<rect x="14" y="12" width="232" height="74" rx="14" fill="var(--white)" stroke="var(--line)"/>' +
        '<rect x="26" y="24" width="46" height="7" rx="3.5" fill="var(--terracotta)" opacity="0.75"/>' +
        '<rect x="26" y="38" width="102" height="10" rx="4" fill="var(--ink)" opacity="0.82"/>' +
        '<rect x="26" y="53" width="84" height="7" rx="3.5" fill="var(--ink)" opacity="0.22"/>' +
        '<rect x="26" y="66" width="48" height="12" rx="6" fill="var(--terracotta)"/>' +
        '<rect x="146" y="20" width="88" height="58" rx="10" fill="var(--pine)" opacity="0.18"/>' +
        '<circle cx="198" cy="40" r="14" fill="var(--terracotta)" opacity="0.45"/>' +
        '<path d="M146 68 Q178 46 234 62 L234 78 L146 78 Z" fill="var(--pine)" opacity="0.35"/>' +
      '</svg>',
    banners:
      '<svg viewBox="0 0 260 98" fill="none" aria-hidden="true">' +
        '<rect x="14" y="14" width="232" height="22" rx="11" fill="var(--pine)"/>' +
        '<circle cx="28" cy="25" r="4" fill="#ffe1b8"/>' +
        '<rect x="38" y="22" width="118" height="6" rx="3" fill="#fffcf7" opacity="0.88"/>' +
        '<rect x="198" y="19" width="38" height="12" rx="6" fill="#fffcf7" opacity="0.24"/>' +
        '<rect x="14" y="46" width="232" height="38" rx="12" fill="var(--terracotta)" opacity="0.92"/>' +
        '<rect x="28" y="57" width="98" height="7" rx="3.5" fill="#fffcf7" opacity="0.95"/>' +
        '<rect x="28" y="69" width="72" height="5" rx="2.5" fill="#fffcf7" opacity="0.6"/>' +
        '<rect x="180" y="56" width="52" height="18" rx="9" fill="#fffcf7"/>' +
      '</svg>',
    galerias:
      '<svg viewBox="0 0 260 98" fill="none" aria-hidden="true">' +
        '<rect x="16" y="14" width="74" height="70" rx="12" fill="var(--white)" stroke="var(--line)"/>' +
        '<rect x="24" y="22" width="58" height="36" rx="8" fill="var(--terracotta)" opacity="0.24"/>' +
        '<rect x="24" y="66" width="42" height="6" rx="3" fill="var(--ink)" opacity="0.32"/>' +
        '<rect x="98" y="14" width="74" height="70" rx="12" fill="var(--white)" stroke="var(--line)"/>' +
        '<rect x="106" y="22" width="58" height="36" rx="8" fill="var(--pine)" opacity="0.24"/>' +
        '<rect x="106" y="66" width="46" height="6" rx="3" fill="var(--ink)" opacity="0.32"/>' +
        '<rect x="180" y="14" width="64" height="70" rx="12" fill="var(--white)" stroke="var(--line)" opacity="0.72"/>' +
        '<rect x="188" y="22" width="48" height="36" rx="8" fill="var(--ink)" opacity="0.14"/>' +
        '<circle cx="222" cy="70" r="7" fill="var(--terracotta)"/>' +
      '</svg>',
    conteudo:
      '<svg viewBox="0 0 260 98" fill="none" aria-hidden="true">' +
        '<rect x="16" y="14" width="128" height="70" rx="12" fill="var(--white)" stroke="var(--line)"/>' +
        '<rect x="28" y="26" width="76" height="8" rx="4" fill="var(--ink)" opacity="0.75"/>' +
        '<rect x="28" y="42" width="100" height="5" rx="2.5" fill="var(--ink)" opacity="0.22"/>' +
        '<rect x="28" y="53" width="90" height="5" rx="2.5" fill="var(--ink)" opacity="0.22"/>' +
        '<rect x="28" y="64" width="62" height="5" rx="2.5" fill="var(--terracotta)" opacity="0.55"/>' +
        '<rect x="154" y="14" width="90" height="32" rx="10" fill="var(--white)" stroke="var(--line)"/>' +
        '<rect x="164" y="27" width="48" height="6" rx="3" fill="var(--pine)" opacity="0.6"/>' +
        '<rect x="154" y="52" width="90" height="32" rx="10" fill="var(--white)" stroke="var(--line)"/>' +
        '<rect x="164" y="65" width="56" height="6" rx="3" fill="var(--ink)" opacity="0.26"/>' +
      '</svg>',
    conversao:
      '<svg viewBox="0 0 260 98" fill="none" aria-hidden="true">' +
        '<rect x="16" y="14" width="228" height="70" rx="14" fill="var(--white)" stroke="var(--line)"/>' +
        '<rect x="30" y="26" width="88" height="8" rx="4" fill="var(--ink)" opacity="0.78"/>' +
        '<rect x="30" y="42" width="124" height="24" rx="8" fill="var(--stage)" stroke="var(--line)"/>' +
        '<rect x="162" y="42" width="66" height="24" rx="8" fill="var(--terracotta)"/>' +
        '<path d="M188 54 L194 59 L204 49" stroke="#fffcf7" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="36" cy="74" r="3" fill="var(--pine)"/>' +
        '<rect x="44" y="72" width="54" height="4" rx="2" fill="var(--pine)" opacity="0.55"/>' +
      '</svg>',
    visuais:
      '<svg viewBox="0 0 260 98" fill="none" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="whubVisG" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#c24b32" stop-opacity="0.34"/>' +
            '<stop offset="55%" stop-color="#1e4a42" stop-opacity="0.26"/>' +
            '<stop offset="100%" stop-color="#e3a857" stop-opacity="0.28"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect x="14" y="12" width="232" height="74" rx="14" fill="url(#whubVisG)" stroke="var(--line)"/>' +
        '<circle cx="82" cy="49" r="24" fill="var(--terracotta)" opacity="0.35"/>' +
        '<circle cx="152" cy="44" r="28" fill="var(--pine)" opacity="0.32"/>' +
        '<path d="M14 68 Q76 42 142 62 T246 50 L246 86 L14 86 Z" fill="var(--white)" opacity="0.65"/>' +
      '</svg>'
  };

  var CATEGORIES = [
    {
      id: "navegacao",
      num: "01",
      title: "Estrutura & Navegação",
      href: "navegacao.html",
      desc: "Header em vidro fosco, mega menu origin-aware, barra flutuante com pílula elástica, anúncios e rodapé completo."
    },
    {
      id: "hero",
      num: "02",
      title: "Hero & Apresentação",
      href: "hero.html",
      desc: "Abertura editorial em Fraunces, split-screen com tilt 3D ao ponteiro e aurora fluida em canvas 60fps."
    },
    {
      id: "banners",
      num: "03",
      title: "Banners & Chamadas",
      href: "banners.html",
      desc: "Faixas promocionais com odômetro e micro-squash, mais banner de CTA com halo luminoso ao ponteiro."
    },
    {
      id: "galerias",
      num: "04",
      title: "Carousels & Galerias",
      href: "galerias.html",
      desc: "Grades fotográficas, vitrines de produto e carrosséis editoriais acessíveis com navegação por teclado."
    },
    {
      id: "conteudo",
      num: "05",
      title: "Apresentação de Conteúdo",
      href: "conteudo.html",
      desc: "Blocos de leitura longa, depoimentos, FAQ acessível e tabelas comparativas com hierarquia clara."
    },
    {
      id: "conversao",
      num: "06",
      title: "Conversão & Comunicação",
      href: "conversao.html",
      desc: "Seções de CTA com luz radial, captura com visto SVG desenhado, contato em 2 colunas e prova social."
    },
    {
      id: "visuais",
      num: "07",
      title: "Visuais Complementares",
      href: "visuais.html",
      desc: "Padrões e gradientes táteis, máscaras SVG editoriais, parallax com stagger e aurora fluida pausável."
    }
  ];

  function getWebsiteItems() {
    var cat = window.ATELIER_CATALOG;
    var raw = Array.isArray(cat) ? cat : (cat && Array.isArray(cat.items) ? cat.items : []);
    return raw.filter(function (item) {
      return item && item.segment === "website";
    });
  }

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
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

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function init() {
    var items = getWebsiteItems();
    var byCat = {};
    items.forEach(function (it) {
      byCat[it.category] = (byCat[it.category] || 0) + 1;
    });

    var totalEl = document.querySelector("[data-whub-total]");
    var folioTotalEl = document.querySelector("[data-whub-folio-total]");
    var folioCatsEl = document.querySelector("[data-whub-folio-cats]");
    var readyCatsEl = document.querySelector("[data-whub-ready-cats]");
    var catsGrid = document.querySelector("[data-whub-cats]");
    var chipsWrap = document.querySelector("[data-whub-chips]");
    var listWrap = document.querySelector("[data-whub-list]");
    var countStatus = document.querySelector("[data-whub-status]");
    var searchInput = document.querySelector("[data-whub-search]");
    var clearBtn = document.querySelector("[data-whub-clear]");

    var readyCats = CATEGORIES.filter(function (c) { return (byCat[c.id] || 0) > 0; }).length;
    if (totalEl) totalEl.textContent = String(items.length);
    if (folioTotalEl) folioTotalEl.textContent = String(items.length);
    if (folioCatsEl) folioCatsEl.textContent = String(CATEGORIES.length);
    if (readyCatsEl) readyCatsEl.textContent = readyCats + " / " + CATEGORIES.length;

    if (catsGrid) {
      catsGrid.innerHTML = "";
      CATEGORIES.forEach(function (cat, idx) {
        var count = byCat[cat.id] || 0;
        var card = document.createElement("a");
        card.className = "whub-cat";
        card.href = cat.href;
        card.style.setProperty("--stagger", String(idx));
        card.innerHTML =
          '<div class="whub-cat__top">' +
            '<span class="whub-cat__num">' + cat.num + '</span>' +
            '<span class="whub-cat__count">' + count + (count === 1 ? " referência" : " referências") + '</span>' +
          '</div>' +
          '<div class="whub-cat__preview" aria-hidden="true">' + (PREVIEWS[cat.id] || "") + '</div>' +
          '<div class="whub-cat__body">' +
            '<h3>' + escapeHtml(cat.title) + '</h3>' +
            '<p>' + escapeHtml(cat.desc) + '</p>' +
          '</div>' +
          '<div class="whub-cat__foot">' +
            '<span>Explorar sala</span>' +
            '<span class="whub-cat__arrow" aria-hidden="true">→</span>' +
          '</div>';

        card.addEventListener("pointermove", function (e) {
          var rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var mx = ((e.clientX - rect.left) / rect.width) * 100;
          var my = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty("--mx", mx.toFixed(1) + "%");
          card.style.setProperty("--my", my.toFixed(1) + "%");
        });

        catsGrid.appendChild(card);
      });
    }

    var activeCat = "all";
    var query = "";

    function renderChips() {
      if (!chipsWrap) return;
      chipsWrap.innerHTML = "";
      var allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "whub-chip";
      allBtn.setAttribute("aria-pressed", activeCat === "all" ? "true" : "false");
      allBtn.textContent = "Todas (" + items.length + ")";
      allBtn.addEventListener("click", function () {
        activeCat = "all";
        renderChips();
        renderList();
      });
      chipsWrap.appendChild(allBtn);

      CATEGORIES.forEach(function (cat) {
        var count = byCat[cat.id] || 0;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "whub-chip";
        btn.setAttribute("aria-pressed", activeCat === cat.id ? "true" : "false");
        btn.textContent = cat.num + " · " + cat.title.split(" ")[0] + " (" + count + ")";
        btn.addEventListener("click", function () {
          activeCat = cat.id;
          renderChips();
          renderList();
        });
        chipsWrap.appendChild(btn);
      });
    }

    function renderList() {
      if (!listWrap) return;
      var q = normalize(query.trim());
      var filtered = items.filter(function (it) {
        if (activeCat !== "all" && it.category !== activeCat) return false;
        if (!q) return true;
        var hay = normalize(
          (it.name || "") + " " +
          (it.code || "") + " " +
          (it.id || "") + " " +
          (it.categoryLabel || "") + " " +
          (it.summary || "") + " " +
          (Array.isArray(it.tags) ? it.tags.join(" ") : "")
        );
        return hay.indexOf(q) !== -1;
      });

      listWrap.innerHTML = "";
      if (!filtered.length) {
        var empty = document.createElement("div");
        empty.className = "whub-empty";
        empty.textContent = "Nenhuma referência de Website encontrada para este filtro.";
        listWrap.appendChild(empty);
      } else {
        filtered.forEach(function (it) {
          var card = document.createElement("article");
          card.className = "whub-item";
          var code = it.number || it.code || it.id;
          var slug = (it.number ? it.number + "-" : "") + it.id;
          card.innerHTML =
            '<div>' +
              '<div class="whub-item__meta">' +
                '<span class="whub-item__code">' + escapeHtml(code) + '</span>' +
                '<span>' + escapeHtml(it.categoryLabel || it.category) + '</span>' +
              '</div>' +
              '<h3>' + escapeHtml(code + " · " + it.name) + '</h3>' +
              '<p>' + escapeHtml(it.summary || "") + '</p>' +
            '</div>' +
            '<div class="whub-item__actions">' +
              '<a class="whub-item__link whub-item__link--primary" href="' + toLocalHref(it.href) + '">Abrir demo →</a>' +
              '<a class="whub-item__link" href="styles/' + escapeHtml(slug) + '.css">CSS</a>' +
              '<a class="whub-item__link" href="scripts/' + escapeHtml(slug) + '.js">JS</a>' +
            '</div>';
          listWrap.appendChild(card);
        });
      }

      if (countStatus) {
        countStatus.textContent = "Exibindo " + filtered.length + " de " + items.length + " referências de Website.";
      }
      if (clearBtn) {
        clearBtn.hidden = !query.trim();
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        query = searchInput.value || "";
        renderList();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", function () {
        query = "";
        searchInput.value = "";
        renderList();
        searchInput.focus();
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
