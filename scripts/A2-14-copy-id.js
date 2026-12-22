/* ============================================================
   A2-14 · Copiar ID
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: todos os botões .copy-id[data-copy-text] da página.
   Arquivos: styles/A2-14-copy-id.css + scripts/A2-14-copy-id.js
   HTML: <section id="copy-id" data-pattern="copy-id"> em application/index.html (demonstração).
         O mesmo botão fica ao lado do título de cada referência do Ateliê:
         application/index.html, website/*.html (páginas de categoria) e foundation/index.html.
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-14-copy-id.css.

   O QUE É E QUANDO USAR
   - Botão "Copiar ID" com ícone de caderno. Copia o valor de data-copy-text (ID e título juntos,
     ex.: "A2-14 Copiar ID"). Na cópia bem-sucedida o ícone vira um visto, o botão fica verde,
     faz um squash curto e o texto passa a "Copiado"; depois de 1,8 s volta ao repouso.
   - É o próprio botão usado pelo Ateliê ao lado dos títulos dos três segmentos.

   ESTRUTURA
   - <button type="button" class="copy-id" data-copy-text="ID Título" aria-label="Copiar ID Título">.
   - Se faltarem, o script cria dentro do botão:
     .copy-id__icon (SVG do caderno .copy-id__glyph--note e SVG do visto .copy-id__glyph--check),
     .copy-id__label (texto visível) e .copy-id__status (role="status" aria-live="polite").
   - Demonstração: [data-cid-out] dentro de [data-pattern="copy-id"] mostra o último texto copiado.

   COMPORTAMENTO E EVENTOS
   - Um único ouvinte de click no document (delegação), então botões adicionados depois também funcionam.
   - Clique, Enter ou Espaço no botão: copia data-copy-text.
   - Cópia: navigator.clipboard.writeText quando existe; se não existir ou falhar (comum em file://),
     usa um <textarea> fora da tela + document.execCommand("copy") e devolve o foco ao botão.
   - Sucesso: classe .is-copied + .is-squash (reiniciada a cada clique), rótulo "Copiado",
     status "Copiado: <texto>".
   - Falha: classe .is-failed, rótulo "Não copiou", status "Não foi possível copiar. Selecione o título e copie.".
   - Temporizador por botão: após 1800 ms remove .is-copied/.is-failed/.is-squash, volta o rótulo a "Copiar ID"
     e limpa o status.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - O squash e o desenho do visto são só CSS (styles/A2-14-copy-id.css), que desliga ambos com
     prefers-reduced-motion: reduce. O script não depende de animação para mostrar o resultado.

   ACESSIBILIDADE
   - Botão nativo, alcançável por Tab e acionado por Enter/Espaço.
   - aria-label preservado; o rótulo visível e os ícones são aria-hidden.
   - Resultado anunciado pela região aria-live do próprio botão.

   CASOS DE BORDA
   - data-copy-text vazio: nada é copiado.
   - Cliques repetidos reiniciam o squash e o temporizador.
   ============================================================ */
(function () {
  "use strict";

  var RESET_MS = 1800;
  var NOTE_SVG = '<svg class="copy-id__glyph copy-id__glyph--note" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">' +
    '<rect x="3.2" y="1.8" width="10.2" height="12.4" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.4"></rect>' +
    '<path d="M6 1.8v12.4" fill="none" stroke="currentColor" stroke-width="1.4"></path>' +
    '<path d="M8.4 5.4h3M8.4 8h3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"></path>' +
    '</svg>';
  var CHECK_SVG = '<svg class="copy-id__glyph copy-id__glyph--check" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">' +
    '<path d="M3.2 8.4l3.1 3.1 6.5-6.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>' +
    '</svg>';

  function prepare(button) {
    if (button.getAttribute("data-copy-id-ready") === "1") return;
    button.setAttribute("data-copy-id-ready", "1");
    var label = button.querySelector(".copy-id__label");
    if (!label) {
      var text = (button.textContent || "").trim() || "Copiar ID";
      button.textContent = "";
      var icon = document.createElement("span");
      icon.className = "copy-id__icon";
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = NOTE_SVG + CHECK_SVG;
      label = document.createElement("span");
      label.className = "copy-id__label";
      label.setAttribute("aria-hidden", "true");
      label.textContent = text;
      var status = document.createElement("span");
      status.className = "copy-id__status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      button.appendChild(icon);
      button.appendChild(label);
      button.appendChild(status);
    }
    if (!button.hasAttribute("aria-label")) {
      button.setAttribute("aria-label", "Copiar " + (button.getAttribute("data-copy-text") || ""));
    }
  }

  function prepareAll() {
    var buttons = document.querySelectorAll(".copy-id[data-copy-text]");
    for (var i = 0; i < buttons.length; i += 1) prepare(buttons[i]);
  }

  /* Ajusta a largura do título à sua linha mais longa quando ele quebra,
     para o botão ao lado ficar logo depois do texto. */
  function fitTitles() {
    var buttons = document.querySelectorAll(".copy-id[data-copy-text]");
    for (var i = 0; i < buttons.length; i += 1) {
      var h = buttons[i].previousElementSibling;
      if (!h || !/^H[1-3]$/.test(h.tagName)) continue;
      h.style.width = "";
      var range = document.createRange();
      range.selectNodeContents(h);
      var rects = Array.prototype.slice.call(range.getClientRects());
      if (rects.length < 2) continue;
      var w = 0;
      for (var j = 0; j < rects.length; j += 1) w = Math.max(w, rects[j].width);
      h.style.width = Math.ceil(w) + 1 + "px";
    }
  }

  var fitPending = false;
  function scheduleFit() {
    if (fitPending) return;
    fitPending = true;
    window.requestAnimationFrame(function () { fitPending = false; fitTitles(); });
  }
  window.addEventListener("resize", scheduleFit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleFit);

  function copyBySelection(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.setAttribute("aria-hidden", "true");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "-9999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    var active = document.activeElement;
    area.select();
    area.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(area);
    if (active && active.focus) active.focus();
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        return navigator.clipboard.writeText(text).then(function () { return true; }, function () {
          return copyBySelection(text);
        });
      } catch (err) {
        return Promise.resolve(copyBySelection(text));
      }
    }
    return Promise.resolve(copyBySelection(text));
  }

  function showResult(button, ok, text) {
    var label = button.querySelector(".copy-id__label");
    var status = button.querySelector(".copy-id__status");
    button.classList.remove("is-copied", "is-failed", "is-squash");
    void button.offsetWidth; /* reinicia o squash em cliques seguidos */
    if (ok) {
      button.classList.add("is-copied", "is-squash");
      if (label) label.textContent = "Copiado";
      if (status) status.textContent = "Copiado: " + text;
    } else {
      button.classList.add("is-failed");
      if (label) label.textContent = "Não copiou";
      if (status) status.textContent = "Não foi possível copiar. Selecione o título e copie.";
    }
    var out = document.querySelector('[data-pattern="copy-id"] [data-cid-out]');
    if (out && button.closest && button.closest('[data-pattern="copy-id"] .cid-card')) {
      out.textContent = ok ? text : "Não foi possível copiar.";
    }
    window.clearTimeout(button._copyIdTimer);
    button._copyIdTimer = window.setTimeout(function () {
      button.classList.remove("is-copied", "is-failed", "is-squash");
      if (label) label.textContent = "Copiar ID";
      if (status) status.textContent = "";
    }, RESET_MS);
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    var button = target && target.closest ? target.closest(".copy-id[data-copy-text]") : null;
    if (!button) return;
    prepare(button);
    var text = button.getAttribute("data-copy-text") || "";
    if (!text) return;
    copyText(text).then(function (ok) { showResult(button, ok, text); });
  });

  function start() {
    prepareAll();
    fitTitles();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
