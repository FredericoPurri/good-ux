/* ============================================================
   A1-15 · Loading screen
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="loading-screen"]
   Arquivos: styles/A1-15-loading-screen.css + scripts/A1-15-loading-screen.js
   HTML: <section id="loading-screen"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-15-loading-screen.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="loading-screen"]
   A tela nasce de um véu radial no centro do palco, a barra
   corre, e o mesmo véu recolhe até o centro.
   COVER_MS abre. BAR_MS enche. CLOSE_MS fecha.
   Timeouts seguram se a transição não disparar.
   A primeira vez espera o palco entrar na tela. "Ver de novo"
   rearma. Reduced motion mostra o miolo na hora.

   O QUE É E QUANDO USAR
   - Descrição: O véu nasce em gradiente, do centro até as bordas. A barra corre. O véu recolhe do mesmo jeito.
   - Objetivo: Envolver uma transição de tela pesada com um véu radial que nasce do centro, corre uma barra de progresso contínua e recolhe de volta ao centro.
   - Casos de utilização:
     - Inicialização de aplicação, troca de workspace ou carregamento de cena pesada.
     - Momentos em que o usuário precisa de sinalização clara de que o palco inteiro está preparando conteúdo.
     - Quando não usar: Carregamento parcial de um card (use skeleton-handoff A1-05) ou ação de um botão (use button-to-progress A1-06).

   COMPORTAMENTO
   - Funcionamento:
     - Entrada na tela (IntersectionObserver): dispara play() automaticamente na primeira visualização.
     - Fase 1 — Cobrir (.is-cover, COVER_MS = 480ms): --ld-r expande de 0% para 260% cobrindo o palco.
     - Fase 2 — Progresso (.is-running, BAR_MS = 1200ms): [data-ld-bar] percorre de 0% a 100%.
     - Fase 3 — Recolher (.is-closing, CLOSE_MS = 540ms): --ld-r recolhe para 0% e conclui com .is-done (aguardando transitionend com fallback de timeout).
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Cobrindo | .is-cover em [data-ld] | Véu radial abre --ld-r: 260% em 480ms. |
   | Carregando | .is-running em [data-ld] | Barra [data-ld-bar] preenche em 1200ms. |
   | Recolhendo | .is-closing em [data-ld] | Véu recolhe --ld-r: 0% em 540ms. |
   | Concluído | .is-done em [data-ld] | Palco liberado e pronto para replay. |

   - Eventos: transitionend, click — registrados no escopo de [data-pattern="loading-screen"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: Uma máscara radial cresce do centro (--ld-r) e a barra é scaleX em 1,2 s. No fim a máscara recolhe e .is-done tira a tela do caminho. O palco entra na tela e a primeira corrida dispara. Cobrir o catálogo inteiro deixaria a referência inutilizável. No produto, o mesmo bloco usa position: fixed e cobre o viewport.
   - Transições: transition: --ld-r 480ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: --ld-r 540ms cubic-bezier(0.4, 0, 0.2, 1);; transition: transform 1200ms cubic-bezier(0.4, 0, 0.2, 1);; transition: none;
   - Lógica / Pseudocódigo real:

       COVER_MS = 480; BAR_MS = 1200; CLOSE_MS = 540
       play():
       token = ++phase
       reset classes; add .is-cover
       wait(COVER_MS) -> add .is-running (enche barra em BAR_MS)
       wait(BAR_MS)   -> beginClose(token) (add .is-closing)
       wait(transitionend || CLOSE_MS) -> settle(token) (add .is-done)

   - Regras:
     - Um contador phase (token) cancela fases antigas se [data-ld-replay] for clicado no meio da execução.
     - Todos os transitionend possuem fallback de setTimeout para nunca travar o palco.
     - Com prefers-reduced-motion: reduce, reduz ou elimina a expansão radial mantendo a sinalização de estado.
   - Exceções:
     - Clique em Replay durante a execução: incrementa phase, limpa timer e reinicia limpo.
     - Reduced motion: CSS zera transições do véu e da barra.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: Sem ARIA adicional além da semântica HTML nativa.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="loading-screen"] .ld.is-cover, [data-pattern="loading-screen"] .ld.is-cover.is-closing, [data-pattern="loading-screen"] .ld.is-running .ld__bar { transition: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-15-loading-screen.css
     - scripts/A1-15-loading-screen.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --ld-ink | var(--ink, #1c1714) | [data-pattern="loading-screen"] |
   | --ld-paper | var(--white, #fffcf7) | [data-pattern="loading-screen"] |
   | --ld-bar | var(--terracotta, #c24b32) | [data-pattern="loading-screen"] |
   | --ld-r | 0% | [data-pattern="loading-screen"] .ld |
   | --ld-r | 260% | [data-pattern="loading-screen"] .ld.is-cover |
   | --ld-r | 0% | [data-pattern="loading-screen"] .ld.is-cover.is-closing |

   - Instalação:
     1. Copie styles/A1-15-loading-screen.css e scripts/A1-15-loading-screen.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-15-loading-screen.css"> e <script src="scripts/A1-15-loading-screen.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="loading-screen">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="loading-screen"] (e em html.is-dark [data-pattern="loading-screen"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="loading-screen"], os atributos data-* usados pelo JS (data-pattern, data-ld, data-ld-bar, data-ld-status, data-ld-replay) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Não usar token de geração ao reiniciar — um timeout da execução anterior encerra a nova no meio.
     - Usar clip-path: circle(100%) em vez de 260% (em retângulos largos, 100% não alcança os cantos).
   - Implementações incorretas:
     - Bloquear a página inteira por tempo fixo sem fallback de saída.
   - Comportamentos a preservar:
     - Raio --ld-r: 260% garantindo cobertura total dos cantos do contêiner.
     - Coreografia de 3 tempos (480ms → 1200ms → 540ms) com token anti-corrida.
   - Limitações:
     - Demonstração contida no palco [data-ld]; em tela cheia, aplicar position: fixed; inset: 0.
     - Tempos simulados por constantes COVER_MS/BAR_MS/CLOSE_MS.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var COVER_MS = 480;
  var BAR_MS = 1200;
  var CLOSE_MS = 540;

  var root = document.querySelector('[data-pattern="loading-screen"]');
  if (!root) return;

  var wrap = root.querySelector("[data-ld]");
  var bar = root.querySelector("[data-ld-bar]");
  var status = root.querySelector("[data-ld-status]");
  var replay = root.querySelector("[data-ld-replay]");
  var stage = root.querySelector(".pattern__stage");
  if (!wrap || !bar || !replay) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var timer = 0;
  var seen = false;
  var running = false;
  var phase = 0;

  function say(text) {
    if (status) status.textContent = text;
  }

  function settle(token) {
    if (token !== phase) return;
    running = false;
    wrap.classList.remove("is-cover", "is-closing", "is-running");
    wrap.classList.add("is-done");
    say("Pronto.");
  }

  function beginClose(token) {
    if (token !== phase || wrap.classList.contains("is-closing")) return;
    running = false;
    window.clearTimeout(timer);
    wrap.classList.add("is-closing");
    timer = window.setTimeout(function () { settle(token); }, CLOSE_MS);
  }

  function play() {
    seen = true;
    window.clearTimeout(timer);
    var token = phase + 1;
    phase = token;
    running = false;
    wrap.classList.remove("is-done", "is-running", "is-cover", "is-closing");
    say("Separando os gestos");
    if (reduce.matches) {
      wrap.classList.add("is-done");
      say("Pronto.");
      return;
    }
    void wrap.offsetWidth;
    wrap.classList.add("is-cover");
    timer = window.setTimeout(function () {
      if (token !== phase) return;
      void bar.offsetWidth;
      running = true;
      wrap.classList.add("is-running");
      timer = window.setTimeout(function () { beginClose(token); }, BAR_MS + 120);
    }, COVER_MS);
  }

  bar.addEventListener("transitionend", function (event) {
    if (event.propertyName !== "transform" || !running) return;
    beginClose(phase);
  });

  replay.addEventListener("click", play);

  if (!("IntersectionObserver" in window) || !stage) {
    play();
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    var visible = entries.some(function (entry) { return entry.isIntersecting; });
    if (visible && !seen) play();
  }, { threshold: 0.25 });

  observer.observe(stage);
})();
