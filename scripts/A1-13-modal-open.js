/* ============================================================
   A1-13 · Modal open
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Clique que espera fetch: se o modal abre após chamada assíncrona (fetch/await), capture e guarde o ponto de origem (--md-x, --md-y) no pointerdown antes da espera — medir depois faz o modal nascer no centro e parecer outro gesto.
   Escopo da casca: vale para a casca <dialog> pedida; janela parecida com outra casca (ex.: <div> de véu) é outra passagem.
   Escopo: [data-pattern="modal-open"]
   Arquivos: styles/A1-13-modal-open.css + scripts/A1-13-modal-open.js
   HTML: <section id="modal-open"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-13-modal-open.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="modal-open"]
   showModal() abre na camada de cima. A origem é o centro
   do botão (--md-x, --md-y). O diálogo pousa no centro da
   tela. O blur do véu mora na mesma animação.
   O fechamento com animação precisa preventDefault no
   cancel (Escape) e esperar a animação antes de
   dialog.close(). Clique no ::backdrop chega como clique
   no próprio dialog, com target === dialog.
   O X, o véu ou Escape devolvem o foco ao gatilho.
   Enquanto o diálogo está aberto a página não rola.
   O scroll fica nele, e só se o cartão passar da tela.
   Ao fechar, o scroll volta ao ponto de quando abriu.

   O QUE É E QUANDO USAR
   - Descrição: O diálogo nasce no centro do botão e pousa no meio da tela. O fundo borra junto. O X ou o clique fora devolvem o foco.
   - Objetivo: Abrir um diálogo nativo (<dialog>) que emerge visualmente do centro do botão gatilho até o centro da tela, com véu desfocado e fechamento animado sem perda de foco.
   - Casos de utilização:
     - Confirmações detalhadas, formulários rápidos ou inspeções que exigem atenção exclusiva.
     - Sobreposições modais onde a top-layer nativa e o foco preso são indispensáveis.
     - Quando não usar: Ações rápidas de 2–5 itens (use origin-aware-menu A1-07) ou painéis laterais de filtro/navegação (use offcanvas A1-30).

   COMPORTAMENTO
   - Funcionamento:
     - Abertura (click em [data-md-open]): calcula o vetor do centro do botão até o centro da viewport (place()), escreve --md-x e --md-y, chama lockPage() (trava scroll preservando scrollY), chama dialog.showModal() e roda md-in + md-veil.
     - Fechamento (click em [data-md-close], clique no backdrop ou evento cancel do Escape): impede o fechamento instantâneo no cancel, aplica .is-closing rodando md-out + md-veil-out.
     - Finalização (animationend no dialog ou fallback timeout): remove .is-closing, chama dialog.close(), executa unlockPage() restaurando scrollY e devolve o foco ao botão gatilho.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Fechado | <dialog> sem atributo [open] | Oculto nativamente pelo navegador. |
   | Aberto | dialog[open] (sem .is-closing) | Na top-layer com animação md-in partindo de (--md-x, --md-y) e backdrop com md-veil (--md-blur: 16px). |
   | Fechando | dialog[open].is-closing | Executa md-out + md-veil-out antes de chamar dialog.close(). |

   - Eventos: animationend, click, cancel — registrados no escopo de [data-pattern="modal-open"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: showModal() abre na camada de cima. --md-x e --md-y são o centro do botão, medidos antes de abrir. O cartão anima até o centro da tela e o backdrop-filter borra no mesmo tempo. Enquanto está aberto, a página não rola. O scroll fica no diálogo, e só se o cartão for mais alto que a tela. Ao fechar, a página continua no mesmo ponto. Não há botão escrito Fechar: o X no canto, o clique fora ou Escape. .is-closing segura o close() até a saída acabar.
   - Transições: animation: md-in 360ms cubic-bezier(0.2, 0.8, 0.2, 1) both;; animation: md-veil 360ms ease both;; animation: md-out 320ms ease both;; animation: md-veil-out 320ms ease both;; animation: none;; Keyframes: @keyframes md-in, @keyframes md-veil, @keyframes md-veil-out, @keyframes md-out
   - Lógica / Pseudocódigo real:

       onOpen():
       place() // --md-x = btnCenterX - vw/2 ; --md-y = btnCenterY - vh/2
       lockPage()
       dialog.showModal()

       onCancel(e) / onCloseClick():
       e.preventDefault()
       if reduce.matches: finish(); return
       dialog.classList.add("is-closing")
       waitAnimationEnd(dialog, fallback) -> finish()

       finish():
       dialog.classList.remove("is-closing")
       dialog.close(); unlockPage(); trigger.focus()

   - Regras:
     - Usa <dialog> nativo + showModal(), garantindo top-layer, inert no fundo e trap de foco sem JS manual.
     - Intercepta o evento cancel (Escape) para animar a saída antes de dialog.close().
     - Restaura exatamente a posição scrollY ao desbloquear a página.
   - Exceções:
     - Clique no backdrop: detectado verificando se o clique caiu fora do retângulo interno do <dialog>.
     - Reduced motion: pula .is-closing e fecha/abre instantaneamente.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <dialog>, <h3>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-labelledby, aria-label.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="modal-open"] .md, [data-pattern="modal-open"] .md::backdrop, [data-pattern="modal-open"] .md.is-closing, [data-pattern="modal-open"] .md[open].is-closing::backdrop { animation: none; } [data-pattern="modal-open"] .md[open] { --md-blur: 16px; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-13-modal-open.css
     - scripts/A1-13-modal-open.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --md-ink | var(--ink, #1c1714) | / [data-pattern="modal-open"] |
   | --md-paper | var(--white, #fffcf7) | / [data-pattern="modal-open"] |
   | --md-soft | var(--ink-soft, #5e564e) | / [data-pattern="modal-open"] |
   | --md-x | 0px | [data-pattern="modal-open"] .md |
   | --md-y | 0px | [data-pattern="modal-open"] .md |
   | --md-blur | 0px | [data-pattern="modal-open"] .md |
   | --md-blur | 0px | @keyframes md-in { from |
   | --md-blur | 16px | to |
   | --md-blur | 16px | @keyframes md-out { from |
   | --md-blur | 16px | [data-pattern="modal-open"] .md[open] |

   - Instalação:
     1. Copie styles/A1-13-modal-open.css e scripts/A1-13-modal-open.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-13-modal-open.css"> e <script src="scripts/A1-13-modal-open.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="modal-open">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="modal-open"] (e em html.is-dark [data-pattern="modal-open"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="modal-open"], os atributos data-* usados pelo JS (data-pattern, data-md-open, data-md, data-md-close) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Chamar dialog.close() direto no clique sem esperar md-out — o navegador remove o diálogo no primeiro frame.
     - Usar div com z-index: 9999 em vez de <dialog> + showModal().
   - Implementações incorretas:
     - Travar o scroll apenas com overflow: hidden sem preservar scrollY, fazendo a página pular ao fechar.
   - Comportamentos a preservar:
     - Origem espacial (--md-x, --md-y) ligando o modal ao botão que o abriu.
     - Animação do blur do backdrop (--md-blur: 0px → 16px) sincronizada com a entrada/saída.
   - Limitações:
     - Requer navegador com suporte a <dialog> e ::backdrop (todos os navegadores modernos).
     - Se o botão gatilho sair da tela antes do fechamento, o retorno visual usa as últimas coordenadas medidas.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="modal-open"]');
  if (!root) return;

  var trigger = root.querySelector("[data-md-open]");
  var dialog = root.querySelector("[data-md]");
  var closer = root.querySelector("[data-md-close]");
  if (!trigger || !dialog || !closer) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var closing = false;
  var scrollY = 0;
  var locked = false;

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

  function place() {
    var rect = trigger.getBoundingClientRect();
    var dx = rect.left + rect.width / 2 - window.innerWidth / 2;
    var dy = rect.top + rect.height / 2 - window.innerHeight / 2;
    dialog.style.setProperty("--md-x", dx.toFixed(1) + "px");
    dialog.style.setProperty("--md-y", dy.toFixed(1) + "px");
  }

  function finish() {
    if (!dialog.open) return;
    closing = false;
    dialog.classList.remove("is-closing");
    dialog.close();
    unlockPage();
    trigger.focus({ preventScroll: true });
  }

  function close() {
    if (!dialog.open || closing) return;
    if (reduce.matches) {
      finish();
      return;
    }
    closing = true;
    dialog.classList.add("is-closing");
    var done = false;
    function end() {
      if (done) return;
      done = true;
      finish();
    }
    function onEnd(event) {
      if (event.target !== dialog) return;
      dialog.removeEventListener("animationend", onEnd);
      end();
    }
    dialog.addEventListener("animationend", onEnd);
    window.setTimeout(end, 380);
  }

  trigger.addEventListener("click", function () {
    if (dialog.open) return;
    lockPage();
    place();
    dialog.showModal();
  });

  closer.addEventListener("click", close);

  dialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) close();
  });
})();
