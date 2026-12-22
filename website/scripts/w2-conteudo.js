/* ============================================================
   ATELIER · WEBSITE · W2 — Apresentação de Conteúdo (Craft P3)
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
        var match = panel.getAttribute("data-es-detail") === id;
        panel.hidden = !match;
        if (match) {
          panel.classList.remove("is-entering");
          void panel.offsetWidth;
          panel.classList.add("is-entering");
        }
      });
      var title = btn.querySelector("strong");
      if (statusEl) {
        statusEl.textContent = "Destaque ativo: " + (title ? title.textContent : id) + ".";
      }
    });
  });
})();

/* --- 07. Team, Stats & Logo Wall (Count-up + Marquee) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="team-stats-logos"]');
  if (!root) return;

  var modeBtns = Array.prototype.slice.call(root.querySelectorAll("[data-ts-logo-mode]"));
  var staticBox = root.querySelector("[data-ts-logo-static]");
  var marqueeBox = root.querySelector("[data-ts-logo-marquee]");
  var track = root.querySelector("[data-ts-marquee-track]");
  var pauseBtn = root.querySelector("[data-ts-marquee-pause]");
  var replayBtn = root.querySelector("[data-ts-replay]");
  var counters = Array.prototype.slice.call(root.querySelectorAll("[data-ts-count]"));
  var teamTab = root.querySelector('[data-variant-target="ts-team"]');
  var statusEl = root.querySelector("[data-ts-status]");

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var paused = reducedMotion;
  var animIds = [];

  function runCountUp() {
    animIds.forEach(function (id) { window.cancelAnimationFrame(id); });
    animIds = [];

    counters.forEach(function (el) {
      var target = parseInt(el.getAttribute("data-ts-count"), 10);
      var suffix = el.getAttribute("data-ts-suffix") || "";
      if (isNaN(target)) return;

      if (reducedMotion || target === 0) {
        el.textContent = target + suffix;
        return;
      }

      var duration = 900;
      var start = performance.now();
      el.textContent = "0" + suffix;

      function tick(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        var current = Math.round(eased * target);
        el.textContent = current + suffix;
        if (progress < 1) {
          animIds.push(window.requestAnimationFrame(tick));
        }
      }

      animIds.push(window.requestAnimationFrame(tick));
    });

    if (statusEl) {
      statusEl.textContent = "Estatísticas atualizadas: 48+ contratos, 0 ms de build, 100% offline.";
    }
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", runCountUp);
  }
  if (teamTab) {
    teamTab.addEventListener("click", function () {
      window.setTimeout(runCountUp, 40);
    });
  }

  function syncPause() {
    if (!track) return;
    track.classList.toggle("is-paused", paused);
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      pauseBtn.textContent = paused ? "Retomar marquee" : "Pausar marquee";
    }
  }

  if (staticBox && marqueeBox && track) {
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
  }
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
        if (match) {
          q.classList.remove("is-entering");
          q.style.animationDelay = (count * 45) + "ms";
          void q.offsetWidth;
          q.classList.add("is-entering");
          count += 1;
        }
      });
      if (statusEl) {
        statusEl.textContent = count + (count === 1 ? " depoimento visível" : " depoimentos visíveis") + " · Filtro: " + (role === "all" ? "todos" : role) + ".";
      }
    });
  });
})();

/* --- 09. Timeline Section (Linha Progressiva Vertical & Horizontal) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="timeline-section"]');
  if (!root) return;

  var vList = root.querySelector("[data-tl-vlist]");
  var vItems = Array.prototype.slice.call(root.querySelectorAll(".tl-item"));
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

  function updateVerticalProgress() {
    if (!vList || vItems.length === 0) return;
    var highestOpen = 0;
    vItems.forEach(function (item, i) {
      var btn = item.querySelector("[data-tl-toggle]");
      var isOpen = btn && btn.getAttribute("aria-expanded") === "true";
      item.classList.toggle("is-open", isOpen);
      if (isOpen) highestOpen = i;
    });
    vItems.forEach(function (item, i) {
      item.classList.toggle("is-passed", i <= highestOpen);
    });
    var ratio = vItems.length > 1 ? highestOpen / (vItems.length - 1) : 1;
    vList.style.setProperty("--tl-vprogress-num", String(Math.max(0.08, ratio)));
  }

  toggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var panelId = btn.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) {
        panel.setAttribute("data-open", expanded ? "false" : "true");
        panel.setAttribute("aria-hidden", expanded ? "true" : "false");
      }
      updateVerticalProgress();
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
      s.classList.toggle("is-passed", i <= safe);
      s.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (stepsWrap && milestones.length > 1) {
      var pct = Math.round((safe / (milestones.length - 1)) * 100);
      stepsWrap.style.setProperty("--tl-hprogress", pct + "%");
    }
    var item = milestones[safe];
    if (detailBox && item) {
      detailBox.innerHTML =
        '<span class="tl-year">' + item.year + "</span>" +
        "<h3>" + item.title + "</h3>" +
        "<p>" + item.desc + "</p>";
      detailBox.classList.remove("is-entering");
      void detailBox.offsetWidth;
      detailBox.classList.add("is-entering");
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

  updateVerticalProgress();
})();

/* --- 10. Pricing & Comparison Sections (Pílula + Flip + Hover Coluna) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="pricing-comparison"]');
  if (!root) return;

  var cycleBtns = Array.prototype.slice.call(root.querySelectorAll("[data-pc-billing]"));
  var pill = root.querySelector("[data-pc-pill]");
  var saveBadge = root.querySelector("[data-pc-save]");
  var prices = Array.prototype.slice.call(root.querySelectorAll("[data-pc-price]"));
  var noteEl = root.querySelector("[data-pc-note]");
  var statusEl = root.querySelector("[data-pc-status]");
  var chooseBtns = Array.prototype.slice.call(root.querySelectorAll("[data-pc-choose]"));
  var table = root.querySelector(".pc-table");
  if (cycleBtns.length === 0) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var currentCycle = "monthly";

  function positionPill() {
    if (!pill) return;
    var activeBtn = cycleBtns.find(function (b) { return b.getAttribute("data-pc-billing") === currentCycle; });
    if (!activeBtn) return;
    pill.style.width = activeBtn.offsetWidth + "px";
    pill.style.transform = "translate3d(" + (activeBtn.offsetLeft - 4) + "px, 0, 0)";
  }

  function applyBilling(cycle, animate) {
    currentCycle = cycle === "annual" ? "annual" : "monthly";
    cycleBtns.forEach(function (b) {
      var on = b.getAttribute("data-pc-billing") === currentCycle;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    positionPill();

    if (saveBadge && currentCycle === "annual" && animate && !reducedMotion) {
      saveBadge.classList.remove("is-bouncing");
      void saveBadge.offsetWidth;
      saveBadge.classList.add("is-bouncing");
    }

    var summary = [];
    prices.forEach(function (el) {
      var val = el.getAttribute(currentCycle === "annual" ? "data-annual" : "data-monthly") || "";
      summary.push(val);
      if (animate && !reducedMotion) {
        el.classList.add("is-flipping");
        window.setTimeout(function () {
          el.textContent = val;
          el.classList.remove("is-flipping");
        }, 120);
      } else {
        el.textContent = val;
      }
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
      applyBilling(btn.getAttribute("data-pc-billing"), true);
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

  /* Destaque de coluna na tabela comparativa ao passar o mouse */
  if (table) {
    var clearCol = function () {
      table.querySelectorAll(".is-col-hover").forEach(function (c) { c.classList.remove("is-col-hover"); });
    };
    table.addEventListener("mouseover", function (e) {
      var cell = e.target.closest("th, td");
      if (!cell || cell.cellIndex <= 0) { clearCol(); return; }
      clearCol();
      var colIdx = cell.cellIndex;
      table.querySelectorAll("tr").forEach(function (row) {
        if (row.cells[colIdx]) row.cells[colIdx].classList.add("is-col-hover");
      });
    });
    table.addEventListener("mouseleave", clearCol);
  }

  window.addEventListener("resize", positionPill);
  window.requestAnimationFrame(positionPill);
})();

/* --- 11. FAQ Section (Grid Height Smooth + Busca + Expandir/Recolher) --- */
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
    return (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function setItemOpen(btn, open) {
    var panelId = btn.getAttribute("aria-controls");
    var panel = panelId ? document.getElementById(panelId) : null;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (panel) {
      panel.setAttribute("data-open", open ? "true" : "false");
      panel.setAttribute("aria-hidden", open ? "false" : "true");
    }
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
      setItemOpen(btn, !open);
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
        if (b) setItemOpen(b, nextOpen);
      });
      updateStatus();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      var q = normalize(searchInput.value.trim());
      items.forEach(function (it) {
        var text = normalize(it.textContent);
        var match = q.length === 0 || text.indexOf(q) !== -1;
        it.hidden = !match;
        it.classList.toggle("is-match", q.length > 0 && match);
      });
      updateStatus();
    });
  }

  updateStatus();
})();
