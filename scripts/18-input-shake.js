/* ============================================================
   18 · Input shake
   Escopo: [data-pattern="input-shake"]
   RULE: uma letra e dois números. A12 passa. 12A não.
   A vibração é a classe .is-shake no campo, no envio.
   Ela sai no animationend para poder repetir.
   Digitar um valor válido limpa o erro sem vibrar.
   Reduced motion não adiciona .is-shake.
   ============================================================ */
(function () {
  "use strict";

  var RULE = /^[A-Za-z]\d{2}$/;

  var root = document.querySelector('[data-pattern="input-shake"]');
  if (!root) return;

  var form = root.querySelector("[data-sk]");
  var field = root.querySelector("[data-sk-field]");
  var input = root.querySelector("[data-sk-input]");
  var error = root.querySelector("[data-sk-error]");
  var cue = root.querySelector("[data-sk-status]");
  if (!form || !field || !input) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function accepted(value) {
    return RULE.test(value.trim());
  }

  function calm(ok) {
    field.classList.remove("is-shake");
    field.classList.toggle("is-valid", ok);
    field.classList.remove("is-invalid");
    input.setAttribute("aria-invalid", "false");
    if (error) error.textContent = "";
  }

  function shake() {
    field.classList.remove("is-valid");
    field.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    if (error) error.textContent = "Use uma letra e dois números.";
    say("Só o campo vibrou.");
    if (reduce.matches) return;
    field.classList.remove("is-shake");
    void field.offsetWidth;
    field.classList.add("is-shake");
  }

  field.addEventListener("animationend", function (event) {
    if (event.animationName !== "sk-shake") return;
    field.classList.remove("is-shake");
  });

  input.addEventListener("input", function () {
    if (input.getAttribute("aria-invalid") !== "true") return;
    if (!accepted(input.value)) return;
    calm(false);
    say(input.value.trim() + " está pronto para conferir.");
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var text = input.value.trim();
    if (!accepted(text)) {
      shake();
      input.focus();
      return;
    }
    calm(true);
    say("Mesa " + text + " anotada. Sem vibração.");
  });
})();
