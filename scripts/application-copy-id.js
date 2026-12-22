/* ============================================================
   Application · Botão "Copiar ID" ao lado do título de cada item.
   Copia o ID e o título juntos (ex.: "A2-06 Tabs ARIA").
   Usa navigator.clipboard quando disponível (não funciona em file://
   em vários navegadores) e, se falhar, copia por seleção de texto
   com document.execCommand("copy"). Mostra "Copiado" por 1,6 s.
   ============================================================ */
(function () {
  "use strict";

  function copyBySelection(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.setAttribute("aria-hidden", "true");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "-9999px";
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
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () {
        return copyBySelection(text);
      });
    }
    return Promise.resolve(copyBySelection(text));
  }

  function showResult(button, ok, text) {
    var label = button.querySelector("[aria-hidden]");
    var status = button.querySelector(".copy-id__status");
    if (label) label.textContent = ok ? "Copiado" : "Selecione e copie";
    if (status) status.textContent = ok ? "Copiado: " + text : "Não foi possível copiar. Selecione o título e copie.";
    button.classList.toggle("is-copied", ok);
    window.clearTimeout(button._copyTimer);
    button._copyTimer = window.setTimeout(function () {
      if (label) label.textContent = "Copiar ID";
      if (status) status.textContent = "";
      button.classList.remove("is-copied");
    }, 1600);
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest(".copy-id[data-copy-text]") : null;
    if (!button) return;
    var text = button.getAttribute("data-copy-text");
    copyText(text).then(function (ok) { showResult(button, ok, text); });
  });
})();
