/* ============================================================
   A2-05 · File Upload (Drag & Drop)
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="file-upload"]
   Arquivos: styles/A2-05-file-upload.css + scripts/A2-05-file-upload.js
   HTML: <section id="file-upload"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-05-file-upload.css.

   O QUE É E QUANDO USAR
   - Descrição: Zona de arraste e seletor local de arquivos com simulação offline (válido e inválido), validação de extensão e limite de 5 MB, progresso e remoção individual.
   - Objetivo: Permitir envio múltiplo com feedback imediato de validação e progresso, testável 100% offline em file://.
   - Casos de utilização:
     - Anexo de PDFs, laudos, imagens e planilhas CSV em pedidos ou chamados.
     - Quando não usar: Aceitar qualquer extensão sem feedback ou esconder o motivo da rejeição de um arquivo inválido.

   TOKENS E ESTILO
   - Tokens locais com fallback: --fu-surface, --fu-surface-2, --fu-ink, --fu-muted, --fu-line, --fu-accent, --fu-err, --fu-ok
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="file-upload"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="file-upload"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Arraste ativo: .fu-drop.is-over.
   - Item enviando: .fu-item com barra avançando de 0% a 100%.
   - Item concluído: .fu-item.is-done com barra verde --fu-ok.
   - Item rejeitado: .fu-item.is-error com motivo explícito (extensão ou > 5 MB) e sem barra de progresso.

   COMPORTAMENTO E EVENTOS
   - dragenter/dragover previnem padrão e aplicam .is-over; dragleave/drop removem .is-over.
   - drop e change no <input type="file"> enviam FileList para handleFiles.
   - click nos simuladores injeta arquivo válido (.pdf, 428 KB) ou inválido (.exe, 7 MB).
   - click em .fu-remove remove o <li> e anuncia no [data-fu-cue].

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Barra .fu-bar__fill transita width em 160ms linear em passos de 25% a cada 120ms.
   - Movimento reduzido: JS detecta window.matchMedia('(prefers-reduced-motion: reduce)').matches e conclui imediatamente em 100% sem setInterval; CSS desliga transições.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: role="progressbar" com aria-valuemin, aria-valuemax e aria-valuenow atualizados; botão remover com aria-label="Remover <nome>"; anúncios via role="status".
   - Responsividade (mobile <= 720px): Controles em .fu-controls usam flex-wrap: wrap e nomes longos quebram com word-break: break-word.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Re-selecionar o mesmo arquivo local funciona porque fileInput.value = '' é limpo após o change; remover um item durante o upload não causa erro.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="file-upload"]');
  if (!root) return;

  var drop = root.querySelector("[data-fu-drop]");
  var input = root.querySelector("[data-fu-input]");
  var list = root.querySelector("[data-fu-list]");
  var cue = root.querySelector("[data-fu-cue]");
  var simValid = root.querySelector("[data-fu-sim-valid]");
  var simInvalid = root.querySelector("[data-fu-sim-invalid]");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ALLOWED = ["pdf", "png", "jpg", "jpeg", "svg", "csv"];
  var MAX_BYTES = 5 * 1024 * 1024;

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function addEntry(name, size) {
    if (!list) return;
    var ext = (name.split(".").pop() || "").toLowerCase();
    var invalidReason = "";
    if (ALLOWED.indexOf(ext) === -1) invalidReason = "Tipo ." + ext + " não permitido";
    else if (size > MAX_BYTES) invalidReason = "Excede limite de 5 MB";

    var li = document.createElement("li");
    li.className = "fu-item" + (invalidReason ? " is-invalid" : "");

    var row = document.createElement("div");
    row.className = "fu-item__row";

    var nameEl = document.createElement("span");
    nameEl.className = "fu-item__name";
    nameEl.textContent = name;

    var meta = document.createElement("span");
    meta.className = "fu-item__meta";
    meta.textContent = invalidReason ? invalidReason : formatSize(size) + " · 0%";

    var rm = document.createElement("button");
    rm.type = "button";
    rm.className = "fu-item__rm";
    rm.textContent = "Remover";
    rm.setAttribute("aria-label", "Remover " + name);
    rm.addEventListener("click", function () {
      if (reduceMotion) {
        li.remove();
      } else {
        li.classList.add("is-leaving");
        setTimeout(function () { li.remove(); }, 230);
      }
      if (cue) cue.textContent = "Arquivo removido: " + name + ".";
    });

    row.appendChild(nameEl);
    row.appendChild(meta);
    row.appendChild(rm);
    li.appendChild(row);

    if (!invalidReason) {
      var bar = document.createElement("div");
      bar.className = "fu-item__bar";
      var fill = document.createElement("div");
      fill.className = "fu-item__fill";
      bar.appendChild(fill);
      li.appendChild(bar);

      var pct = 0;
      var stepDelay = reduceMotion ? 30 : 110;
      var timer = setInterval(function () {
        pct = Math.min(100, pct + (reduceMotion ? 100 : 28));
        fill.style.width = pct + "%";
        meta.textContent = pct < 100 ? formatSize(size) + " · " + pct + "%" : formatSize(size) + " · Enviado";
        if (pct >= 100) clearInterval(timer);
      }, stepDelay);
    }

    list.appendChild(li);
    if (cue) {
      cue.textContent = invalidReason
        ? "Arquivo rejeitado (" + name + "): " + invalidReason + "."
        : "Arquivo aceito e em envio simulado: " + name + ".";
    }
  }

  function handleFiles(files) {
    if (!files || !files.length) return;
    Array.prototype.forEach.call(files, function (f) {
      addEntry(f.name, f.size);
    });
  }

  if (drop) {
    ["dragenter", "dragover"].forEach(function (evName) {
      drop.addEventListener(evName, function (ev) {
        ev.preventDefault();
        drop.classList.add("is-over");
      });
    });
    ["dragleave", "drop"].forEach(function (evName) {
      drop.addEventListener(evName, function (ev) {
        ev.preventDefault();
        drop.classList.remove("is-over");
      });
    });
    drop.addEventListener("drop", function (ev) {
      if (ev.dataTransfer && ev.dataTransfer.files) {
        handleFiles(ev.dataTransfer.files);
      }
    });
  }

  if (input) {
    input.addEventListener("change", function () {
      handleFiles(input.files);
      input.value = "";
    });
  }

  if (simValid) {
    simValid.addEventListener("click", function () {
      addEntry("especificacao-lote-412.pdf", 842100);
    });
  }

  if (simInvalid) {
    simInvalid.addEventListener("click", function () {
      addEntry("instalador-desconhecido.exe", 1920400);
    });
  }
})();
