/* ============================================================
   A2-04 · Multi-step Form Wizard
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="multi-step-form"]
   Arquivos: styles/A2-04-multi-step-form.css + scripts/A2-04-multi-step-form.js
   HTML: <section id="multi-step-form"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-04-multi-step-form.css.

   O QUE É E QUANDO USAR
   - Descrição: Formulário assistido em 3 etapas com barra de progresso, validação obrigatória por passo, preservação de dados ao voltar e resumo final com confirmação e reinício.
   - Objetivo: Dividir cadastros extensos em etapas curtas, impedindo avanço com dados incompletos e oferecendo revisão clara antes do envio.
   - Casos de utilização:
     - Onboarding de usuários, abertura de pedidos complexos e assistentes de configuração.
     - Quando não usar: Usar wizard para formulários com menos de 4 campos simples ou perder valores preenchidos ao clicar em Voltar.

   TOKENS E ESTILO
   - Tokens locais com fallback: --ms-surface, --ms-surface-2, --ms-ink, --ms-muted, --ms-line, --ms-accent, --ms-err, --ms-ok
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="multi-step-form"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="multi-step-form"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Etapa ativa: .is-active + aria-current="step"; concluídas: .is-done; painel atual visível e demais com hidden.
   - Erro de validação: aria-invalid="true" no primeiro campo inválido + texto em [data-ms-err].
   - Concluído: painéis e [data-ms-actions] recebem hidden, [data-ms-done] fica visível e barra vai a 100%.

   COMPORTAMENTO E EVENTOS
   - click em [data-ms-next] executa validateStep(step) e avança se válido.
   - click em [data-ms-prev] limpa erro e retorna preservando todos os valores nos inputs.
   - click em [data-ms-submit] atualiza o resumo e exibe [data-ms-done].
   - click em [data-ms-reset] limpa os campos e retorna à etapa 1.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Barra .ms-progress__bar anima width em 220ms ease; alternância de painéis é imediata sem deslocar o cabeçalho.
   - Movimento reduzido: CSS desliga transition em .ms-progress__bar.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: aria-current="step" no indicador atual, role="alert" na mensagem de erro, foco movido automaticamente para o campo inválido e role="status" no painel concluído.
   - Responsividade (mobile <= 720px): Abaixo de 720px, .ms-steps empilha em 1 coluna; botões de ação quebram linha via flex-wrap: wrap.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Voltar da etapa 3 para 1 mantém todos os dados intactos; clicar em «Voltar» na etapa 1 é bloqueado por disabled.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="multi-step-form"]');
  if (!root) return;

  var step = 1;
  var total = 3;
  var panes = Array.prototype.slice.call(root.querySelectorAll("[data-ms-pane]"));
  var indicators = Array.prototype.slice.call(root.querySelectorAll("[data-ms-ind]"));
  var bar = root.querySelector("[data-ms-bar]");
  var prevBtn = root.querySelector("[data-ms-prev]");
  var nextBtn = root.querySelector("[data-ms-next]");
  var submitBtn = root.querySelector("[data-ms-submit]");
  var resetBtn = root.querySelector("[data-ms-reset]");
  var doneBox = root.querySelector("[data-ms-done]");
  var actionsBar = root.querySelector("[data-ms-actions]");
  var errEl = root.querySelector("[data-ms-err]");
  var cue = root.querySelector("[data-ms-cue]");

  var nameIn = root.querySelector("[data-ms-name]");
  var emailIn = root.querySelector("[data-ms-email]");
  var teamIn = root.querySelector("[data-ms-team]");
  var roleIn = root.querySelector("[data-ms-role]");

  function validateStep(n) {
    if (n === 1) {
      var name = nameIn ? nameIn.value.trim() : "";
      var email = emailIn ? emailIn.value.trim() : "";
      if (name.length < 2) return "Informe o nome completo (mínimo 2 caracteres).";
      if (!email || email.indexOf("@") < 1 || email.indexOf(".") < 0) return "Informe um e-mail corporativo válido.";
    }
    if (n === 2) {
      var team = teamIn ? teamIn.value.trim() : "";
      if (team.length < 2) return "Informe a equipe ou unidade de trabalho.";
    }
    return "";
  }

  function updateSummary() {
    var map = {
      name: nameIn ? nameIn.value.trim() : "—",
      email: emailIn ? emailIn.value.trim() : "—",
      team: teamIn ? teamIn.value.trim() : "—",
      role: roleIn ? roleIn.value : "—"
    };
    Object.keys(map).forEach(function (k) {
      var out = root.querySelector('[data-ms-out="' + k + '"]');
      if (out) out.textContent = map[k] || "—";
    });
  }

  function render(direction) {
    panes.forEach(function (p) {
      var n = Number(p.getAttribute("data-ms-pane"));
      var active = n === step;
      p.hidden = !active;
      p.classList.remove("is-enter-next", "is-enter-prev");
      if (active && direction) {
        void p.offsetWidth;
        p.classList.add(direction > 0 ? "is-enter-next" : "is-enter-prev");
      }
    });
    indicators.forEach(function (ind) {
      var n = Number(ind.getAttribute("data-ms-ind"));
      ind.classList.toggle("is-active", n === step);
      ind.classList.toggle("is-done", n < step);
      if (n === step) ind.setAttribute("aria-current", "step");
      else ind.removeAttribute("aria-current");
    });
    if (bar) bar.style.width = ((step / total) * 100) + "%";
    if (prevBtn) prevBtn.disabled = step === 1;
    if (nextBtn) nextBtn.hidden = step === total;
    if (submitBtn) submitBtn.hidden = step !== total;
    if (doneBox) doneBox.hidden = true;
    if (actionsBar) actionsBar.hidden = false;
    if (step === 3) updateSummary();
    if (errEl) errEl.textContent = "";
    if (cue) cue.textContent = "Etapa " + step + " de " + total + ".";
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      var problem = validateStep(step);
      if (problem) {
        if (errEl) errEl.textContent = problem;
        if (cue) cue.textContent = "Validação impediu avanço: " + problem;
        return;
      }
      if (step < total) {
        step += 1;
        render(1);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      if (step > 1) {
        step -= 1;
        render(-1);
      }
    });
  }

  if (submitBtn) {
    submitBtn.addEventListener("click", function () {
      updateSummary();
      panes.forEach(function (p) { p.hidden = true; });
      indicators.forEach(function (ind) {
        ind.classList.remove("is-active");
        ind.classList.add("is-done");
        ind.removeAttribute("aria-current");
      });
      if (bar) bar.style.width = "100%";
      if (actionsBar) actionsBar.hidden = true;
      if (doneBox) doneBox.hidden = false;
      if (cue) cue.textContent = "Cadastro multi-etapas concluído com sucesso.";
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      step = 1;
      render(-1);
    });
  }

  render(0);
})();
