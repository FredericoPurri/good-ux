/* ============================================================
   A2-03 · Text Inputs, Textarea, Masks & Validation States
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="form-inputs-masks"]
   Arquivos: styles/A2-03-form-inputs-masks.css + scripts/A2-03-form-inputs-masks.js
   HTML: <section id="form-inputs-masks"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-03-form-inputs-masks.css.

   O QUE É E QUANDO USAR
   - Descrição: Campos de texto com máscaras reais ao digitar (CPF, telefone e moeda BRL), textarea com contador de caracteres e estados de validação (neutro, foco, erro e sucesso).
   - Objetivo: Formatar entradas brasileiras comuns em tempo real sem bibliotecas externas e comunicar estados de erro/sucesso de forma acessível.
   - Casos de utilização:
     - Formulários de cadastro de cliente, cobrança e observações de pedidos.
     - Validação inline imediata com aria-invalid e mensagem associada por aria-describedby.
     - Quando não usar: Exibir erro somente pela cor da borda sem texto explicativo ou bloquear colagem de números já formatados.

   TOKENS E ESTILO
   - Tokens locais com fallback: --fm-surface, --fm-surface-2, --fm-ink, --fm-muted, --fm-line, --fm-accent, --fm-err, --fm-ok
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="form-inputs-masks"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="form-inputs-masks"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Neutro (sem classe extra, sem aria-invalid).
   - Foco (.is-focus ou :focus, anel de destaque --fm-accent).
   - Erro (.is-error, aria-invalid="true", borda e mensagem em --fm-err).
   - Sucesso (.is-success, borda e mensagem em --fm-ok).

   COMPORTAMENTO E EVENTOS
   - input em [data-fm-cpf] limpa não-dígitos, formata 000.000.000-00 e atualiza estado (vazio=neutro, <11=erro, 11=sucesso).
   - input em [data-fm-phone] formata (00) 00000-0000.
   - input em [data-fm-money] formata R$ 0,00 com separador de milhar.
   - input em [data-fm-notes] atualiza [data-fm-counter] (N/160).
   - click em [data-fm-demo-state] alterna a demonstração de estado e aria-pressed.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Transição de 150ms em border-color e box-shadow; altura da .fm-help reservada com min-height: 1.1em para zero CLS.
   - Movimento reduzido: CSS remove transition em .fm-input e .fm-textarea.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: <label for> em todos os campos, inputmode="numeric", aria-invalid="true" no erro e aria-describedby apontando para a ajuda/erro.
   - Responsividade (mobile <= 720px): .fm-grid passa de 2 colunas para 1 coluna abaixo de 720px; inputs com width: 100%; box-sizing: border-box.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Colar caracteres não numéricos ou exceder 11 dígitos é sanitizado com replace(/\D/g, '').slice(0, 11) sem quebrar a formatação.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="form-inputs-masks"]');
  if (!root) return;

  var cue = root.querySelector("[data-fm-cue]");
  var cpfIn = root.querySelector("[data-fm-cpf]");
  var cpfHelp = root.querySelector("[data-fm-cpf-help]");
  var phoneIn = root.querySelector("[data-fm-phone]");
  var moneyIn = root.querySelector("[data-fm-money]");
  var dateIn = root.querySelector("[data-fm-date]");
  var dateHelp = root.querySelector("[data-fm-date-help]");
  var notesIn = root.querySelector("[data-fm-notes]");
  var counter = root.querySelector("[data-fm-counter]");
  var demoBtns = Array.prototype.slice.call(root.querySelectorAll("[data-fm-demo-state]"));

  function onlyDigits(s) {
    return String(s || "").replace(/\D+/g, "");
  }

  function formatCPF(raw) {
    var d = onlyDigits(raw).slice(0, 11);
    if (d.length <= 3) return d;
    if (d.length <= 6) return d.slice(0, 3) + "." + d.slice(3);
    if (d.length <= 9) return d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6);
    return d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6, 9) + "-" + d.slice(9);
  }

  function formatPhone(raw) {
    var d = onlyDigits(raw).slice(0, 11);
    if (d.length === 0) return "";
    if (d.length <= 2) return "(" + d;
    if (d.length <= 7) return "(" + d.slice(0, 2) + ") " + d.slice(2);
    return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
  }

  function formatBRL(raw) {
    var d = onlyDigits(raw).slice(0, 11);
    var cents = d ? parseInt(d, 10) : 0;
    var reais = (cents / 100).toFixed(2).replace(".", ",");
    var parts = reais.split(",");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return "R$ " + parts[0] + "," + parts[1];
  }

  function formatDate(raw) {
    var d = onlyDigits(raw).slice(0, 8);
    if (d.length <= 2) return d;
    if (d.length <= 4) return d.slice(0, 2) + "/" + d.slice(2);
    return d.slice(0, 2) + "/" + d.slice(2, 4) + "/" + d.slice(4);
  }

  function triggerShake(el) {
    if (!el) return;
    el.classList.remove("is-shaking");
    void el.offsetWidth;
    el.classList.add("is-shaking");
  }

  function setCpfState(state, message) {
    if (!cpfIn || !cpfHelp) return;
    cpfIn.classList.remove("is-focus-demo", "is-error", "is-success");
    cpfHelp.classList.remove("is-error", "is-success");
    cpfIn.removeAttribute("aria-invalid");
    if (state === "focus") {
      cpfIn.classList.add("is-focus-demo");
    } else if (state === "error") {
      cpfIn.classList.add("is-error");
      cpfHelp.classList.add("is-error");
      cpfIn.setAttribute("aria-invalid", "true");
      triggerShake(cpfIn);
    } else if (state === "success") {
      cpfIn.classList.add("is-success");
      cpfHelp.classList.add("is-success");
    }
    if (message) cpfHelp.textContent = message;
  }

  if (cpfIn) {
    cpfIn.addEventListener("input", function () {
      cpfIn.value = formatCPF(cpfIn.value);
      var d = onlyDigits(cpfIn.value);
      if (d.length === 0) {
        setCpfState("neutral", "Formato esperado: 000.000.000-00.");
      } else if (d.length < 11) {
        setCpfState("error", "Faltam " + (11 - d.length) + " dígitos para completar o CPF.");
      } else {
        setCpfState("success", "CPF completo e formatado.");
      }
      if (cue) cue.textContent = "CPF formatado: " + (cpfIn.value || "vazio") + ".";
    });
  }

  if (phoneIn) {
    phoneIn.addEventListener("input", function () {
      phoneIn.value = formatPhone(phoneIn.value);
      var d = onlyDigits(phoneIn.value);
      phoneIn.classList.toggle("is-success", d.length === 11);
      phoneIn.classList.toggle("is-error", d.length > 0 && d.length < 10);
      if (cue) cue.textContent = "Telefone formatado: " + (phoneIn.value || "vazio") + ".";
    });
  }

  if (moneyIn) {
    moneyIn.addEventListener("input", function () {
      moneyIn.value = formatBRL(moneyIn.value);
      var d = onlyDigits(moneyIn.value);
      moneyIn.classList.toggle("is-success", parseInt(d || "0", 10) > 0);
      if (cue) cue.textContent = "Valor formatado: " + moneyIn.value + ".";
    });
  }

  if (dateIn) {
    dateIn.addEventListener("input", function () {
      dateIn.value = formatDate(dateIn.value);
      var d = onlyDigits(dateIn.value);
      dateIn.classList.remove("is-error", "is-success");
      if (dateHelp) dateHelp.classList.remove("is-error", "is-success");
      if (d.length === 8) {
        var day = parseInt(d.slice(0, 2), 10);
        var mon = parseInt(d.slice(2, 4), 10);
        var yr = parseInt(d.slice(4, 8), 10);
        var ok = day >= 1 && day <= 31 && mon >= 1 && mon <= 12 && yr >= 1900 && yr <= 2100;
        if (ok) {
          dateIn.classList.add("is-success");
          if (dateHelp) {
            dateHelp.classList.add("is-success");
            dateHelp.textContent = "Data válida: " + dateIn.value + ".";
          }
        } else {
          dateIn.classList.add("is-error");
          triggerShake(dateIn);
          if (dateHelp) {
            dateHelp.classList.add("is-error");
            dateHelp.textContent = "Data inválida. Use dia 01–31 e mês 01–12.";
          }
        }
      } else if (dateHelp) {
        dateHelp.textContent = "Valida dia e mês ao completar 8 dígitos.";
      }
      if (cue) cue.textContent = "Data: " + (dateIn.value || "vazia") + ".";
    });
  }

  if (notesIn && counter) {
    var max = Number(notesIn.getAttribute("maxlength")) || 160;
    notesIn.addEventListener("input", function () {
      var len = notesIn.value.length;
      counter.textContent = len + "/" + max;
      counter.classList.toggle("is-near", len >= max - 25);
    });
  }

  demoBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var st = btn.getAttribute("data-fm-demo-state");
      demoBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      if (st === "neutral") {
        setCpfState("neutral", "Formato esperado: 000.000.000-00.");
      } else if (st === "focus") {
        setCpfState("focus", "Campo focado com anel luminoso de contraste.");
      } else if (st === "error") {
        setCpfState("error", "CPF incompleto — informe os 11 dígitos.");
      } else if (st === "success") {
        if (cpfIn && !cpfIn.value) cpfIn.value = "123.456.789-00";
        setCpfState("success", "Documento validado com visto de confirmação.");
      }
      if (cue) cue.textContent = "Estado demonstrado no campo CPF: " + st + ".";
    });
  });
})();
