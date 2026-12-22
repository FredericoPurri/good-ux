/* ============================================================
   W1-02 · Mega Menu & Navigation Variations
   ID: W1-02 (mega-menu) | Segmento: Website (Navegação)
   Arquivos: website/scripts/W1-02-mega-menu.js · website/styles/W1-02-mega-menu.css
   HTML: website/navegacao.html#mega-menu ([data-pattern="mega-menu"])
   ------------------------------------------------------------
   O que faz:      Painel multi-coluna categorizado com ícones SVG inline, destaque lateral,
     navegação completa por teclado e dropdown simples.
   Comportamento:  - Funcionamento: O script registra clique e teclado nos gatilhos,
     setas/Escape dentro dos painéis e clique fora em `document` para fechar qualquer painel
     aberto. - Estados: Todos fechados (`aria-expanded="false"`, painéis `hidden`,
     placeholder visível); um painel aberto (`aria-expanded="true"`, painel sem `hidden`,
     placeholder oculto). -…
   Acessibilidade: - Desktop: 3 colunas (2 listas + destaque lateral de `200px`). - Tablet:
     Mantém 3 colunas enquanto houver largura suficiente. - Mobile: Em `<= 720px`,
     `.mm-panel` colapsa para `grid-template-columns: 1fr` empilhando colunas e destaque. -
     Alterações de estrutura: Grid passa de 3…
   ============================================================ */
/* --- 02. Mega Menu --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="mega-menu"]');
  if (!root) return;

  var shell = root.querySelector("[data-mm-shell]");
  var panel = root.querySelector("[data-mm-panel]");
  var triggers = Array.prototype.slice.call(root.querySelectorAll("[data-mm-trigger]"));
  var col1Title = root.querySelector("[data-mm-col1-title]");
  var col2Title = root.querySelector("[data-mm-col2-title]");
  var col1 = root.querySelector("[data-mm-col1]");
  var col2 = root.querySelector("[data-mm-col2]");
  var art = root.querySelector("[data-mm-art]");
  var tag = root.querySelector("[data-mm-tag]");
  var ftitle = root.querySelector("[data-mm-ftitle]");
  var fdesc = root.querySelector("[data-mm-fdesc]");
  var flink = root.querySelector("[data-mm-flink]");
  var status = root.querySelector("[data-mm-status]");

  var icons = {
    vase: '<svg viewBox="0 0 20 20" width="16" height="16" fill="none"><path d="M7 3h6l-1 4c2 1.8 3 4 2.5 7-.4 2-1.8 3-4.5 3s-4.1-1-4.5-3C5 11 6 8.8 8 7L7 3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    lamp: '<svg viewBox="0 0 20 20" width="16" height="16" fill="none"><path d="M6 10l2-6h4l2 6H6zM10 10v6M7 16h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    book: '<svg viewBox="0 0 20 20" width="16" height="16" fill="none"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H16v14H6.5A2.5 2.5 0 0 0 4 18V4.5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    spark: '<svg viewBox="0 0 20 20" width="16" height="16" fill="none"><path d="M10 2.5l1.8 5.2L17 9.5l-5.2 1.8L10 16.5l-1.8-5.2L3 9.5l5.2-1.8L10 2.5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    grid: '<svg viewBox="0 0 20 20" width="16" height="16" fill="none"><rect x="3" y="3" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="3" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5"/><rect x="3" y="11" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="11" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5"/></svg>'
  };

  var data = {
    colecoes: {
      c1Title: "Séries de mesa",
      c1: [
        { ico: "vase", title: "Cerâmica Mineral", desc: "Argila terracota e esmalte acetinado em pequenas fornadas." },
        { ico: "lamp", title: "Luminárias de Linho", desc: "Luz quente filtrada em tramas naturais tecidas à mão." },
        { ico: "spark", title: "Edições Numeradas", desc: "Peças assinadas em tiragem máxima de 40 unidades." }
      ],
      c2Title: "Por ambiente",
      c2: [
        { ico: "grid", title: "Sala de jantar", desc: "Tigelas, jarras e travessas para mesas longas." },
        { ico: "book", title: "Estúdio & leitura", desc: "Bandejas, apoios de livro e abajures de bancada." }
      ],
      feature: {
        tag: "Série Outono · 2026",
        title: "Caderno de Luz & Barro",
        desc: "Fotografias em luz natural das 18 peças criadas nesta temporada.",
        cta: "Explorar série",
        svg: '<svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="mmG1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#29211d"/><stop offset="55%" stop-color="#6e3626"/><stop offset="100%" stop-color="#c9724e"/></linearGradient></defs><rect width="320" height="140" fill="url(#mmG1)"/><circle cx="240" cy="48" r="34" fill="#ffe0bc" opacity="0.82"/><path d="M0 112 Q95 72 195 96 T320 82 L320 140 L0 140 Z" fill="#1c1714" opacity="0.68"/><path d="M56 140 L56 76 A36 36 0 0 1 128 76 L128 140 Z" fill="#f3eee6" opacity="0.16"/></svg>'
      }
    },
    oficina: {
      c1Title: "Processos vivos",
      c1: [
        { ico: "spark", title: "Forno a gás 1280°C", desc: "Curvas longas de redução que revelam manchas orgânicas." },
        { ico: "grid", title: "Biblioteca de esmaltes", desc: "Mais de 90 receitas minerais testadas com cinza de madeira." },
        { ico: "vase", title: "Torno & modelagem", desc: "Espessuras equilibradas para uso diário sem perder leveza." }
      ],
      c2Title: "Visitas & cursos",
      c2: [
        { ico: "book", title: "Visitas guiadas", desc: "Sextas e sábados com café passado na bancada do ateliê." },
        { ico: "lamp", title: "Projetos sob medida", desc: "Encomendas para restaurantes, hotéis e arquitetos." }
      ],
      feature: {
        tag: "Ateliê Aberto",
        title: "Um sábado dentro do forno",
        desc: "Acompanhe a abertura da fornada e leve uma amostra de argila.",
        cta: "Reservar vaga",
        svg: '<svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="mmG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#173832"/><stop offset="60%" stop-color="#28594f"/><stop offset="100%" stop-color="#87b2a3"/></linearGradient></defs><rect width="320" height="140" fill="url(#mmG2)"/><circle cx="88" cy="52" r="28" fill="#f5e6cf" opacity="0.72"/><rect x="150" y="28" width="128" height="84" rx="14" fill="#102521" opacity="0.45"/><path d="M170 92 Q214 48 258 92" stroke="#f5e6cf" stroke-width="2" fill="none" opacity="0.65"/></svg>'
      }
    },
    revista: {
      c1Title: "Ensaios recentes",
      c1: [
        { ico: "book", title: "Proporção & silêncio", desc: "Como espaços vazios amplificam a leitura em tela e papel." },
        { ico: "spark", title: "Matéria que envelhece bem", desc: "Linho cru, cobre sem verniz e cerâmica de uso cotidiano." },
        { ico: "lamp", title: "Luz quente às 17h", desc: "Estudo fotográfico da incidência solar nos pátios mineiros." }
      ],
      c2Title: "Arquivo",
      c2: [
        { ico: "grid", title: "Todas as 14 edições", desc: "Índice completo em formato digital e caderno impresso." },
        { ico: "vase", title: "Entrevistas", desc: "Conversas longas com ceramistas, tipógrafos e marceneiros." }
      ],
      feature: {
        tag: "Edição 14 · Impressa",
        title: "Caderno de Tipografia Tátil",
        desc: "96 páginas em papel algodão 120g com costura aparente.",
        cta: "Folhear edição",
        svg: '<svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="mmG3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2c2420"/><stop offset="55%" stop-color="#4e3d35"/><stop offset="100%" stop-color="#a86a4c"/></linearGradient></defs><rect width="320" height="140" fill="url(#mmG3)"/><rect x="34" y="22" width="110" height="96" rx="8" fill="#f3eee6" opacity="0.9"/><rect x="150" y="22" width="110" height="96" rx="8" fill="#e6ded2" opacity="0.82"/><line x1="52" y1="48" x2="124" y2="48" stroke="#c24b32" stroke-width="3"/><line x1="52" y1="64" x2="112" y2="64" stroke="#1c1714" stroke-width="2" opacity="0.4"/><circle cx="205" cy="70" r="24" fill="#c24b32" opacity="0.72"/></svg>'
      }
    }
  };

  var currentKey = null;
  var swapTimer = null;

  function renderItems(container, list) {
    container.innerHTML = list.map(function (item) {
      return (
        '<a href="#mega-menu" class="mm-item">' +
          '<span class="mm-item-ico" aria-hidden="true">' + (icons[item.ico] || icons.spark) + '</span>' +
          '<span class="mm-item-copy">' +
            '<span class="mm-item-top"><strong>' + item.title + '</strong><span class="mm-item-arrow" aria-hidden="true">→</span></span>' +
            '<small>' + item.desc + '</small>' +
          '</span>' +
        '</a>'
      );
    }).join("");
  }

  function populate(key) {
    var d = data[key];
    if (!d) return;
    col1Title.textContent = d.c1Title;
    col2Title.textContent = d.c2Title;
    renderItems(col1, d.c1);
    renderItems(col2, d.c2);
    art.innerHTML = d.feature.svg;
    tag.textContent = d.feature.tag;
    ftitle.textContent = d.feature.title;
    fdesc.textContent = d.feature.desc;
    flink.querySelector("span").textContent = d.feature.cta;
  }

  function setOriginFromTrigger(btn) {
    if (!shell || !btn) return;
    var sRect = shell.getBoundingClientRect();
    var bRect = btn.getBoundingClientRect();
    var pct = ((bRect.left + bRect.width / 2 - sRect.left) / Math.max(1, sRect.width)) * 100;
    root.style.setProperty("--mm-origin-x", Math.max(12, Math.min(88, pct)).toFixed(1) + "%");
  }

  function openMenu(key, btn) {
    var wasOpen = panel.classList.contains("is-open");
    setOriginFromTrigger(btn);
    triggers.forEach(function (t) {
      var active = t.getAttribute("data-mm-trigger") === key;
      t.setAttribute("aria-expanded", active ? "true" : "false");
    });

    if (wasOpen && currentKey !== key) {
      panel.classList.add("is-swapping");
      if (swapTimer) clearTimeout(swapTimer);
      swapTimer = setTimeout(function () {
        populate(key);
        panel.classList.remove("is-swapping");
      }, 110);
    } else {
      populate(key);
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
    }

    currentKey = key;
    if (status) status.textContent = "Mega menu aberto em: " + (btn.textContent || "").trim() + ".";
  }

  function closeMenu() {
    currentKey = null;
    triggers.forEach(function (t) { t.setAttribute("aria-expanded", "false"); });
    panel.classList.remove("is-open", "is-swapping");
    panel.setAttribute("aria-hidden", "true");
    if (status) status.textContent = "Mega menu recolhido.";
  }

  triggers.forEach(function (btn, idx) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-mm-trigger");
      if (currentKey === key) {
        closeMenu();
      } else {
        openMenu(key, btn);
      }
    });
    btn.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        var next = triggers[(idx + 1) % triggers.length];
        next.focus();
        if (currentKey) openMenu(next.getAttribute("data-mm-trigger"), next);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        var prev = triggers[(idx - 1 + triggers.length) % triggers.length];
        prev.focus();
        if (currentKey) openMenu(prev.getAttribute("data-mm-trigger"), prev);
      } else if (event.key === "Escape") {
        closeMenu();
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && currentKey) closeMenu();
  });

  root.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (link) {
      event.preventDefault();
      if (status) status.textContent = "Item selecionado no mega menu: " + (link.textContent || "").trim().replace(/→/g, "").trim() + ".";
    }
  });
})();

/* --- Botão Copiar ID e título (mega-menu) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="mega-menu"]');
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
