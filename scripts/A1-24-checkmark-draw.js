/* ============================================================
   A1-24 · Checkmark draw
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="checkmark-draw"]
   Arquivos: styles/A1-24-checkmark-draw.css + scripts/A1-24-checkmark-draw.js
   HTML: <section id="checkmark-draw"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-24-checkmark-draw.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="checkmark-draw"]
   Conferir desenha o visto e, no fim, a tinta vira verde.
   Recusar desenha o xis e a tinta vira vermelho.
   O círculo fecha antes da marca. aria-busy enquanto corre.

   O QUE É E QUANDO USAR
   - Descrição: A validação pede um instante. O círculo se fecha e desenha o visto, ou o xis. No fim do traço, a tinta vira verde ou vermelho.
   - Objetivo: Desenhar um anel circular SVG que primeiro se fecha e só então traça o visto (verde) ou o xis (vermelho), tingindo o selo ao final do gesto.
   - Casos de utilização:
     - Confirmação de pagamento, envio concluído, aprovação ou recusa de operação.
     - Feedback visual claro de resultado binário (sucesso vs erro) com ritmo legível.
     - Quando não usar: Validação inline de campo de formulário (use input-shake A1-18).

   COMPORTAMENTO
   - Funcionamento:
     - Disparo (click em [data-ck-run]): limpa timers/classes anteriores, define aria-busy="true", aplica .is-ok ou .is-bad + .is-run.
     - Sequência temporal: anel fecha em RING_MS = 820ms, marca (visto/xis) desenha em MARK_MS = 360ms, e aos COLOR_MS = 1100ms aplica .is-dyed tingindo em --ck-ok ou --ck-bad e limpa aria-busy.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Rodando (sucesso / erro) | .is-run + (.is-ok ou .is-bad) + aria-busy="true" | Anel fecha (820ms) seguido pelo traço da marca (360ms). |
   | Tingido (final) | .is-dyed + aria-busy="false" | Aos 1100ms a tinta muda para --ck-ok (verde) ou --ck-bad (vermelho). |

   - Eventos: click — registrados no escopo de [data-pattern="checkmark-draw"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: O anel usa pathLength="1" e fecha em cerca de 800 ms. Depois entra .is-ok ou .is-bad e a marca se desenha, ainda na tinta. No fim do traço, .is-dyed leva a cor devagar: verde no visto, vermelho no xis. aria-busy enquanto corre. Conferir e Recusar existem para os dois desenhos caberem na referência.
   - Transições: transition: color 0s;; transition: stroke-dashoffset 800ms ease;; transition: stroke-dashoffset 320ms ease;; transition: color 1100ms cubic-bezier(0.33, 0.08, 0.24, 1);; transition: none;
   - Lógica / Pseudocódigo real:

       RING_MS = 820; MARK_MS = 360; COLOR_MS = 1100
       run(kind): // "ok" | "bad"
       clearTimeout(timer); resetClasses()
       if reduce.matches:
       add(".is-" + kind, ".is-dyed"); finish(kind); return
       el.setAttribute("aria-busy", "true")
       add(".is-" + kind, ".is-run")
       timer = setTimeout(() => { add(".is-dyed"); finish(kind) }, COLOR_MS)

   - Regras:
     - O círculo sempre completa antes da marca interna começar a desenhar.
     - Cor final só entra em .is-dyed (COLOR_MS = 1100ms), mantendo contraste adaptado em html.is-dark (--ck-ok: #8ed4a8, --ck-bad: #f0a097).
     - aria-busy permanece ativo durante o desenho e anuncia o desfecho em [data-ck-status].
   - Exceções:
     - Clique no outro botão durante a animação: clearTimeout(timer) + reset imediato evita estados misturados (.is-ok + .is-bad juntos).
     - Reduced motion: pula o desenho e mostra direto a marca final tingida.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <svg>, <circle>, <path>, <g>, <button>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-hidden, aria-busy.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-busy) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="checkmark-draw"] .ck.is-run .ck__ring, [data-pattern="checkmark-draw"] .ck.is-ok .ck__ok, [data-pattern="checkmark-draw"] .ck.is-bad .ck__bad path { transition: none; stroke-dashoffset: 0; } [data-pattern="checkmark-draw"] .ck.is-dyed.is-ok .ck__svg, [data-patter
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-24-checkmark-draw.css
     - scripts/A1-24-checkmark-draw.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --ck-ink | var(--ink, #1c1714) | / [data-pattern="checkmark-draw"] |
   | --ck-soft | var(--ink-soft, #5e564e) | / [data-pattern="checkmark-draw"] |
   | --ck-ok | #2c7a48 | / [data-pattern="checkmark-draw"] |
   | --ck-bad | #c43732 | / [data-pattern="checkmark-draw"] |
   | --ck-ok | #8ed4a8 | html.is-dark [data-pattern="checkmark-draw"] |
   | --ck-bad | #f0a097 | html.is-dark [data-pattern="checkmark-draw"] |

   - Instalação:
     1. Copie styles/A1-24-checkmark-draw.css e scripts/A1-24-checkmark-draw.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-24-checkmark-draw.css"> e <script src="scripts/A1-24-checkmark-draw.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="checkmark-draw">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="checkmark-draw"] (e em html.is-dark [data-pattern="checkmark-draw"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="checkmark-draw"], os atributos data-* usados pelo JS (data-pattern, data-ck, data-ck-status, data-ck-run) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Deixar .is-ok e .is-bad ligadas ao mesmo tempo ao alternar rápido.
     - Usar verde/vermelho escuro no tema escuro sem override de contraste (html.is-dark).
   - Implementações incorretas:
     - Comunicar sucesso/erro apenas pela cor sem mudar o símbolo (visto vs xis) e sem texto em [data-ck-status].
   - Comportamentos a preservar:
     - Ritmo RING_MS=820 → MARK_MS=360 → COLOR_MS=1100.
     - Overrides claros de --ck-ok e --ck-bad em html.is-dark.
   - Limitações:
     - Projetado para resultado binário (ok / bad).

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var RING_MS = 820;
  var MARK_MS = 360;
  var COLOR_MS = 1100;

  var root = document.querySelector('[data-pattern="checkmark-draw"]');
  if (!root) return;

  var wrap = root.querySelector("[data-ck]");
  var status = root.querySelector("[data-ck-status]");
  if (!wrap) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var timer = 0;
  var busy = false;

  function say(text) {
    if (status) status.textContent = text;
  }

  function dye(kind) {
    wrap.classList.add("is-dyed");
    say(kind === "ok" ? "Aprovado." : "Recusado.");
    if (reduce.matches) {
      busy = false;
      wrap.removeAttribute("aria-busy");
      return;
    }
    timer = window.setTimeout(function () {
      busy = false;
      wrap.removeAttribute("aria-busy");
    }, COLOR_MS);
  }

  function finish(kind) {
    wrap.classList.add(kind === "ok" ? "is-ok" : "is-bad");
    if (reduce.matches) {
      dye(kind);
      return;
    }
    timer = window.setTimeout(function () { dye(kind); }, MARK_MS);
  }

  root.addEventListener("click", function (event) {
    var button = event.target.closest("[data-ck-run]");
    if (!button || busy) return;
    var kind = button.dataset.ckRun;
    window.clearTimeout(timer);
    busy = true;
    wrap.setAttribute("aria-busy", "true");
    wrap.classList.remove("is-run", "is-ok", "is-bad", "is-dyed");
    void wrap.offsetWidth;
    wrap.classList.add("is-run");
    say("Conferindo...");
    if (reduce.matches) {
      finish(kind);
      return;
    }
    timer = window.setTimeout(function () { finish(kind); }, RING_MS);
  });
})();
