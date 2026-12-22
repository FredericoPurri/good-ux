/* ============================================================
   A1-05 · Skeleton handoff
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="skeleton-handoff"]
   Arquivos: styles/A1-05-skeleton-handoff.css + scripts/A1-05-skeleton-handoff.js
   HTML: <section id="skeleton-handoff"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-05-skeleton-handoff.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="skeleton-handoff"]
   WAIT_MS = 1100 entre o osso e .is-ready.
   A primeira troca espera o bloco entrar na tela (40%),
   senão o handoff acontece lá embaixo, sem plateia.
   "Carregar de novo" tira .is-ready e arma outro ciclo.
   aria-busy fica true enquanto o osso está no lugar.

   O QUE É E QUANDO USAR
   - Descrição: O osso e o texto dividem a mesma célula. Um apaga onde o outro acende, e o card não pula.
   - Objetivo: Substituir placeholders de carregamento por conteúdo real na mesma célula de grid sem nenhum salto de layout (CLS = 0).
   - Casos de utilização:
     - Cards de resumo, métricas ou listas assíncronas cujas dimensões são previsíveis.
     - Transição suave de carregamento inicial quando a estrutura do dado já é conhecida.
     - Quando não usar: Operações de tela inteira com progresso contínuo (use loading-screen A1-15) ou ação de botão único (use button-to-progress A1-06).

   COMPORTAMENTO
   - Funcionamento:
     - Observação inicial (IntersectionObserver com threshold: 0.4): aguarda o card entrar 40% na viewport antes de iniciar o primeiro load(), garantindo que o usuário veja o handoff.
     - Carregamento (load()): remove .is-ready, define aria-busy="true", limpa timer anterior e agenda setTimeout de WAIT_MS = 1100ms.
     - Handoff (após 1100ms): adiciona .is-ready e define aria-busy="false"; no CSS o osso cai para opacity: 0 no mesmo tempo em que .sk__real sobe para opacity: 1.
     - Replay (click em [data-sk-replay]): reinicia load() imediatamente.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Carregando (esqueleto) | aria-busy="true" (sem .is-ready) | .sk__bone visível com shimmer (@keyframes sk-shimmer), .sk__real com opacity: 0. |
   | Pronto (conteúdo) | .is-ready + aria-busy="false" | .sk__bone vai a opacity: 0 (pointer-events: none) e .sk__real vai a opacity: 1 na mesma célula. |

   - Eventos: click — registrados no escopo de [data-pattern="skeleton-handoff"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: Cada slot é um grid de uma célula. Osso e conteúdo ocupam 1 / 1. O texto invisível segura a altura. 1,1 s depois entra .is-ready.
   - Transições: transition: opacity 320ms ease;; transition: opacity 280ms ease, translate 280ms ease, visibility 0s linear 280ms;; transition: opacity 420ms ease, translate 420ms cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s linear 0s;; transition: none;; animation: sk-shimmer 1.35s ease-in-out infinite;; animation: none;; Keyframes: @keyframes sk-shimmer
   - Lógica / Pseudocódigo real:

       WAIT_MS = 1100
       load():
       clearTimeout(timer)
       card.classList.remove("is-ready")
       card.setAttribute("aria-busy", "true")
       timer = setTimeout(() => {
       card.classList.add("is-ready")
       card.setAttribute("aria-busy", "false")
       }, WAIT_MS)

       // Disparo inicial ao entrar 40% na tela via IntersectionObserver

   - Regras:
     - Osso e texto real ocupam exatamente a mesma célula (grid-area: 1 / 1), mantendo altura e largura constantes antes e depois do handoff.
     - aria-busy reflete sempre o estado oposto de .is-ready.
     - Os ossos decorativos carregam aria-hidden="true" para não poluir leitores de tela.
   - Exceções:
     - Clique repetido em [data-sk-replay]: clearTimeout(timer) evita que um timer antigo encerre o novo ciclo cedo.
     - Ausência de IntersectionObserver: cai direto no load().
     - Reduced motion: CSS pausa sk-shimmer e remove a transição de opacidade; o conteúdo ainda respeita a troca de estado sem piscar.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <article>, <span>, <strong>, <button>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-busy, aria-hidden.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-busy) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="skeleton-handoff"] .sk-bone, [data-pattern="skeleton-handoff"] .sk-real, [data-pattern="skeleton-handoff"] .sk-card.is-ready .sk-real { animation: none; transition: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-05-skeleton-handoff.css
     - scripts/A1-05-skeleton-handoff.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --sk-card | var(--white, #fffcf7) | / [data-pattern="skeleton-handoff"] |
   | --sk-bone | #e5ddd1 | / [data-pattern="skeleton-handoff"] |
   | --sk-shine | #f8f3eb | / [data-pattern="skeleton-handoff"] |
   | --sk-pine | var(--pine, #1e4a42) | / [data-pattern="skeleton-handoff"] |
   | --sk-ink | var(--ink, #1c1714) | / [data-pattern="skeleton-handoff"] |
   | --sk-soft | var(--ink-soft, #5e564e) | / [data-pattern="skeleton-handoff"] |

   - Instalação:
     1. Copie styles/A1-05-skeleton-handoff.css e scripts/A1-05-skeleton-handoff.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-05-skeleton-handoff.css"> e <script src="scripts/A1-05-skeleton-handoff.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="skeleton-handoff">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="skeleton-handoff"] (e em html.is-dark [data-pattern="skeleton-handoff"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="skeleton-handoff"], os atributos data-* usados pelo JS (data-pattern, data-sk-card, data-sk-replay) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Alternar display: none entre esqueleto e conteúdo real de alturas diferentes, gerando pulo no layout (CLS).
     - Esquecer aria-busy="true" enquanto o card está em esqueleto.
   - Implementações incorretas:
     - Animar background-position com gradiente pesado em dezenas de nós fora da viewport.
     - Mostrar texto real invisível mas selecionável/clicável enquanto ainda carrega.
   - Comportamentos a preservar:
     - Empilhamento em grid-area: 1 / 1 garantindo CLS zero.
     - Disparo do shimmer contido na mesma geometria do conteúdo real.
   - Limitações:
     - Exige que o texto/conteúdo real já exista ou tenha dimensões equivalentes às da célula reservada.
     - WAIT_MS = 1100 é simulação de latência — em produção, trocar o setTimeout pela resolução da requisição real.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var WAIT_MS = 1100;

  var root = document.querySelector('[data-pattern="skeleton-handoff"]');
  if (!root) return;

  var card = root.querySelector("[data-sk-card]");
  var replay = root.querySelector("[data-sk-replay]");
  if (!card || !replay) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var timer = 0;
  var seen = false;

  function load() {
    seen = true;
    card.classList.remove("is-ready");
    card.setAttribute("aria-busy", "true");
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      card.classList.add("is-ready");
      card.setAttribute("aria-busy", "false");
    }, reduce.matches ? 0 : WAIT_MS);
  }

  replay.addEventListener("click", load);

  /*
    Observa o card, não a section. A section é mais alta que
    muita viewport: um threshold de 40% nela nunca dispara.
  */
  if (!("IntersectionObserver" in window)) {
    load();
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    var visible = entries.some(function (entry) { return entry.isIntersecting; });
    if (visible && !seen) load();
  }, { threshold: 0.2 });

  observer.observe(card);
})();
