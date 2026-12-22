/* ============================================================
   A1-30 · Offcanvas drawer
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="offcanvas"]
   Arquivos: styles/A1-30-offcanvas.css + scripts/A1-30-offcanvas.js
   HTML: <section id="offcanvas"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-30-offcanvas.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="offcanvas"]
   showModal() prende o foco e deixa o resto inert.
   O painel anima antes do close(), senão o navegador
   apaga a gaveta no primeiro frame. Escape espera a
   saída. O clique no véu só fecha se o controle deixar
   e se o ponteiro não começou dentro do painel.
   A página trava enquanto a gaveta está aberta.
   Reduced motion fecha na hora.

   O QUE É E QUANDO USAR
   - Descrição: A gaveta entra pela borda. A página fica.
   - Objetivo: Abrir uma gaveta lateral ou inferior usando <dialog> nativo (showModal()), com largura configurável, lado configurável (direita, esquerda, baixo), véu opcional e fechamento animado.
   - Casos de utilização:
     - Painéis de filtros, detalhes de item, menus mobile ou formulários laterais que preservam o contexto visual da página.
     - Gavetas inferiores (bottom sheet) em telas pequenas (<= 640px).
     - Quando não usar: Diálogos curtos centralizados (use modal-open A1-13) ou barra lateral fixa sempre visível no desktop (use sidebar-collapse A1-17).

   COMPORTAMENTO
   - Funcionamento:
     - Abertura (openFrom(button)): configura lado (right/left/bottom), mostra o painel [data-oc-pane] correspondente, chama lockPage() (preservando scrollY), executa dialog.showModal(), aplica .is-in (keyframes oc-right-in/oc-left-in/oc-bottom-in + oc-veil) e foca [data-oc-close].
     - Fechamento (click em [data-oc-close], clique fora se [data-oc-outside] ativo, ou evento cancel do Escape): intercepta cancel, aplica .is-closing (oc-*-out + oc-veil-out), espera animationend (com fallback closeTimer) e executa finish() (dialog.close(), unlockPage(), devolve foco ao gatilho).
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Aberto | dialog[open].is-in (e .is-bare se sem véu) | Gaveta encostada no lado escolhido com largura --oc-w (280/360/520px). |
   | Fechando | dialog[open].is-closing | Roda keyframe oc-*-out + oc-veil-out antes de dialog.close(). |
   | Mobile (<= 640px) | @media (max-width: 640px) | Largura limitada à viewport para nunca gerar overflow horizontal. |

   - Eventos: animationend, click, cancel, pointerdown — registrados no escopo de [data-pattern="offcanvas"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: Quatro entradas, uma gaveta. Direita, esquerda, baixo e a ficha do pedido 1842. O véu escurece. X, clique fora ou Escape fecham, se o clique fora estiver ligado. A largura e a direção trocam com a gaveta aberta. O miolo rola sozinho. A página de trás não rola e volta ao mesmo ponto. O foco fica na gaveta e retorna ao botão que abriu.
   - Transições: transition: width 280ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: none;; animation: oc-veil 280ms ease;; animation: oc-veil-out 240ms ease both;; animation: oc-right-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);; animation: oc-left-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);; animation: oc-bottom-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1);; animation: oc-right-out 280ms ease both;; Keyframes: @keyframes oc-right-in, @keyframes oc-right-out, @keyframes oc-left-in, @keyframes oc-left-out, @keyframes oc-bottom-in, @keyframes oc-bottom-out, @keyframes oc-veil, @keyframes oc-veil-out
   - Lógica / Pseudocódigo real:

       openFrom(btn):
       markSide(btn.dataset.ocOpen); showPane(btn.dataset.ocOpen)
       lockPage(); dialog.showModal(); playIn(); focusClose()

       onCancel(e) / onClose():
       e.preventDefault()
       if reduce.matches: finish(); return
       dialog.classList.add("is-closing")
       waitAnimationEnd(fallback=closeTimer) -> finish() // close() + unlockPage() + trigger.focus()

   - Regras:
     - Usa <dialog> nativo + showModal(), garantindo trap de foco e inert no fundo.
     - Sempre anima a saída (.is-closing) antes de chamar dialog.close().
     - Devolve o foco exatamente ao botão [data-oc-open] que abriu a gaveta.
   - Exceções:
     - Modo sem véu (.is-bare): remove escurecimento do backdrop mantendo o comportamento de diálogo.
     - Clique fora desativado ([data-oc-outside]): ignora clique no backdrop exigindo botão Fechar ou Escape.
     - Reduced motion: abre/fecha instantaneamente sem keyframes.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <article>, <dialog>, <h3>, <ul>, <li>, <span>, <label>, <input>, <textarea>.
   - ARIA: Papéis: role="group". Atributos: aria-label, aria-pressed, aria-labelledby, aria-hidden, aria-live.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-pressed) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="offcanvas"] .oc__panel, [data-pattern="offcanvas"] .oc__dialog[open] .oc__panel, [data-pattern="offcanvas"] .oc__dialog.is-closing .oc__panel, [data-pattern="offcanvas"] .oc__dialog[open]::backdrop, [data-pattern="offcanvas"] .oc__dialog.is-closing::backdrop { an
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-30-offcanvas.css
     - scripts/A1-30-offcanvas.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --oc-ink | var(--ink, #1c1714) | [data-pattern="offcanvas"] |
   | --oc-soft | var(--ink-soft, #5e564e) | [data-pattern="offcanvas"] |
   | --oc-muted | var(--muted, #8a8178) | [data-pattern="offcanvas"] |
   | --oc-paper | var(--white, #fffcf7) | [data-pattern="offcanvas"] |
   | --oc-line | var(--line, rgba(28, 23, 20, 0.12)) | [data-pattern="offcanvas"] |
   | --oc-mark | var(--terracotta, #c24b32) | [data-pattern="offcanvas"] |
   | --oc-w | 280px | [data-pattern="offcanvas"] .oc__dialog[data-oc-size="estreita"] |
   | --oc-w | 360px | [data-pattern="offcanvas"] .oc__dialog[data-oc-size="media"] |
   | --oc-w | 520px | [data-pattern="offcanvas"] .oc__dialog[data-oc-size="larga"] |

   - Instalação:
     1. Copie styles/A1-30-offcanvas.css e scripts/A1-30-offcanvas.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-30-offcanvas.css"> e <script src="scripts/A1-30-offcanvas.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="offcanvas">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="offcanvas"] (e em html.is-dark [data-pattern="offcanvas"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="offcanvas"], os atributos data-* usados pelo JS (data-pattern, data-oc, data-oc-cue, data-oc-status, data-oc-open, data-oc-pane, data-oc-kicker, data-oc-title, data-oc-size, data-oc-width, data-oc-veil, data-oc-outside, data-oc-close, data-oc-side, data-oc-pick, data-oc-save, data-oc-ready) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Chamar dialog.close() antes de oc-*-out terminar.
     - Não travar/restaurar scrollY da página por trás da gaveta.
   - Implementações incorretas:
     - Criar gaveta com div fixo sem trap de foco e sem fechar com Escape.
   - Comportamentos a preservar:
     - Os 3 lados (direita, esquerda, baixo) + 3 larguras (--oc-w: 280/360/520px) + opção de véu/clique fora.
     - Breakpoint @media (max-width: 640px).
   - Limitações:
     - Como usa showModal(), mesmo no modo .is-bare o fundo fica inert (padrão da spec <dialog>).

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="offcanvas"]');
  if (!root) return;

  var dialog = root.querySelector("[data-oc]");
  var cue = root.querySelector("[data-oc-cue]");
  var status = root.querySelector("[data-oc-status]");
  var panel = root.querySelector(".oc__panel");
  if (!dialog || !panel) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var opener = null;
  var closing = false;
  var locked = false;
  var scrollY = 0;
  var downInside = false;
  var side = "right";
  var size = "media";
  var veil = true;
  var outside = true;
  var closeTimer = 0;

  var names = {
    right: "Direita",
    left: "Esquerda",
    bottom: "Baixo",
    detail: "Ficha"
  };

  function say(text) {
    if (cue) cue.textContent = text;
    if (status) status.textContent = text;
  }

  function lockPage() {
    if (locked) return;
    locked = true;
    scrollY = window.scrollY;
    var gap = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = gap + "px";
  }

  function unlockPage() {
    if (!locked) return;
    locked = false;
    document.documentElement.style.overflow = "";
    document.body.style.paddingRight = "";
    if (window.scrollY === scrollY) return;
    var scrolling = document.documentElement;
    var previous = scrolling.style.scrollBehavior;
    scrolling.style.scrollBehavior = "auto";
    window.scrollTo(0, scrollY);
    scrolling.style.scrollBehavior = previous;
  }

  function press(selector, attr, value) {
    Array.prototype.forEach.call(root.querySelectorAll(selector), function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute(attr) === value ? "true" : "false");
    });
  }

  function markSide(next) {
    Array.prototype.forEach.call(root.querySelectorAll(".oc__side"), function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-oc-open") === next ? "true" : "false");
    });
  }

  function showPane(next) {
    Array.prototype.forEach.call(dialog.querySelectorAll("[data-oc-pane]"), function (pane) {
      pane.hidden = pane.getAttribute("data-oc-pane") !== next;
    });
    var kicker = dialog.querySelector("[data-oc-kicker]");
    var title = dialog.querySelector("[data-oc-title]");
    if (kicker) kicker.textContent = names[next] || "Gaveta";
    if (title) {
      title.textContent = next === "detail" ? "Pedido 1842" : "A gaveta";
    }
  }

  function playIn() {
    panel.classList.remove("is-in");
    void panel.offsetWidth;
    panel.classList.add("is-in");
  }

  function setSize(value) {
    size = value;
    dialog.setAttribute("data-oc-size", value);
    press("[data-oc-width]", "data-oc-width", value);
  }

  function setVeil(on) {
    veil = on;
    dialog.classList.toggle("is-bare", !on);
    Array.prototype.forEach.call(root.querySelectorAll("[data-oc-veil]"), function (btn) {
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function setOutside(on) {
    outside = on;
    Array.prototype.forEach.call(root.querySelectorAll("[data-oc-outside]"), function (btn) {
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function sentence() {
    var where = names[side] || "Gaveta";
    var wide = size === "estreita" ? "estreita" : size === "larga" ? "larga" : "média";
    var veilText = veil ? "Véu aceso." : "Véu apagado.";
    var outText = outside ? " O clique fora fecha." : " O clique fora não fecha.";
    if (side === "bottom") return where + ". A folha usa a largura da tela. " + veilText + outText;
    return where + ". Largura " + wide + ". " + veilText + outText;
  }

  function focusClose() {
    var closer = dialog.querySelector("[data-oc-close]");
    if (closer) closer.focus();
  }

  function finish() {
    window.clearTimeout(closeTimer);
    closing = false;
    dialog.classList.remove("is-closing");
    panel.classList.remove("is-in");
    if (dialog.open) dialog.close();
    unlockPage();
    say("A gaveta fechou.");
    if (opener) opener.focus({ preventScroll: true });
  }

  function close() {
    if (!dialog.open || closing) return;
    if (reduce.matches) {
      finish();
      return;
    }
    closing = true;
    panel.classList.remove("is-in");
    dialog.classList.add("is-closing");
    var done = false;
    function end() {
      if (done) return;
      done = true;
      dialog.removeEventListener("animationend", onEnd);
      finish();
    }
    function onEnd(event) {
      if (event.target !== panel) return;
      end();
    }
    dialog.addEventListener("animationend", onEnd);
    closeTimer = window.setTimeout(end, 340);
  }

  function openFrom(button) {
    var next = button.getAttribute("data-oc-open");
    if (!next) return;
    if (!dialog.contains(button)) opener = button;
    side = next;
    if (next === "detail") setSize("larga");
    markSide(next);
    dialog.setAttribute("data-oc-side", next);
    showPane(next);
    say(sentence());
    if (dialog.open) {
      closing = false;
      window.clearTimeout(closeTimer);
      dialog.classList.remove("is-closing");
      if (!reduce.matches) playIn();
      return;
    }
    lockPage();
    dialog.showModal();
    if (!reduce.matches) playIn();
    focusClose();
  }

  root.addEventListener("click", function (event) {
    var launch = event.target.closest("[data-oc-open]");
    if (launch && root.contains(launch)) {
      openFrom(launch);
      return;
    }
    var widthBtn = event.target.closest("[data-oc-width]");
    if (widthBtn && root.contains(widthBtn)) {
      setSize(widthBtn.getAttribute("data-oc-width"));
      say(sentence());
      return;
    }
    var veilBtn = event.target.closest("[data-oc-veil]");
    if (veilBtn && root.contains(veilBtn)) {
      setVeil(veilBtn.getAttribute("aria-pressed") !== "true");
      say(sentence());
      return;
    }
    var outBtn = event.target.closest("[data-oc-outside]");
    if (outBtn && root.contains(outBtn)) {
      setOutside(outBtn.getAttribute("aria-pressed") !== "true");
      say(sentence());
      return;
    }
    var pick = event.target.closest("[data-oc-pick]");
    if (pick && root.contains(pick)) {
      say(pick.textContent.trim() + ". A gaveta continua.");
      return;
    }
    if (event.target.closest("[data-oc-save]")) {
      var arm = root.querySelector("#oc-arm");
      var note = arm && arm.value.trim() ? arm.value.trim() : "a armação";
      say("Salvou " + note + ". A gaveta continua.");
      return;
    }
    if (event.target.closest("[data-oc-ready]")) {
      say("Pedido 1842 marcado pronto. A gaveta continua.");
      return;
    }
    if (event.target.closest("[data-oc-close]")) close();
  });

  dialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    close();
  });

  dialog.addEventListener("pointerdown", function (event) {
    downInside = event.target !== dialog;
  });

  dialog.addEventListener("click", function (event) {
    if (event.target !== dialog) return;
    if (downInside) return;
    if (!outside) {
      say("O clique fora está desligado. A gaveta continua.");
      return;
    }
    close();
  });

  setSize(size);
  setVeil(veil);
  setOutside(outside);
  markSide(side);
  showPane(side);
})();
