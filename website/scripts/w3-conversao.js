/* ============================================================
   ATELIER · WEBSITE · W3 — Conversão e Comunicação
   4 IIFEs independentes (cta-section, newsletter-capture,
   contact-section, trust-social-proof). 100% file:// offline.
   ============================================================ */

/* 01. CTA Section */
(function () {
  "use strict";
  const root = document.querySelector('[data-pattern="cta-section"]');
  if (!root) return;

  const status = root.querySelector("[data-cta-status]");
  const buttons = root.querySelectorAll("[data-cta-action]");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const label = btn.getAttribute("data-cta-action") || btn.textContent.trim();
      if (status) {
        status.textContent = "Ação acionada: «" + label + "» (simulação local sem navegação).";
      }
    });
  });
})();

/* 02. Newsletter Capture */
(function () {
  "use strict";
  const root = document.querySelector('[data-pattern="newsletter-capture"]');
  if (!root) return;

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateField(input, errEl, message) {
    const val = (input.value || "").trim();
    const isEmail = input.type === "email";
    const ok = isEmail ? emailRe.test(val) : val.length >= 2;
    input.setAttribute("aria-invalid", ok ? "false" : "true");
    if (errEl) errEl.textContent = ok ? "" : message;
    return ok;
  }

  /* Variação A: newsletter direta */
  const simpleForm = root.querySelector("[data-nl-simple]");
  if (simpleForm) {
    const email = simpleForm.querySelector("[data-nl-email]");
    const err = simpleForm.querySelector("[data-nl-email-err]");
    const consent = simpleForm.querySelector("[data-nl-consent]");
    const fb = simpleForm.querySelector("[data-nl-feedback]");

    if (email) {
      email.addEventListener("input", function () {
        if (email.getAttribute("aria-invalid") === "true") {
          validateField(email, err, "Informe um e-mail válido (ex.: nome@empresa.com).");
        }
      });
    }

    simpleForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const ok = email ? validateField(email, err, "Informe um e-mail válido (ex.: nome@empresa.com).") : false;
      if (!ok) {
        if (fb) {
          fb.setAttribute("data-state", "err");
          fb.textContent = "Corrija o campo de e-mail para concluir a inscrição.";
        }
        if (email) email.focus();
        return;
      }
      const opted = consent && consent.checked ? "com resumo semanal" : "apenas lançamentos essenciais";
      if (fb) {
        fb.setAttribute("data-state", "ok");
        fb.textContent = "Inscrição confirmada para " + email.value.trim() + " (" + opted + ").";
      }
      simpleForm.reset();
      if (email) email.setAttribute("aria-invalid", "false");
    });
  }

  /* Variação B: lead-gen multi-campo */
  const leadForm = root.querySelector("[data-nl-lead]");
  if (leadForm) {
    const nameEl = leadForm.querySelector("[data-nl-name]");
    const nameErr = leadForm.querySelector("[data-nl-name-err]");
    const mailEl = leadForm.querySelector("[data-nl-lead-email]");
    const mailErr = leadForm.querySelector("[data-nl-lead-email-err]");
    const topicEl = leadForm.querySelector("[data-nl-topic]");
    const topicErr = leadForm.querySelector("[data-nl-topic-err]");
    const fb = leadForm.querySelector("[data-nl-lead-feedback]");

    if (nameEl) {
      nameEl.addEventListener("input", function () {
        if (nameEl.getAttribute("aria-invalid") === "true") {
          validateField(nameEl, nameErr, "Informe seu nome (mínimo 2 caracteres).");
        }
      });
    }
    if (mailEl) {
      mailEl.addEventListener("input", function () {
        if (mailEl.getAttribute("aria-invalid") === "true") {
          validateField(mailEl, mailErr, "Informe um e-mail corporativo válido.");
        }
      });
    }
    if (topicEl) {
      topicEl.addEventListener("change", function () {
        if (topicEl.getAttribute("aria-invalid") === "true") {
          validateField(topicEl, topicErr, "Escolha um interesse principal.");
        }
      });
    }

    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const okName = nameEl ? validateField(nameEl, nameErr, "Informe seu nome (mínimo 2 caracteres).") : false;
      const okMail = mailEl ? validateField(mailEl, mailErr, "Informe um e-mail corporativo válido.") : false;
      const okTopic = topicEl ? validateField(topicEl, topicErr, "Escolha um interesse principal.") : false;
      if (!okName || !okMail || !okTopic) {
        if (fb) {
          fb.setAttribute("data-state", "err");
          fb.textContent = "Revise os campos destacados antes de enviar.";
        }
        const firstBad = leadForm.querySelector('[aria-invalid="true"]');
        if (firstBad && typeof firstBad.focus === "function") firstBad.focus();
        return;
      }
      if (fb) {
        fb.setAttribute("data-state", "ok");
        fb.textContent = "Lead registrado para " + nameEl.value.trim() + " (" + topicEl.options[topicEl.selectedIndex].text + ").";
      }
      leadForm.reset();
      [nameEl, mailEl, topicEl].forEach(function (el) {
        if (el) el.setAttribute("aria-invalid", "false");
      });
    });
  }
})();

/* 03. Contact Section */
(function () {
  "use strict";
  const root = document.querySelector('[data-pattern="contact-section"]');
  if (!root) return;

  const form = root.querySelector("[data-ct-form]");
  const nameEl = root.querySelector("[data-ct-name]");
  const subjectEl = root.querySelector("[data-ct-subject]");
  const msgEl = root.querySelector("[data-ct-message]");
  const counter = root.querySelector("[data-ct-counter]");
  const status = root.querySelector("[data-ct-status]");
  const maxLen = 280;

  function updateCounter() {
    if (!msgEl || !counter) return;
    const len = msgEl.value.length;
    counter.textContent = len + " / " + maxLen;
  }

  if (msgEl) {
    msgEl.addEventListener("input", function () {
      updateCounter();
      if (msgEl.getAttribute("aria-invalid") === "true" && msgEl.value.trim().length >= 10) {
        msgEl.setAttribute("aria-invalid", "false");
      }
    });
    updateCounter();
  }

  if (nameEl) {
    nameEl.addEventListener("input", function () {
      if (nameEl.getAttribute("aria-invalid") === "true" && nameEl.value.trim().length >= 2) {
        nameEl.setAttribute("aria-invalid", "false");
      }
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const okName = nameEl && nameEl.value.trim().length >= 2;
      const okSub = subjectEl && subjectEl.value.trim().length >= 2;
      const okMsg = msgEl && msgEl.value.trim().length >= 10;

      if (nameEl) nameEl.setAttribute("aria-invalid", okName ? "false" : "true");
      if (subjectEl) subjectEl.setAttribute("aria-invalid", okSub ? "false" : "true");
      if (msgEl) msgEl.setAttribute("aria-invalid", okMsg ? "false" : "true");

      if (!okName || !okSub || !okMsg) {
        if (status) {
          status.setAttribute("data-state", "err");
          status.textContent = "Preencha nome, assunto e uma mensagem com pelo menos 10 caracteres.";
        }
        const bad = form.querySelector('[aria-invalid="true"]');
        if (bad && typeof bad.focus === "function") bad.focus();
        return;
      }

      if (status) {
        status.setAttribute("data-state", "ok");
        status.textContent = "Mensagem enviada sobre «" + subjectEl.options[subjectEl.selectedIndex].text + "». Retorno estimado em até 2h úteis.";
      }
      form.reset();
      updateCounter();
    });
  }

  const copyStatus = root.querySelector("[data-ct-copy-status]");
  root.querySelectorAll("[data-ct-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const value = btn.getAttribute("data-ct-copy") || "";
      if (copyStatus) {
        copyStatus.textContent = "Canal selecionado: " + value + " (pronto para copiar ou acionar).";
      }
    });
  });
})();

/* 04. Trust & Social Proof */
(function () {
  "use strict";
  const root = document.querySelector('[data-pattern="trust-social-proof"]');
  if (!root) return;

  const events = [
    "Equipe de Produto em Belo Horizonte ativou o plano Estúdio há 4 min.",
    "Time de Design em Curitiba publicou 12 componentes acessíveis há 11 min.",
    "Estúdio editorial em Florianópolis concluiu auditoria WCAG AA há 19 min."
  ];
  let idx = 0;

  const activityEl = root.querySelector("[data-tr-activity]");
  const nextBtn = root.querySelector("[data-tr-next]");

  if (nextBtn && activityEl) {
    nextBtn.addEventListener("click", function () {
      idx = (idx + 1) % events.length;
      activityEl.textContent = events[idx];
    });
  }
})();
