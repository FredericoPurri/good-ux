/* ============================================================
   A1-18 · Input shake
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="input-shake"]
   Arquivos: styles/A1-18-input-shake.css + scripts/A1-18-input-shake.js
   HTML: <section id="input-shake"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-18-input-shake.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="input-shake"]
   RULE: uma letra e dois números. A12 passa. 12A não.
   A vibração é a classe .is-shake no campo, no envio.
   Ela sai no animationend para poder repetir.
   Digitar um valor válido limpa o erro sem vibrar.
   Reduced motion não adiciona .is-shake.

   O QUE É E QUANDO USAR
   - Descrição: O valor foi recusado. Só o campo vibra, no envio. A frase fica quieta embaixo e o botão não entra na dança.
   - Objetivo: Comunicar erro de validação no envio com uma vibração horizontal curta e imediata no campo, acalmando-o assim que o usuário corrige o valor.
   - Casos de utilização:
     - Campos de código, cupom, senha ou validação curta onde o erro precisa chamar atenção sem abrir alerta modal.
     - Formulários com feedback instantâneo de correção enquanto o usuário digita.
     - Quando não usar: Erros de formulário extenso com múltiplos campos inválidos (prefira sumário de erros focado no topo).

   COMPORTAMENTO
   - Funcionamento:
     - Envio (submit): previne envio real; testa accepted(input.value). Se válido, aplica .is-valid e aria-invalid="false"; se inválido, aplica .is-invalid, aria-invalid="true", exibe [data-sk-error] e chama shake().
     - Vibração (shake()): se !reduce.matches, remove .is-shake, força reflow (offsetWidth) e reaplica .is-shake (animação sk-shake).
     - Fim da vibração (animationend): remove .is-shake para permitir nova vibração em erro repetido.
     - Digitação (input): se o valor passar a ser aceito, calm(true) limpa o estado de erro e aplica .is-valid.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Neutro | Sem .is-invalid nem .is-valid | Borda padrão, erro oculto. |
   | Inválido + Vibrando | .is-invalid + .is-shake + aria-invalid="true" | Borda --sk-bad, mensagem [data-sk-error] visível e @keyframes sk-shake horizontal. |
   | Válido | .is-valid + aria-invalid="false" | Borda --sk-good, erro limpo. |

   - Eventos: animationend, input, submit — registrados no escopo de [data-pattern="input-shake"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: A classe .is-shake mora no envelope do input, por 420 ms, e sai no animationend para poder repetir. A regra é uma letra e dois números. Digitar um valor válido tira o vermelho sem vibrar de novo. O envio é que vibra.
   - Transições: animation: sk-shake 420ms ease;; animation: none;; Keyframes: @keyframes sk-shake
   - Lógica / Pseudocódigo real:

       RULE = /^[A-Za-z]\d{2}$/
       onSubmit(e):
       e.preventDefault()
       if accepted(input.value): calm(true)
       else:
       calm(false) // .is-invalid + aria-invalid="true" + erro
       if !reduce.matches: restartClass(field, "is-shake")

       onInput():
       if accepted(input.value): calm(true)

   - Regras:
     - .is-shake é sempre removida no animationend para que envios consecutivos inválidos voltem a vibrar.
     - aria-invalid e aria-describedby mantêm leitores de tela sincronizados com a mensagem [data-sk-error].
     - Com prefers-reduced-motion: reduce, o campo marca erro por cor e texto sem vibrar.
   - Exceções:
     - Envios repetidos inválidos: remove('is-shake') + reflow + add('is-shake') reinicia a vibração.
     - Correção ao digitar: limpa .is-invalid imediatamente sem exigir novo submit.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <form>, <label>, <input>, <button>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-describedby, aria-invalid.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-invalid) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="input-shake"] .sk__field.is-shake { animation: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-18-input-shake.css
     - scripts/A1-18-input-shake.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --sk-ink | var(--ink, #1c1714) | / [data-pattern="input-shake"] |
   | --sk-paper | var(--white, #fffcf7) | / [data-pattern="input-shake"] |
   | --sk-bad | var(--terracotta, #c24b32) | / [data-pattern="input-shake"] |
   | --sk-good | var(--pine, #1e4a42) | / [data-pattern="input-shake"] |

   - Instalação:
     1. Copie styles/A1-18-input-shake.css e scripts/A1-18-input-shake.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-18-input-shake.css"> e <script src="scripts/A1-18-input-shake.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="input-shake">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="input-shake"] (e em html.is-dark [data-pattern="input-shake"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="input-shake"], os atributos data-* usados pelo JS (data-pattern, data-sk, data-sk-field, data-sk-input, data-sk-error, data-sk-status) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Deixar .is-shake presa no elemento — no segundo erro o campo não vibra mais.
     - Confiar só na vibração sem exibir mensagem de erro ligada por aria-describedby.
   - Implementações incorretas:
     - Vibrar a tela ou o formulário inteiro em vez de apenas o campo com erro.
     - Validar com erro agressivo antes do primeiro envio.
   - Comportamentos a preservar:
     - Remoção de .is-shake no animationend.
     - Transição imediata para .is-valid assim que o usuário corrige.
   - Limitações:
     - A regex de demonstração (1 letra + 2 números) está hardcoded no JS — substituir pela regra real do produto.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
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
