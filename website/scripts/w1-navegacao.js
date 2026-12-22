/* ============================================================
   W1 · Navegação — Scripts independentes (Craft P2)
   100% file:// offline, sem chamadas de rede, sem módulos ES.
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

/* --- 04. Announcement Bar --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="announcement-bar"]');
  if (!root) return;

  var collapse = root.querySelector("[data-ab-collapse]");
  var reopenRow = root.querySelector("[data-ab-reopen-row]");
  var reopenBtn = root.querySelector("[data-ab-reopen]");
  var closeBtn = root.querySelector("[data-ab-close]");
  var prevBtn = root.querySelector("[data-ab-prev]");
  var nextBtn = root.querySelector("[data-ab-next]");
  var pauseBtn = root.querySelector("[data-ab-pause]");
  var badge = root.querySelector("[data-ab-badge]");
  var msg = root.querySelector("[data-ab-msg]");
  var link = root.querySelector("[data-ab-link]");
  var status = root.querySelector("[data-ab-status]");

  var messages = [
    { badge: "Novo", text: "Coleção Outono 2026 aberta para encomendas com envio em 48h.", cta: "Ver coleção" },
    { badge: "Visita", text: "Ateliê aberto neste sábado das 10h às 16h — café e fornada recém-aberta.", cta: "Agendar horário" },
    { badge: "Frete", text: "Embalagem reforçada e frete cortesia em pedidos acima de R$ 380.", cta: "Ver condições" }
  ];

  var idx = 0;
  var paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var timer = null;
  var swapTimeout = null;

  function renderSlide(nextIdx) {
    idx = (nextIdx + messages.length) % messages.length;
    var item = messages[idx];
    if (msg) {
      msg.classList.remove("is-entering");
      msg.classList.add("is-leaving");
      if (swapTimeout) clearTimeout(swapTimeout);
      swapTimeout = setTimeout(function () {
        if (badge) badge.textContent = item.badge;
        msg.textContent = item.text;
        if (link) link.querySelector("span").textContent = item.cta;
        msg.classList.remove("is-leaving");
        void msg.offsetWidth;
        msg.classList.add("is-entering");
      }, 170);
    }
    if (status) status.textContent = "Recado " + (idx + 1) + " de " + messages.length + ": " + item.text;
  }

  function startTimer() {
    stopTimer();
    if (paused) return;
    timer = setInterval(function () {
      if (!collapse.classList.contains("is-closed")) renderSlide(idx + 1);
    }, 4800);
  }

  function stopTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { renderSlide(idx - 1); startTimer(); });
  if (nextBtn) nextBtn.addEventListener("click", function () { renderSlide(idx + 1); startTimer(); });

  if (pauseBtn) {
    pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    pauseBtn.textContent = paused ? "▶" : "❚❚";
    pauseBtn.addEventListener("click", function () {
      paused = !paused;
      pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      pauseBtn.setAttribute("aria-label", paused ? "Retomar rotação" : "Pausar rotação");
      pauseBtn.textContent = paused ? "▶" : "❚❚";
      if (paused) stopTimer(); else startTimer();
      if (status) status.textContent = paused ? "Rotação automática pausada." : "Rotação automática retomada.";
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      collapse.classList.add("is-closed");
      if (reopenRow) reopenRow.classList.add("is-visible");
      if (status) status.textContent = "Faixa fechada com colapso suave de altura.";
    });
  }

  if (reopenBtn) {
    reopenBtn.addEventListener("click", function () {
      collapse.classList.remove("is-closed");
      if (reopenRow) reopenRow.classList.remove("is-visible");
      if (status) status.textContent = "Faixa reaberta com transição suave.";
    });
  }

  if (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "CTA da faixa acionado: " + link.textContent.trim() + ".";
    });
  }

  startTimer();
})();

/* --- 05. Site Footer (newsletter com visto SVG desenhado) --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="site-footer"]');
  if (!root) return;

  var form = root.querySelector("[data-sf-form]");
  var input = root.querySelector("[data-sf-input]");
  var confirmBox = root.querySelector("[data-sf-confirm]");
  var confirmEmail = root.querySelector("[data-sf-confirm-email]");
  var resetBtn = root.querySelector("[data-sf-reset]");
  var msg = root.querySelector("[data-sf-msg]");
  var status = root.querySelector("[data-sf-status]");

  if (form && input && confirmBox) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = (input.value || "").trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!valid) {
        form.classList.remove("is-shake");
        void form.offsetWidth;
        form.classList.add("is-shake");
        if (msg) {
          msg.textContent = "Informe um e-mail válido (ex.: nome@estudio.com.br).";
          msg.classList.add("is-error");
        }
        input.focus();
        return;
      }

      if (msg) {
        msg.textContent = "Carta mensal confirmada. Você pode cancelar quando quiser.";
        msg.classList.remove("is-error");
      }
      if (confirmEmail) confirmEmail.textContent = "Confirmado para " + value + ".";
      form.hidden = true;
      confirmBox.hidden = false;
      confirmBox.classList.remove("is-drawn");
      void confirmBox.offsetWidth;
      confirmBox.classList.add("is-drawn");
      if (status) status.textContent = "Newsletter confirmada com animação de visto SVG desenhado.";
    });
  }

  if (resetBtn && form && confirmBox && input) {
    resetBtn.addEventListener("click", function () {
      confirmBox.hidden = true;
      confirmBox.classList.remove("is-drawn");
      form.hidden = false;
      input.value = "";
      input.focus();
      if (msg) {
        msg.textContent = "Sem spam. Uma carta editorial por mês.";
        msg.classList.remove("is-error");
      }
    });
  }

  Array.prototype.slice.call(root.querySelectorAll("a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (status) status.textContent = "Link do rodapé acionado: " + (a.textContent || "").trim() + ".";
    });
  });
})();
