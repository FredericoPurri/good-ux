/* ============================================================
   F07 · Hierarquia, Ritmo & Troca de Marca (visual-identity) — etapa 7: Identidade e arquivo final
   Não copiar: a identidade inicial é a do Ateliê; descreva aqui a do seu projeto.
   HTML: foundation/index.html#visual-identity (trecho INÍCIO/FIM F07)
   CSS:  foundation/styles/F07-visual-identity.css
   Escopo: [data-pattern="visual-identity"] · 100% file:// (sem módulos, sem fetch)
   Comum: foundation/scripts/00-state.js, 00-kit.js, 00-export.js, 00-form.js, 00-preview.js

   O QUE FAZ
   - Nome do projeto, descrição curta, tom/estilo, densidade e regras do que fazer e do que evitar.
   - Fecha o configurador com o arquivo .md gerado por 00-export: pré-visualização do texto,
     botão Copiar e botão Baixar.
   - Liga o botão flutuante «Copiar foundation» (.fd-copy-float, abaixo do botão de subir).
     Os três entregam exatamente o mesmo texto.

   CUIDADOS
   - Nome e descrição aparecem na prévia por textContent.
   - Cópia: F.exporter.copy (00-export.js), a mesma para o botão da etapa e o flutuante.
   - Download: Blob + link com download; se falhar, o texto continua disponível para copiar.
   ============================================================ */
(function () {
  "use strict";
  var F = window.AtelierFoundation;
  if (!F || !F.form || !F.exporter) return;
  var C = F.form, E = C.el;
  var out = null, nameOut = null, status = null, currentText = "";

  function refreshFile() {
    if (!out) return;
    var f = F.active();
    currentText = F.exporter.build(f);
    out.textContent = currentText;
    if (nameOut) nameOut.textContent = F.exporter.fileName(f);
  }

  function say(msg) { if (status) status.textContent = msg; }

  function copy() {
    refreshFile();
    F.exporter.copy(F.active(), function (ok) {
      say(ok ? "Arquivo copiado." : "Não foi possível copiar. Selecione o texto e copie.");
    });
  }

  /* Botão flutuante: copia a foundation aberta de qualquer ponto da página. */
  function bindFloat() {
    var btn = document.querySelector("[data-fd-copy-float]");
    var toast = document.querySelector("[data-fd-copy-toast]");
    if (!btn || !toast) return;
    var timer = 0;
    btn.addEventListener("click", function () {
      var f = F.active();
      F.exporter.copy(f, function (ok) {
        toast.textContent = ok
          ? "Foundation «" + f.name + "» copiada. Agora é só colar no prompt do agente."
          : "Não foi possível copiar. Use «Baixar .md» na etapa F07.";
        btn.classList.toggle("is-done", ok);
        toast.classList.add("is-on");
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.classList.remove("is-done");
          toast.classList.remove("is-on");
          toast.textContent = "";
        }, 5000);
      });
    });
  }
  bindFloat();

  function download() {
    refreshFile();
    try {
      var blob = new Blob([currentText], { type: "text/markdown;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = F.exporter.fileName(F.active());
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      say("Arquivo " + a.download + " baixado.");
    } catch (err) {
      say("Não foi possível baixar. Use o botão Copiar.");
    }
  }

  C.register("visual-identity", {
    paths: ["identity"],
    build: function (mount) {
      mount.appendChild(C.grid([
        C.text({ label: "Nome do projeto", path: "identity.project", max: 80 }),
        C.text({ label: "Tom e estilo", path: "identity.tone", max: 120, placeholder: "Ex.: editorial, quente e sóbrio" }),
        C.text({ label: "Descrição curta", path: "identity.description", multiline: true, rows: 2, max: 300, wide: true }),
        C.segmented({ label: "Densidade", path: "identity.density", options: [
          { value: "compacta", label: "Compacta" }, { value: "padrao", label: "Padrão" }, { value: "ampla", label: "Ampla" }
        ] })
      ]));
      mount.appendChild(C.more([
        C.text({ label: "O que fazer (uma regra por linha)", path: "identity.dos", multiline: true, rows: 4, wide: true }),
        C.text({ label: "O que evitar (uma regra por linha)", path: "identity.donts", multiline: true, rows: 4, wide: true })
      ], "Mais ajustes: regras do que fazer e do que evitar"));

      var file = E("section", { class: "f07-file", "aria-labelledby": "f07-file-title" });
      file.appendChild(E("h3", { class: "f07-file__title", id: "f07-file-title", text: "Arquivo para o agente" }));
      var meta = E("p", { class: "f07-file__meta" }, [document.createTextNode("Nome do arquivo: "), E("code", { "data-f07-filename": "" })]);
      nameOut = meta.querySelector("[data-f07-filename]");
      file.appendChild(meta);
      var actions = E("div", { class: "f07-file__actions" });
      var copyBtn = E("button", { type: "button", class: "fdc-btn fdc-btn--primary", "data-f07-copy": "", text: "Copiar arquivo" });
      var downBtn = E("button", { type: "button", class: "fdc-btn", "data-f07-download": "", text: "Baixar .md" });
      copyBtn.addEventListener("click", copy);
      downBtn.addEventListener("click", download);
      actions.appendChild(copyBtn);
      actions.appendChild(downBtn);
      status = E("p", { class: "f07-file__status", role: "status", "aria-live": "polite" });
      actions.appendChild(status);
      file.appendChild(actions);
      out = E("pre", { class: "f07-file__text", "data-f07-output": "", tabindex: "0", "aria-label": "Pré-visualização do arquivo gerado" });
      file.appendChild(out);
      mount.appendChild(file);
    },
    refresh: refreshFile
  });
})();
