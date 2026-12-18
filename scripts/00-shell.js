/* ============================================================
   00 · Shell
   Capa. Não é um gesto e não exporta função.
   O trilho fica fora do miolo: recolhe, a busca filtra
   a lista, o X limpa o texto, e o escuro fica gravado.
   O botão de subir
   também mora aqui. Os gestos não dependem deste arquivo.
   ============================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var THEME_KEY = "atelier-theme";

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

  function fold(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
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

  function filter() {
    if (!input) return;
    var query = fold(input.value.trim());
    var count = 0;
    links.forEach(function (link) {
      var nameEl = link.querySelector(".rail__name");
      var label = nameEl ? nameEl.dataset.label || "" : link.textContent;
      var match = !query || fold(label).indexOf(query) !== -1;
      var item = link.closest("li");
      if (item) item.hidden = !match;
      if (match) count += 1;
      if (nameEl) paintName(nameEl, query);
    });
    clearHit();
    if (empty) empty.hidden = count !== 0;
    if (clear) clear.hidden = !form || !form.classList.contains("is-open") || !query;
    if (!form || !form.classList.contains("is-open")) return;
    if (!query) say(links.length + " gestos. Digite para filtrar.");
    else if (!count) say("Nenhum gesto com esse nome.");
    else say(count + (count > 1 ? " gestos encontrados." : " gesto encontrado."));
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

  function themeDark() {
    return root.classList.contains("is-dark");
  }

  function rememberTheme() {
    try {
      localStorage.setItem(THEME_KEY, themeDark() ? "dark" : "light");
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

  var sections = links.map(function (link) {
    return {
      link: link,
      section: document.getElementById(link.getAttribute("href").slice(1))
    };
  }).filter(function (item) {
    return item.section;
  });

  if (!sections.length) return;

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
