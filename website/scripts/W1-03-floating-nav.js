/* ============================================================
   W1-03 · Floating Navigation
   ID: W1-03 (floating-nav) | Segmento: Website (Navegação)
   Arquivos: website/scripts/W1-03-floating-nav.js · website/styles/W1-03-floating-nav.css
   HTML: website/navegacao.html#floating-nav ([data-pattern="floating-nav"])
   ------------------------------------------------------------
   O que faz:      Barra flutuante em pílula centrada no topo ou base com indicador ativo
     deslizante (pill glide).
   Comportamento:  - Funcionamento: Na inicialização, `requestAnimationFrame` posiciona o
     indicador no primeiro botão ativo; cliques, setas e `resize` recalculam `width` e
     `translateX`. - Estados: Item ativo (`aria-current="true"`) vs inativo
     (`aria-current="false"`); posição topo (padrão) vs base (`.is-bottom` em
     `.fn-viewport`, `aria-pressed="true"` em `…
   Acessibilidade: - Desktop: Pílula centrada com folga lateral sobre o conteúdo. - Tablet:
     Mesmo comportamento sem quebras. - Mobile: Em `390px`, `max-width: 100%` + `overflow-x:
     auto` evita qualquer overflow da página; modo `.is-bottom` facilita o uso com polegar.
     - Alterações de estrutura: `.fn…
   ============================================================ */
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

/* --- Botão Copiar ID e título (floating-nav) --- */
(function () {
  "use strict";
  var sec = document.querySelector('[data-pattern="floating-nav"]');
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
