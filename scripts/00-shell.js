/* ============================================================
   00 · Shell (Multi-Segmento)
   Capa do Ateliê. Não é um gesto e não faz parte dos 31 scripts.
   - Trilho lateral (recolhe, busca local, scrollspy, tema escuro)
   - Barra de segmentos com suporte a data-root (100% file://)
   - Filtro por categoria sincronizado entre <section> e trilho
   - Visualização focada/individual de referência (botão Focar + Esc)
   - Tabs de variação acessíveis ([data-variant-tabs])
   - Busca global no Hub via window.ATELIER_CATALOG (sem fetch)
   ============================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var THEME_KEY = "atelier-theme";
  var dataRoot = (body && body.dataset && body.dataset.root) ? body.dataset.root : ".";

  var rail = document.querySelector(".rail");
  var grip = document.querySelector("[data-rail-toggle]");
  var gripText = rail ? rail.querySelector(".rail__grip-text") : null;
  var form = document.querySelector("[data-rail-search]");
  var icon = document.querySelector("[data-rail-search-open]");
  var input = document.querySelector("[data-rail-search-input]");
  var clear = document.querySelector("[data-rail-search-clear]");
  var empty = document.querySelector("[data-rail-empty]");
  var status = document.querySelector("[data-rail-status]");
  var darkButton = document.querySelector("[data-rail-dark]");
  var toTop = document.querySelector("[data-to-top]");
  var links = Array.prototype.slice.call(document.querySelectorAll(".rail ol a[href^='#']"));
  var patternSections = Array.prototype.slice.call(document.querySelectorAll("section.pattern"));

  var activeCategory = "all";
  var focusedSection = null;

  function fold(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  /* Texto comparável da busca: sem acentos, minúsculo e com pontuação (· , & -) trocada por espaço,
     para que o texto copiado pelo botão Copiar ID ("A1-13 Modal open") encontre o item. */
  function searchKey(value) {
    return fold(value).replace(/[^a-z0-9]+/g, " ").trim();
  }

  /* Onde procurar cada item do menu lateral: ID exibido, nome do menu e título completo da seção. */
  function linkSearchText(link) {
    var nameEl = link.querySelector(".rail__name");
    var label = nameEl ? nameEl.dataset.label || "" : link.textContent;
    var idEl = link.querySelector("span:not(.rail__name)");
    var id = idEl ? idEl.textContent : "";
    var title = "";
    var href = link.getAttribute("href") || "";
    if (href.charAt(0) === "#") {
      var sec = document.getElementById(href.slice(1));
      var heading = sec ? sec.querySelector("h1, h2, h3") : null;
      if (heading) title = heading.textContent;
    }
    return searchKey(id + " " + label + " " + title + " " + link.textContent);
  }

  function resolveUrl(rel) {
    if (typeof window.resolveAtelierUrl === "function") {
      return window.resolveAtelierUrl(dataRoot, rel);
    }
    var base = String(dataRoot || ".").replace(/\/+$/, "");
    var clean = String(rel || "").replace(/^\.\//, "").replace(/^\/+/, "");
    return base + "/" + clean;
  }

  /* --- 1. Links dinâmicos via data-root-href e contagens do catálogo --- */
  Array.prototype.slice.call(document.querySelectorAll("[data-root-href]")).forEach(function (el) {
    var rel = el.getAttribute("data-root-href");
    if (rel) el.setAttribute("href", resolveUrl(rel));
  });

  function populateCatalogCounts() {
    if (typeof window.getSegmentCounts !== "function") return;
    var counts = window.getSegmentCounts();
    Array.prototype.slice.call(document.querySelectorAll("[data-catalog-count]")).forEach(function (el) {
      var key = el.getAttribute("data-catalog-count");
      var val = key === "all" ? counts.all : (counts.bySegment[key] || 0);
      var suffix = el.getAttribute("data-count-suffix") || "";
      el.textContent = suffix ? (val + " " + suffix) : String(val);
    });
    Array.prototype.slice.call(document.querySelectorAll("[data-catalog-cat-count]")).forEach(function (el) {
      var spec = el.getAttribute("data-catalog-cat-count") || "";
      var parts = spec.split(":");
      if (parts.length !== 2) return;
      var segMap = counts.byCategory[parts[0]] || {};
      el.textContent = String(segMap[parts[1]] || 0);
    });
  }
  populateCatalogCounts();

  /* --- 2. Trilho lateral (recolher + busca local + filtro de categoria) --- */
  function collapsed() {
    return root.classList.contains("is-rail-collapsed");
  }

  function say(text) {
    if (status) status.textContent = text;
  }

  function setCollapsed(next) {
    var was = collapsed();
    root.classList.toggle("is-rail-collapsed", next);
    if (grip) {
      grip.setAttribute("aria-expanded", next ? "false" : "true");
    }
    if (gripText) gripText.textContent = next ? "Abrir a barra" : "Recolher a barra";
    if (next && !was) closeSearch(true);
  }

  function paintName(nameEl, query) {
    var label = nameEl.dataset.label || "";
    nameEl.textContent = "";
    if (!query) {
      nameEl.textContent = label;
      return;
    }
    var folded = fold(label);
    var at = folded.indexOf(query);
    if (at < 0) at = folded.indexOf(searchKey(query));
    if (at < 0 || folded.length !== label.length) {
      nameEl.textContent = label;
      return;
    }
    nameEl.appendChild(document.createTextNode(label.slice(0, at)));
    var mark = document.createElement("mark");
    mark.textContent = label.slice(at, at + query.length);
    nameEl.appendChild(mark);
    nameEl.appendChild(document.createTextNode(label.slice(at + query.length)));
  }

  function visibleLinks() {
    return links.filter(function (link) {
      var item = link.closest("li");
      return item && !item.hidden;
    });
  }

  function clearHit() {
    links.forEach(function (link) { link.classList.remove("is-hit"); });
  }

  function getLinkCategory(link) {
    var item = link.closest("li");
    if (item && item.dataset && item.dataset.category) return item.dataset.category;
    var href = link.getAttribute("href") || "";
    if (href.charAt(0) === "#") {
      var sec = document.getElementById(href.slice(1));
      if (sec && sec.dataset && sec.dataset.category) return sec.dataset.category;
    }
    return "";
  }

  function filter() {
    var query = input ? searchKey(input.value) : "";
    var terms = query ? query.split(" ") : [];
    var count = 0;
    links.forEach(function (link) {
      var nameEl = link.querySelector(".rail__name");
      var cat = getLinkCategory(link);
      var catOk = activeCategory === "all" || !cat || cat === activeCategory;
      var haystack = terms.length ? linkSearchText(link) : "";
      var textOk = terms.every(function (term) { return haystack.indexOf(term) !== -1; });
      var match = catOk && textOk;
      var item = link.closest("li");
      if (item) item.hidden = !match;
      if (match) count += 1;
      if (nameEl) paintName(nameEl, query);
    });
    clearHit();
    if (empty) empty.hidden = count !== 0;
    if (clear) clear.hidden = !form || !form.classList.contains("is-open") || !query;
    if (!form || !form.classList.contains("is-open")) return;
    if (!query) say(count + (count === 1 ? " item visível. Digite para filtrar." : " itens visíveis. Digite para filtrar."));
    else if (!count) say("Nenhum item com esse nome.");
    else say(count + (count > 1 ? " itens encontrados." : " item encontrado."));
  }

  function openSearch() {
    if (!form || !icon || !input) return;
    if (collapsed()) setCollapsed(false);
    form.classList.add("is-open");
    icon.setAttribute("aria-expanded", "true");
    icon.setAttribute("aria-label", "Recolher busca");
    input.tabIndex = 0;
    filter();
    input.focus();
  }

  function closeSearch(andClear) {
    if (andClear && input && input.value) {
      input.value = "";
      filter();
    }
    if (!form || !form.classList.contains("is-open")) return;
    form.classList.remove("is-open");
    if (icon) {
      icon.setAttribute("aria-expanded", "false");
      icon.setAttribute("aria-label", "Abrir busca");
    }
    if (input) input.tabIndex = -1;
    if (clear) clear.hidden = true;
    clearHit();
    say("A busca está recolhida.");
  }

  function wipeSearch() {
    if (!input) return;
    input.value = "";
    filter();
    input.focus();
  }

  function choose(link) {
    if (!link) return;
    var href = link.getAttribute("href");
    closeSearch(true);
    if (focusedSection) exitFocusMode(false);
    if (href) window.location.hash = href;
  }

  function moveHit(step) {
    var shown = visibleLinks();
    if (!shown.length) return;
    var index = -1;
    shown.forEach(function (link, i) {
      if (link.classList.contains("is-hit")) index = i;
    });
    index = step < 0 && index < 0 ? shown.length - 1 : (index + step + shown.length) % shown.length;
    clearHit();
    shown[index].classList.add("is-hit");
    var list = shown[index].closest("ol");
    if (!list) return;
    var listRect = list.getBoundingClientRect();
    var linkRect = shown[index].getBoundingClientRect();
    if (linkRect.top < listRect.top || linkRect.bottom > listRect.bottom) {
      list.scrollTop += linkRect.top - listRect.top - (list.clientHeight - linkRect.height) / 2;
    }
  }

  if (grip) {
    grip.addEventListener("click", function () { setCollapsed(!collapsed()); });
  }

  if (icon) {
    icon.addEventListener("click", function () {
      if (form && form.classList.contains("is-open")) closeSearch(false);
      else openSearch();
    });
  }

  if (form) {
    form.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (input && input.value) {
        wipeSearch();
        return;
      }
      closeSearch(false);
      if (icon) icon.focus();
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var shown = visibleLinks();
      var chosen = null;
      shown.forEach(function (link) {
        if (!chosen && link.classList.contains("is-hit")) chosen = link;
      });
      choose(chosen || shown[0]);
    });
  }

  if (clear) {
    clear.addEventListener("click", wipeSearch);
  }

  if (input) {
    input.addEventListener("input", filter);
    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveHit(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        moveHit(-1);
      }
    });
  }

  document.addEventListener("pointerdown", function (event) {
    if (!form || !form.classList.contains("is-open")) return;
    if (form.contains(event.target)) return;
    if (input && input.value.trim()) return;
    closeSearch(false);
  });

  setCollapsed(collapsed());

  /* --- 3. Tema claro/escuro sincronizado com gesto A1-19 (dark-wipe) --- */
  function themeDark() {
    return root.classList.contains("is-dark");
  }

  function rememberTheme() {
    var theme = themeDark() ? "dark" : "light";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (err) {}
    /* window.name acompanha a aba ao trocar de página, mesmo quando o
       navegador separa o localStorage de cada arquivo aberto por file://. */
    try {
      var name = window.name || "";
      var entry = THEME_KEY + "=" + theme;
      if (/(?:^|\|)atelier-theme=(?:dark|light)(?:\||$)/.test(name)) {
        window.name = name.replace(/atelier-theme=(?:dark|light)/, entry);
      } else {
        window.name = name ? name + "|" + entry : entry;
      }
    } catch (err) {}
  }

  function syncThemeButton() {
    if (!darkButton) return;
    var dark = themeDark();
    darkButton.setAttribute("aria-pressed", dark ? "true" : "false");
    darkButton.setAttribute("aria-label", dark ? "Usar tema claro" : "Usar tema escuro");
  }

  function applyTheme() {
    root.classList.toggle("is-dark");
    syncThemeButton();
    rememberTheme();
  }

  if (darkButton) {
    darkButton.addEventListener("click", function () {
      if (reduce.matches || typeof document.startViewTransition !== "function") {
        applyTheme();
        return;
      }
      root.style.setProperty("--dk-x", window.innerWidth / 2 + "px");
      root.style.setProperty("--dk-y", window.innerHeight / 2 + "px");
      try {
        document.startViewTransition(applyTheme);
      } catch (err) {
        applyTheme();
      }
    });
  }

  new MutationObserver(function () {
    syncThemeButton();
    rememberTheme();
  }).observe(root, { attributes: true, attributeFilter: ["class"] });
  syncThemeButton();
  rememberTheme();

  /* Ao voltar para uma página guardada pelo navegador, reaplica a preferência
     que veio com a aba. */
  window.addEventListener("pageshow", function (event) {
    if (!event.persisted) return;
    try {
      var carried = /(?:^|\|)atelier-theme=(dark|light)(?:\||$)/.exec(window.name || "");
      if (carried) root.classList.toggle("is-dark", carried[1] === "dark");
    } catch (err) {}
    syncThemeButton();
  });

  /* --- 4. Botão voltar ao topo --- */
  function syncTop() {
    if (!toTop) return;
    var on = window.scrollY > 480;
    toTop.classList.toggle("is-on", on);
    toTop.setAttribute("aria-hidden", on ? "false" : "true");
    if (on) toTop.removeAttribute("tabindex");
    else toTop.tabIndex = -1;
  }

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo(0, 0);
    });
    window.addEventListener("scroll", syncTop, { passive: true });
    syncTop();
  }

  /* --- 5. Filtro por categoria (chips) --- */
  var catChips = Array.prototype.slice.call(document.querySelectorAll("[data-cat-filter]"));
  var catStatus = document.querySelector("[data-cat-status]");

  function applyCategoryFilter(category) {
    activeCategory = category || "all";
    var visibleCount = 0;
    patternSections.forEach(function (sec) {
      var cat = sec.dataset.category || "";
      var show = activeCategory === "all" || cat === activeCategory;
      sec.hidden = !show;
      if (show) visibleCount += 1;
    });
    catChips.forEach(function (chip) {
      var isOn = chip.getAttribute("data-cat-filter") === activeCategory;
      chip.setAttribute("aria-pressed", isOn ? "true" : "false");
    });
    filter();
    if (catStatus) {
      catStatus.textContent = activeCategory === "all"
        ? ("Mostrando todas as " + visibleCount + " referências.")
        : ("Filtro " + activeCategory + ": " + visibleCount + (visibleCount === 1 ? " referência." : " referências."));
    }
    requestUpdate();
  }

  if (catChips.length) {
    catChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        if (focusedSection) exitFocusMode(false);
        applyCategoryFilter(chip.getAttribute("data-cat-filter") || "all");
      });
    });
  }

  /* --- 6. Visualização focada/individual de referência --- */
  var focusBanner = document.querySelector("[data-focus-banner]");
  var focusBannerName = document.querySelector("[data-focus-name]");
  var focusExitBtn = document.querySelector("[data-focus-exit]");

  function enterFocusMode(section) {
    if (!section) return;
    if (focusedSection === section) {
      exitFocusMode(true);
      return;
    }
    if (focusedSection) {
      focusedSection.classList.remove("is-focused");
      var prevBtn = focusedSection.querySelector("[data-pattern-focus]");
      if (prevBtn) {
        prevBtn.setAttribute("aria-pressed", "false");
        prevBtn.textContent = "Focar";
      }
    }
    // Se a categoria ativa escondia a seção, restaura todas
    if (section.hidden) {
      applyCategoryFilter("all");
    }
    focusedSection = section;
    section.classList.add("is-focused");
    root.classList.add("is-pattern-focused");
    var btn = section.querySelector("[data-pattern-focus]");
    if (btn) {
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "Sair do foco";
    }
    if (focusBanner) {
      var titleEl = section.querySelector("h2");
      if (focusBannerName && titleEl) focusBannerName.textContent = titleEl.textContent;
      focusBanner.hidden = false;
    }
    window.scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" });
  }

  function exitFocusMode(scrollBack) {
    if (!focusedSection) return;
    var last = focusedSection;
    last.classList.remove("is-focused");
    var btn = last.querySelector("[data-pattern-focus]");
    if (btn) {
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "Focar";
    }
    focusedSection = null;
    root.classList.remove("is-pattern-focused");
    if (focusBanner) focusBanner.hidden = true;
    if (scrollBack) {
      last.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
    }
    requestUpdate();
  }

  Array.prototype.slice.call(document.querySelectorAll("[data-pattern-focus]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sec = btn.closest("section.pattern");
      if (sec) enterFocusMode(sec);
    });
  });

  if (focusExitBtn) {
    focusExitBtn.addEventListener("click", function () {
      exitFocusMode(true);
    });
  }

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      if (focusedSection) exitFocusMode(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !focusedSection) return;
    var active = document.activeElement;
    if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.isContentEditable)) {
      return;
    }
    // Não intercepta se algum diálogo/modal interno estiver aberto
    if (document.querySelector("dialog[open], .mo-dialog.is-open, [aria-modal='true']:not([hidden])")) {
      return;
    }
    exitFocusMode(true);
  });

  /* --- 7. Tabs de variação ([data-variant-tabs]) --- */
  Array.prototype.slice.call(document.querySelectorAll("[data-variant-tabs]")).forEach(function (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"][data-variant-target]'));
    if (!tabs.length) return;
    var scope = tablist.closest(".pattern__stage") || tablist.parentElement || document;
    var panels = Array.prototype.slice.call(scope.querySelectorAll("[data-variant-panel]"));

    function activate(tab, shouldFocus) {
      var target = tab.getAttribute("data-variant-target");
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (panel) {
        var match = panel.getAttribute("data-variant-panel") === target;
        panel.hidden = !match;
        panel.classList.remove("is-entering");
        if (match && !reduce.matches) {
          void panel.offsetWidth;
          panel.classList.add("is-entering");
        }
      });
      if (shouldFocus) tab.focus();
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () { activate(tab, false); });
      tab.addEventListener("keydown", function (event) {
        var next = -1;
        if (event.key === "ArrowRight") next = (idx + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        if (next >= 0) {
          event.preventDefault();
          activate(tabs[next], true);
        }
      });
    });
  });

  /* --- 8. Busca global no Hub ([data-global-search]) --- */
  var gSearch = document.querySelector("[data-global-search]");
  if (gSearch && typeof window.searchAtelierCatalog === "function") {
    var gInput = gSearch.querySelector("[data-global-search-input]");
    var gClear = gSearch.querySelector("[data-global-search-clear]");
    var gResults = gSearch.querySelector("[data-global-search-results]");
    var gMeta = gSearch.querySelector("[data-global-search-meta]");
    var gFilters = Array.prototype.slice.call(gSearch.querySelectorAll("[data-global-search-segment]"));
    var gSegment = "all";

    function segmentName(segId) {
      if (segId === "application") return "Application";
      if (segId === "website") return "Website";
      if (segId === "foundation") return "Foundation";
      return segId;
    }

    function renderGlobalResults() {
      var q = gInput ? gInput.value.trim() : "";
      if (gClear) gClear.hidden = !q;

      var items = window.searchAtelierCatalog(q, gSegment);
      if (!gResults) return;
      gResults.textContent = "";

      if (!q && gSegment === "all") {
        gResults.hidden = true;
        if (gMeta) {
          gMeta.textContent = items.length + " referências indexadas. Digite um nome, número, categoria ou palavra-chave (ex.: modal, 19, formulário, swipe).";
        }
        return;
      }

      if (!items.length) {
        gResults.hidden = true;
        if (gMeta) {
          gMeta.textContent = "Nenhuma referência encontrada para essa busca.";
        }
        return;
      }

      gResults.hidden = false;
      var shown = items.slice(0, 18);
      if (gMeta) {
        gMeta.textContent = items.length === 1
          ? "1 referência encontrada."
          : (items.length + " referências encontradas" + (items.length > shown.length ? " (mostrando as " + shown.length + " primeiras)." : "."));
      }

      shown.forEach(function (item, idx) {
        var li = document.createElement("li");
        li.className = "global-search__item";
        li.style.setProperty("--i", String(Math.min(idx, 10)));

        var a = document.createElement("a");
        a.href = resolveUrl(item.href);

        var top = document.createElement("div");
        top.className = "global-search__item-top";

        var num = document.createElement("span");
        num.className = "global-search__num";
        num.textContent = item.number ? ("#" + item.number) : item.id;
        top.appendChild(num);

        var badges = document.createElement("span");
        badges.className = "global-search__badges";

        var bSeg = document.createElement("span");
        bSeg.className = "global-search__badge";
        bSeg.textContent = segmentName(item.segment);
        badges.appendChild(bSeg);

        var bCat = document.createElement("span");
        bCat.className = "global-search__badge";
        bCat.textContent = item.categoryLabel || item.category;
        badges.appendChild(bCat);

        top.appendChild(badges);
        a.appendChild(top);

        var name = document.createElement("span");
        name.className = "global-search__name";
        name.textContent = item.name;
        a.appendChild(name);

        var summary = document.createElement("p");
        summary.className = "global-search__summary";
        summary.textContent = item.summary || "";
        a.appendChild(summary);

        li.appendChild(a);
        gResults.appendChild(li);
      });
    }

    if (gInput) {
      gInput.addEventListener("input", renderGlobalResults);
      gInput.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && gInput.value) {
          event.preventDefault();
          gInput.value = "";
          renderGlobalResults();
        }
      });
    }

    if (gClear) {
      gClear.addEventListener("click", function () {
        if (gInput) {
          gInput.value = "";
          gInput.focus();
        }
        renderGlobalResults();
      });
    }

    gFilters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        gSegment = btn.getAttribute("data-global-search-segment") || "all";
        gFilters.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderGlobalResults();
      });
    });

    renderGlobalResults();
  }


  /* --- 8b. Pílula deslizante suave na barra de segmentos (.seg-bar__nav) --- */
  var segNav = document.querySelector(".seg-bar__nav");
  if (segNav) {
    var segLinks = Array.prototype.slice.call(segNav.querySelectorAll(".seg-bar__link"));
    var segActive = segNav.querySelector('.seg-bar__link[aria-current="page"]');
    if (segLinks.length > 1) {
      var pill = document.createElement("span");
      pill.className = "seg-bar__pill";
      pill.setAttribute("aria-hidden", "true");
      segNav.insertBefore(pill, segNav.firstChild);

      function movePill(el, show) {
        if (!el || !show) {
          pill.style.opacity = "0";
          return;
        }
        var navRect = segNav.getBoundingClientRect();
        var rect = el.getBoundingClientRect();
        pill.style.width = rect.width.toFixed(1) + "px";
        pill.style.height = rect.height.toFixed(1) + "px";
        pill.style.transform =
          "translate3d(" + (rect.left - navRect.left).toFixed(1) + "px, " +
          (rect.top - navRect.top).toFixed(1) + "px, 0)";
        pill.style.opacity = "1";
      }

      segLinks.forEach(function (link) {
        link.addEventListener("mouseenter", function () {
          if (link !== segActive) movePill(link, true);
          else movePill(null, false);
        });
        link.addEventListener("focus", function () {
          if (link !== segActive) movePill(link, true);
        });
      });

      segNav.addEventListener("mouseleave", function () {
        movePill(null, false);
      });
      segNav.addEventListener("focusout", function () {
        movePill(null, false);
      });
    }
  }

  /* --- 9. Scrollspy do trilho --- */
  var sections = links.map(function (link) {
    return {
      link: link,
      section: document.getElementById(link.getAttribute("href").slice(1))
    };
  }).filter(function (item) {
    return item.section;
  });

  var scheduled = false;
  var currentId = "";

  function nudge(link) {
    var list = link.closest("ol");
    if (!list) return;
    var listRect = list.getBoundingClientRect();
    var linkRect = link.getBoundingClientRect();
    var delta = linkRect.top - listRect.top - (list.clientHeight - linkRect.height) / 2;
    list.scrollTo({ top: Math.max(0, list.scrollTop + delta), behavior: reduce.matches ? "auto" : "smooth" });
  }

  function update() {
    if (!sections.length) return;
    var activeList = sections.filter(function (item) { return !item.section.hidden; });
    if (!activeList.length) return;

    var mark = window.innerHeight * 0.3;
    var current = activeList[0];
    activeList.forEach(function (item) {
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

  function requestUpdate() {
    if (!sections.length || scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      update();
    });
  }

  if (sections.length) {
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();
  }
})();
