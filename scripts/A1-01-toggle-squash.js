/* ============================================================
   A1-01 · Toggle squash
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="toggle-squash"]
   Arquivos: styles/A1-01-toggle-squash.css + scripts/A1-01-toggle-squash.js
   HTML: <section id="toggle-squash"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-01-toggle-squash.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="toggle-squash"]
   Estado ligado: class .is-on + aria-checked="true"
   .is-squashing dura um ciclo de sq-squash (560ms) e sai.
   Com prefers-reduced-motion, só troca o estado.
   Space e Enter já ativam o <button>. Não há keydown extra.

   O QUE É E QUANDO USAR
   - Descrição: O interruptor esmaga no clique e o knob viaja como borracha, sem sair do trilho.
   - Objetivo: Confirmar visualmente uma alternância booleana frequente com resposta tátil orgânica (esmagamento elástico do trilho) sem atrasar a troca de estado.
   - Casos de utilização:
     - Preferências imediatas de liga/desliga (ex.: notificações, som, modo compacto).
     - Configurações reversíveis acionadas com alta frequência em painéis de aplicação.
     - Quando não usar: Ações destrutivas ou difíceis de desfazer — prefira hold-to-confirm (A1-02).

   COMPORTAMENTO
   - Funcionamento:
     - Inicialização: busca [data-pattern="toggle-squash"], [data-sq-toggle], [data-sq-state] e .sq__track; lê window.matchMedia('(prefers-reduced-motion: reduce)').
     - Ativação (click): inverte aria-checked !== 'true', chama setOn(next) para sincronizar .is-on, aria-checked e o texto de [data-sq-state].
     - Ciclo elástico: se reduce.matches for falso, remove .is-squashing, força reflow com void track.offsetWidth e reaplica .is-squashing para disparar sq-squash (560ms).
     - Encerramento (animationend no .sq__track): remove .is-squashing deixando o botão pronto para o próximo clique.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Desligado (repouso) | aria-checked="false" (sem .is-on) | Trilho em --sq-off, knob em translate: 0 0. |
   | Ligado | .is-on + aria-checked="true" | Trilho em --sq-on (280ms ease), knob em translate: 44px 0 (520ms cubic-bezier(0.34, 1.4, 0.64, 1)). |
   | Esmagando (transitório) | .is-squashing em .sq__button | .sq__track roda @keyframes sq-squash (560ms linear: 1→1.14/0.78→0.97/1.07→1); removido no animationend. |

   - Eventos: click, animationend — registrados no escopo de [data-pattern="toggle-squash"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: O trilho achata e estica num ciclo de 560 ms. O knob só anda no translate e herda o squash do pai. scale e translate não se apagam.
   - Transições: transition: background-color 280ms ease;; transition: translate 520ms cubic-bezier(0.34, 1.4, 0.64, 1);; transition: none;; animation: sq-squash 560ms linear;; animation: none;; Keyframes: @keyframes sq-squash
   - Lógica / Pseudocódigo real:

       onClick(button):
       next = button.getAttribute("aria-checked") !== "true"
       button.classList.toggle("is-on", next)
       button.setAttribute("aria-checked", next ? "true" : "false")
       updateCue(next)
       if !prefersReducedMotion && track:
       button.classList.remove("is-squashing")
       void track.offsetWidth // reinicia keyframe em cliques rápidos
       button.classList.add("is-squashing")

       onAnimationEnd(track):
       button.classList.remove("is-squashing")

   - Regras:
     - .is-on e aria-checked="true" caminham sempre juntos em setOn(on).
     - O knob nunca aplica scale próprio; ele herda o squash do pai .sq__track enquanto anima apenas translate.
     - Não há listener keydown extra porque <button> nativo já dispara click com Space e Enter.
   - Exceções:
     - Cliques rápidos antes de 560ms: remover .is-squashing + void track.offsetWidth + reaplicar reinicia o keyframe sem travar.
     - Com prefers-reduced-motion: reduce: JS retorna antes de aplicar .is-squashing e CSS zera transition do knob e animation do trilho.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>.
   - ARIA: Papéis: role="switch". Atributos: aria-checked.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-checked) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="toggle-squash"] .sq__knob { transition: none; } [data-pattern="toggle-squash"] .sq__button.is-squashing .sq__track { animation: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-01-toggle-squash.css
     - scripts/A1-01-toggle-squash.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --sq-off | #e4dcd0 | / [data-pattern="toggle-squash"] |
   | --sq-on | var(--pine, #1e4a42) | / [data-pattern="toggle-squash"] |
   | --sq-knob | var(--white, #fffcf7) | / [data-pattern="toggle-squash"] |
   | --sq-ink | var(--ink, #1c1714) | / [data-pattern="toggle-squash"] |

   - Instalação:
     1. Copie styles/A1-01-toggle-squash.css e scripts/A1-01-toggle-squash.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-01-toggle-squash.css"> e <script src="scripts/A1-01-toggle-squash.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="toggle-squash">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="toggle-squash"] (e em html.is-dark [data-pattern="toggle-squash"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="toggle-squash"], os atributos data-* usados pelo JS (data-pattern, data-sq-toggle, data-sq-state) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Usar transform: translateX(...) no knob junto com transform: scale(...) no mesmo elemento, fazendo uma propriedade sobrescrever a outra.
     - Esquecer de sincronizar aria-checked junto com .is-on.
   - Implementações incorretas:
     - Construir o switch com <div> clicável sem role="switch" e sem <button type="button">.
     - Calcular o deslocamento do knob em % em vez de 96 - 6 - 6 - 40 = 44px.
   - Comportamentos a preservar:
     - Separação de propriedades CSS individuais (translate no knob, scale no trilho).
     - Curva de overshoot cubic-bezier(0.34, 1.4, 0.64, 1) de 520ms no knob combinada aos 560ms do trilho.
   - Limitações:
     - O deslocamento 44px assume trilho de 96px, padding: 6px e knob de 40px; alterar essas medidas exige recalcular translate.
     - O script inicializa apenas a primeira ocorrência de [data-pattern="toggle-squash"] na página.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="toggle-squash"]');
  if (!root) return;

  var button = root.querySelector("[data-sq-toggle]");
  var cue = root.querySelector("[data-sq-state]");
  var track = root.querySelector(".sq__track");
  if (!button) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function setOn(on) {
    button.classList.toggle("is-on", on);
    button.setAttribute("aria-checked", on ? "true" : "false");
    if (cue) {
      cue.textContent = on
        ? "Ligadas. O knob viajou espremido dentro do trilho."
        : "Desligadas. Clique de novo para ver o esmagamento.";
    }
  }

  button.addEventListener("click", function () {
    var next = button.getAttribute("aria-checked") !== "true";
    setOn(next);
    if (reduce.matches || !track) return;
    button.classList.remove("is-squashing");
    void track.offsetWidth;
    button.classList.add("is-squashing");
  });

  if (track) {
    track.addEventListener("animationend", function () {
      button.classList.remove("is-squashing");
    });
  }
})();
