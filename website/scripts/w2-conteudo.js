/* ============================================================
   ATELIER · WEBSITE · W2 — Apresentação de Conteúdo (7 componentes)
   Cada IIFE respeita estritamente sua cerca [data-pattern="<id>"].
   ============================================================ */

/* --- 06. Editorial & Product Showcases --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="editorial-showcases"]');
  if (!root) return;

  var picks = Array.prototype.slice.call(root.querySelectorAll("[data-es-pick]"));
  var details = Array.prototype.slice.call(root.querySelectorAll("[data-es-detail]"));
  var statusEl = root.querySelector("[data-es-status]");
  if (picks.length === 0) return;

  picks.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-es-pick");
      picks.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      details.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-es-detail") !== id;
      });
      var title = btn.querySelector("strong");
      if (statusEl) {
        statusEl.textContent = "Destaque ativo: " + (title ? title.textContent : id) + ".";
      }
    });
  });
})();

/* --- 07. Team, Stats & Logo Wall --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="team-stats-logos"]');
  if (!root) return;

  var modeBtns = Array.prototype.slice.call(root.querySelectorAll("[data-ts-logo-mode]"));
  var staticBox = root.querySelector("[data-ts-logo-static]");
  var marqueeBox = root.querySelector("[data-ts-logo-marquee]");
  var track = root.querySelector("[data-ts-marquee-track]");
  var pauseBtn = root.querySelector("[data-ts-marquee-pause]");
  var statusEl = root.querySelector("[data-ts-status]");
  if (!staticBox || !marqueeBox || !track) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var paused = reducedMotion;

  function syncPause() {
    track.classList.toggle("is-paused", paused);
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      pauseBtn.textContent = paused ? "Retomar marquee" : "Pausar marquee";
    }
  }

  modeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-ts-logo-mode");
      modeBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var isMarquee = mode === "marquee";
      staticBox.hidden = isMarquee;
      marqueeBox.hidden = !isMarquee;
      if (pauseBtn) pauseBtn.hidden = !isMarquee;
      syncPause();
      if (statusEl) {
        statusEl.textContent = isMarquee
          ? ("Parede de logos em modo marquee" + (paused ? " (pausado)." : " contínuo."))
          : "Parede de logos em modo estático.";
      }
    });
  });

  if (pauseBtn) {
    pauseBtn.addEventListener("click", function () {
      paused = !paused;
      syncPause();
      if (statusEl) {
        statusEl.textContent = paused ? "Marquee de logos pausado." : "Marquee de logos em movimento.";
      }
    });
  }

  syncPause();
})();

/* --- 08. Testimonials & Case Studies --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="testimonials-cases"]');
  if (!root) return;

  var filters = Array.prototype.slice.call(root.querySelectorAll("[data-tc-filter]"));
  var quotes = Array.prototype.slice.call(root.querySelectorAll("[data-tc-role]"));
  var statusEl = root.querySelector("[data-tc-status]");
  if (filters.length === 0) return;

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var role = btn.getAttribute("data-tc-filter") || "all";
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var count = 0;
      quotes.forEach(function (q) {
        var match = role === "all" || q.getAttribute("data-tc-role") === role;
        q.hidden = !match;
        if (match) count += 1;
      });
      if (statusEl) {
        statusEl.textContent = count + (count === 1 ? " depoimento visível" : " depoimentos visíveis") + " · Filtro: " + (role === "all" ? "todos" : role) + ".";
      }
    });
  });
})();

/* --- 09. Timeline Section --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="timeline-section"]');
  if (!root) return;

  var toggles = Array.prototype.slice.call(root.querySelectorAll("[data-tl-toggle]"));
  var steps = Array.prototype.slice.call(root.querySelectorAll("[data-tl-step]"));
  var stepsWrap = root.querySelector("[data-tl-steps]");
  var detailBox = root.querySelector("[data-tl-detail]");
  var statusEl = root.querySelector("[data-tl-status]");

  var milestones = [
    {
      year: "2023 · Fase 1",
      title: "Inventário de padrões reais",
      desc: "Mapeamento dos 40 padrões mais recorrentes em websites institucionais e aplicativos internos, eliminando variações redundantes."
    },
    {
      year: "2024 · Fase 2",
      title: "Isolamento por contrato",
      desc: "Adoção de cercas [data-pattern] e tokens locais com fallback para garantir extração sem efeitos colaterais."
    },
    {
      year: "2025 · Fase 3",
      title: "Validação offline 100% file://",
      desc: "Remoção completa de CDNs, fontes externas e requisições de rede, tornando toda a biblioteca portátil em disco local."
    },
    {
      year: "2026 · Fase 4",
      title: "Catálogo unificado Website + App + Foundation",
      desc: "Busca global instantânea, documentação padronizada em 10 perguntas de reprodução e QA visual em desktop e mobile."
    }
  ];

  toggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var panelId = btn.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) panel.hidden = expanded;
      var title = btn.querySelector("strong");
      if (statusEl) {
        statusEl.textContent = (title ? title.textContent : "Marco") + (expanded ? " recolhido." : " expandido.");
      }
    });
  });

  function selectStep(idx) {
    var safe = ((idx % milestones.length) + milestones.length) % milestones.length;
    steps.forEach(function (s, i) {
      var active = i === safe;
      s.classList.toggle("is-active", active);
      s.setAttribute("aria-pressed", active ? "true" : "false");
    });
    var item = milestones[safe];
    if (detailBox && item) {
      detailBox.innerHTML =
        '<span class="tl-year">' + item.year + "</span>" +
        "<h3>" + item.title + "</h3>" +
        "<p>" + item.desc + "</p>";
    }
    if (statusEl && item) {
      statusEl.textContent = "Marco selecionado: " + item.year + " — " + item.title + ".";
    }
  }

  steps.forEach(function (btn, i) {
    btn.addEventListener("click", function () { selectStep(i); });
  });

  if (stepsWrap) {
    stepsWrap.addEventListener("keydown", function (e) {
      var current = steps.indexOf(document.activeElement);
      if (current === -1) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        var next = (current + 1) % steps.length;
        selectStep(next);
        steps[next].focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        var prev = (current - 1 + steps.length) % steps.length;
        selectStep(prev);
        steps[prev].focus();
      }
    });
  }
})();

/* --- 10. Pricing & Comparison Sections --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="pricing-comparison"]');
  if (!root) return;

  var cycleBtns = Array.prototype.slice.call(root.querySelectorAll("[data-pc-billing]"));
  var prices = Array.prototype.slice.call(root.querySelectorAll("[data-pc-price]"));
  var noteEl = root.querySelector("[data-pc-note]");
  var statusEl = root.querySelector("[data-pc-status]");
  var chooseBtns = Array.prototype.slice.call(root.querySelectorAll("[data-pc-choose]"));
  if (cycleBtns.length === 0) return;

  var currentCycle = "monthly";

  function applyBilling(cycle) {
    currentCycle = cycle === "annual" ? "annual" : "monthly";
    cycleBtns.forEach(function (b) {
      var on = b.getAttribute("data-pc-billing") === currentCycle;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var summary = [];
    prices.forEach(function (el) {
      var val = el.getAttribute(currentCycle === "annual" ? "data-annual" : "data-monthly") || "";
      el.textContent = val;
      summary.push(val);
    });
    if (noteEl) {
      noteEl.textContent = currentCycle === "annual"
        ? "Cobrança anual com 20% de economia"
        : "Cobrança mensal sem fidelidade";
    }
    if (statusEl) {
      statusEl.textContent = "Ciclo " + (currentCycle === "annual" ? "Anual" : "Mensal") + " selecionado · Valores: " + summary.join(", ") + ".";
    }
  }

  cycleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyBilling(btn.getAttribute("data-pc-billing"));
    });
  });

  chooseBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var plan = btn.getAttribute("data-pc-choose") || "Plano";
      if (statusEl) {
        statusEl.textContent = "Plano " + plan + " (" + (currentCycle === "annual" ? "Anual" : "Mensal") + ") selecionado para demonstração.";
      }
    });
  });
})();

/* --- 11. FAQ Section --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="faq-section"]');
  if (!root) return;

  var searchInput = root.querySelector("[data-faq-search]");
  var toggleAllBtn = root.querySelector("[data-faq-toggle-all]");
  var items = Array.prototype.slice.call(root.querySelectorAll("[data-faq-item]"));
  var emptyEl = root.querySelector("[data-faq-empty]");
  var statusEl = root.querySelector("[data-faq-status]");
  if (items.length === 0) return;

  function normalize(str) {
    return (str || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function updateStatus() {
    var visible = items.filter(function (it) { return !it.hidden; });
    var expanded = visible.filter(function (it) {
      var btn = it.querySelector("[data-faq-q]");
      return btn && btn.getAttribute("aria-expanded") === "true";
    });
    if (emptyEl) emptyEl.hidden = visible.length > 0;
    if (toggleAllBtn) {
      var allOpen = visible.length > 0 && expanded.length === visible.length;
      toggleAllBtn.setAttribute("aria-pressed", allOpen ? "true" : "false");
      toggleAllBtn.textContent = allOpen ? "Recolher tudo" : "Expandir tudo";
    }
    if (statusEl) {
      statusEl.textContent = visible.length + (visible.length === 1 ? " pergunta visível" : " perguntas visíveis") + " · " + expanded.length + " expandida" + (expanded.length === 1 ? "." : "s.");
    }
  }

  items.forEach(function (item) {
    var btn = item.querySelector("[data-faq-q]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      var panelId = btn.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      if (panel) panel.hidden = open;
      updateStatus();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", function () {
      var visible = items.filter(function (it) { return !it.hidden; });
      var allOpen = visible.length > 0 && visible.every(function (it) {
        var b = it.querySelector("[data-faq-q]");
        return b && b.getAttribute("aria-expanded") === "true";
      });
      var nextOpen = !allOpen;
      visible.forEach(function (it) {
        var b = it.querySelector("[data-faq-q]");
        if (!b) return;
        var panelId = b.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;
        b.setAttribute("aria-expanded", nextOpen ? "true" : "false");
        if (panel) panel.hidden = !nextOpen;
      });
      updateStatus();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      var q = normalize(searchInput.value.trim());
      items.forEach(function (it) {
        var text = normalize(it.textContent);
        it.hidden = q.length > 0 && text.indexOf(q) === -1;
      });
      updateStatus();
    });
  }

  updateStatus();
})();
