/* ============================================================
   W2-09 · Timeline Section
   ID: W2-09 (timeline-section) | Segmento: Website (Apresentação de Conteúdo)
   Arquivos: website/scripts/W2-09-timeline-section.js · website/styles/W2-09-timeline-section.css
   HTML: website/conteudo.html#timeline-section ([data-pattern="timeline-section"])
   ------------------------------------------------------------
   O que faz:      Linha do tempo vertical com marcos expansíveis e variação horizontal
     compacta navegável por clique ou teclado.
   Comportamento:  - Funcionamento: Na variação vertical, `[data-tl-toggle]` expande ou
     recolhe o painel apontado por `aria-controls`; na horizontal, `[data-tl-step]` (clique
     ou `ArrowLeft`/`ArrowRight`) atualiza `[data-tl-detail]` e anuncia em
     `[data-tl-status]`. - Estados: Marco vertical expandido (`aria-expanded="true"`, painel
     visível) vs recolhido (`a…
   Acessibilidade: - Contrato ARIA e teclado: `<ol>` semântico, `<button aria-expanded
     aria-controls>`, navegação por setas no modo horizontal com movimentação de foco e
     região viva `[data-tl-status]`.
   ============================================================ */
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

/* --- Botão Copiar ID e título (timeline-section) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="timeline-section"]');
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
