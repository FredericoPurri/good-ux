/* ============================================================
   ATELIER · WEBSITE · W1 — Navegação (5 componentes independentes)
   Cada IIFE respeita estritamente sua cerca [data-pattern="<id>"].
   ============================================================ */

/* --- 01. Site Header --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="site-header"]');
  if (!root) return;

  var status = root.querySelector("[data-sh-status]");
  function announce(msg) {
    if (status) status.textContent = msg;
  }

  /* Sticky scroll */
  var stickyBox = root.querySelector("[data-sh-scroll-sticky]");
  var stickyBar = root.querySelector("[data-sh-bar-sticky]");
  if (stickyBox && stickyBar) {
    stickyBox.addEventListener("scroll", function () {
      var scrolled = stickyBox.scrollTop > 24;
      stickyBar.classList.toggle("is-scrolled", scrolled);
      announce(scrolled ? "Header sticky compacto com sombra." : "Header sticky no topo em altura padrão.");
    }, { passive: true });
  }

  /* Transparente -> sólido no scroll */
  var overBox = root.querySelector("[data-sh-scroll-over]");
  var overBar = root.querySelector("[data-sh-bar-over]");
  if (overBox && overBar) {
    overBox.addEventListener("scroll", function () {
      var solid = overBox.scrollTop > 36;
      overBar.classList.toggle("is-solid", solid);
      announce(solid ? "Header sobre imagem ficou sólido para manter contraste." : "Header transparente sobre a imagem de abertura.");
    }, { passive: true });
  }

  /* Menu mobile expansível */
  var burger = root.querySelector("[data-sh-burger]");
  var drawer = root.querySelector("[data-sh-drawer]");
  if (burger && drawer) {
    function setDrawer(open) {
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      drawer.hidden = !open;
      announce(open ? "Menu mobile expandido." : "Menu mobile recolhido.");
      if (open) {
        var first = drawer.querySelector("a");
        if (first) first.focus();
      }
    }
    burger.addEventListener("click", function () {
      var isOpen = burger.getAttribute("aria-expanded") === "true";
      setDrawer(!isOpen);
    });
    root.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
        setDrawer(false);
        burger.focus();
      }
    });
  }

  /* Previne navegação real nos links de demonstração */
  Array.prototype.slice.call(root.querySelectorAll(".sh-frame a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      announce("Destino simulado: " + (a.textContent || "").trim() + ".");
    });
  });
})();

/* --- 02. Mega Menu --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="mega-menu"]');
  if (!root) return;

  var status = root.querySelector("[data-mm-status]");
  function announce(msg) {
    if (status) status.textContent = msg;
  }

  var triggers = Array.prototype.slice.call(root.querySelectorAll("[data-mm-trigger]"));
  var panels = Array.prototype.slice.call(root.querySelectorAll("[data-mm-panel]"));
  var placeholders = Array.prototype.slice.call(root.querySelectorAll("[data-mm-placeholder]"));

  function closeAll(restoreTrigger) {
    triggers.forEach(function (t) {
      t.setAttribute("aria-expanded", "false");
    });
    panels.forEach(function (p) {
      p.hidden = true;
    });
    placeholders.forEach(function (ph) {
      ph.hidden = false;
    });
    if (restoreTrigger) restoreTrigger.focus();
  }

  function openFor(trigger, focusFirstItem) {
    var targetId = trigger.getAttribute("aria-controls");
    var wasOpen = trigger.getAttribute("aria-expanded") === "true";
    closeAll(null);
    if (wasOpen) {
      announce("Painel fechado.");
      return;
    }
    var panel = root.querySelector("#" + targetId);
    if (!panel) return;
    trigger.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    var shell = panel.closest(".mm-shell");
    var ph = shell ? shell.querySelector("[data-mm-placeholder]") : null;
    if (ph) ph.hidden = true;
    announce("Painel aberto: " + (trigger.textContent || "").trim() + ".");
    if (focusFirstItem) {
      var firstLink = panel.querySelector("a");
      if (firstLink) firstLink.focus();
    }
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openFor(trigger, false);
    });
    trigger.addEventListener("keydown", function (event) {
      var group = trigger.closest(".mm-triggers");
      var siblings = group ? Array.prototype.slice.call(group.querySelectorAll("[data-mm-trigger]")) : triggers;
      var idx = siblings.indexOf(trigger);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (trigger.getAttribute("aria-expanded") !== "true") openFor(trigger, true);
        else {
          var p = root.querySelector("#" + trigger.getAttribute("aria-controls"));
          var first = p ? p.querySelector("a") : null;
          if (first) first.focus();
        }
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        siblings[(idx + 1) % siblings.length].focus();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        siblings[(idx - 1 + siblings.length) % siblings.length].focus();
      } else if (event.key === "Escape") {
        closeAll(trigger);
      }
    });
  });

  panels.forEach(function (panel) {
    panel.addEventListener("keydown", function (event) {
      var items = Array.prototype.slice.call(panel.querySelectorAll("a"));
      var idx = items.indexOf(document.activeElement);
      if (event.key === "Escape") {
        event.preventDefault();
        var opener = root.querySelector('[data-mm-trigger][aria-controls="' + panel.id + '"]');
        closeAll(opener);
        announce("Painel fechado com Escape.");
      } else if (event.key === "ArrowDown" && items.length) {
        event.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (event.key === "ArrowUp" && items.length) {
        event.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      }
    });
  });

  document.addEventListener("click", function (event) {
    if (!root.contains(event.target)) closeAll(null);
  });

  Array.prototype.slice.call(root.querySelectorAll(".mm-shell a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      var title = a.querySelector("strong") ? a.querySelector("strong").textContent : a.textContent;
      announce("Item selecionado: " + (title || "").trim() + ".");
      closeAll(null);
    });
  });
})();

/* --- 03. Floating Navigation --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="floating-nav"]');
  if (!root) return;

  var bar = root.querySelector("[data-fn-bar]");
  var indicator = root.querySelector("[data-fn-indicator]");
  var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-fn-item]"));
  var titleEl = root.querySelector("[data-fn-title]");
  var descEl = root.querySelector("[data-fn-desc]");
  var viewport = root.querySelector("[data-fn-viewport]");
  var posBtn = root.querySelector("[data-fn-pos]");
  var status = root.querySelector("[data-fn-status]");

  if (!bar || !indicator || !buttons.length) return;

  var sections = {
    visao: {
      title: "Visão geral do produto",
      desc: "A pílula flutuante acompanha a leitura sem ocupar a largura inteira da tela."
    },
    recursos: {
      title: "Recursos principais",
      desc: "O indicador mede o botão ativo com offsetLeft e offsetWidth e desliza por transform."
    },
    casos: {
      title: "Casos de uso",
      desc: "Funciona no topo em desktop ou ancorada na base para alcance de polegar no celular."
    },
    precos: {
      title: "Planos e transparência",
      desc: "Troca instantânea quando prefers-reduced-motion está ativo, sem perder o contraste."
    }
  };

  function placeIndicator(btn) {
    indicator.style.width = btn.offsetWidth + "px";
    indicator.style.transform = "translateX(" + btn.offsetLeft + "px)";
  }

  function select(btn, announceChange) {
    var key = btn.getAttribute("data-fn-item");
    buttons.forEach(function (b) {
      b.setAttribute("aria-current", b === btn ? "true" : "false");
    });
    placeIndicator(btn);
    if (sections[key]) {
      if (titleEl) titleEl.textContent = sections[key].title;
      if (descEl) descEl.textContent = sections[key].desc;
    }
    if (announceChange && status) {
      status.textContent = "Seção ativa: " + (btn.textContent || "").trim() + ".";
    }
  }

  buttons.forEach(function (btn, idx) {
    btn.addEventListener("click", function () { select(btn, true); });
    btn.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        var next = buttons[(idx + 1) % buttons.length];
        next.focus();
        select(next, true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        var prev = buttons[(idx - 1 + buttons.length) % buttons.length];
        prev.focus();
        select(prev, true);
      }
    });
  });

  if (posBtn && viewport) {
    posBtn.addEventListener("click", function () {
      var bottom = viewport.classList.toggle("is-bottom");
      posBtn.setAttribute("aria-pressed", bottom ? "true" : "false");
      posBtn.textContent = bottom ? "Posição: Base" : "Posição: Topo";
      if (status) status.textContent = bottom ? "Barra ancorada na base do viewport simulado." : "Barra ancorada no topo do viewport simulado.";
    });
  }

  var initial = buttons[0];
  requestAnimationFrame(function () { placeIndicator(initial); });
  window.addEventListener("resize", function () {
    var current = root.querySelector('[data-fn-item][aria-current="true"]') || buttons[0];
    placeIndicator(current);
  });
})();

/* --- 04. Announcement Bar --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="announcement-bar"]');
  if (!root) return;

  var status = root.querySelector("[data-ab-status]");
  function announce(msg) {
    if (status) status.textContent = msg;
  }

  /* Dispensável: fechar + reabrir */
  var dismissBar = root.querySelector("[data-ab-dismissible]");
  var closeBtn = root.querySelector("[data-ab-close]");
  var reopenBtn = root.querySelector("[data-ab-reopen]");
  if (dismissBar && closeBtn && reopenBtn) {
    closeBtn.addEventListener("click", function () {
      dismissBar.hidden = true;
      reopenBtn.hidden = false;
      reopenBtn.focus();
      announce("Faixa de aviso dispensada.");
    });
    reopenBtn.addEventListener("click", function () {
      dismissBar.hidden = false;
      reopenBtn.hidden = true;
      closeBtn.focus();
      announce("Faixa de aviso reaberta.");
    });
  }

  /* Ticker / alternância de recados com pausa e reduced-motion */
  var tickerText = root.querySelector("[data-ab-ticker-text]");
  var prevBtn = root.querySelector("[data-ab-prev]");
  var nextBtn = root.querySelector("[data-ab-next]");
  var pauseBtn = root.querySelector("[data-ab-pause]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var messages = [
    "Entrega expressa ativa para pedidos confirmados até 17h.",
    "Nova coleção editorial 2026 disponível no catálogo offline.",
    "Suporte técnico estendido de segunda a sábado sem custo extra."
  ];
  var index = 0;
  var paused = reduce.matches;
  var timer = null;

  function renderTicker() {
    if (tickerText) tickerText.textContent = messages[index];
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      pauseBtn.textContent = paused ? "Retomar" : "Pausar";
    }
  }

  function startTimer() {
    if (timer) clearInterval(timer);
    if (paused) return;
    timer = setInterval(function () {
      index = (index + 1) % messages.length;
      renderTicker();
    }, 3800);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      index = (index - 1 + messages.length) % messages.length;
      renderTicker();
      announce("Recado anterior exibido.");
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      index = (index + 1) % messages.length;
      renderTicker();
      announce("Próximo recado exibido.");
    });
  }
  if (pauseBtn) {
    pauseBtn.addEventListener("click", function () {
      paused = !paused;
      renderTicker();
      startTimer();
      announce(paused ? "Alternância de recados pausada." : "Alternância de recados retomada.");
    });
  }

  renderTicker();
  startTimer();

  Array.prototype.slice.call(root.querySelectorAll(".ab-link")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      announce("CTA do anúncio acionado: " + (a.textContent || "").trim() + ".");
    });
  });
})();

/* --- 05. Site Footer --- */
(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="site-footer"]');
  if (!root) return;

  var form = root.querySelector("[data-sf-form]");
  var input = root.querySelector("[data-sf-email]");
  var feedback = root.querySelector("[data-sf-feedback]");

  if (form && input && feedback) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = (input.value || "").trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      feedback.classList.remove("is-ok", "is-err");
      if (!ok) {
        feedback.classList.add("is-err");
        feedback.textContent = "Informe um e-mail válido (ex.: nome@dominio.com).";
        input.focus();
        return;
      }
      feedback.classList.add("is-ok");
      feedback.textContent = "Inscrição confirmada para " + value + " (simulação offline).";
      input.value = "";
    });
  }

  Array.prototype.slice.call(root.querySelectorAll(".sf-foot a")).forEach(function (a) {
    a.addEventListener("click", function (event) {
      event.preventDefault();
      if (feedback) {
        feedback.classList.remove("is-err");
        feedback.classList.add("is-ok");
        feedback.textContent = "Link do rodapé: " + (a.textContent || "").trim() + ".";
      }
    });
  });
})();
