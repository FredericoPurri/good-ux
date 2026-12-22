/* ============================================================
   A1-04 · Tap pill glide
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="tap-pill-glide"]
   Arquivos: styles/A1-04-tap-pill-glide.css + scripts/A1-04-tap-pill-glide.js
   HTML: <section id="tap-pill-glide"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-04-tap-pill-glide.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="tap-pill-glide"]
   A pílula lê offsetLeft/offsetWidth do tab ativo.
   Isso inclui o padding do tablist, porque a pílula está
   em left: 0 dentro do mesmo pai.
   Roving tabindex: só o tab ativo fica no Tab.
   Setas, Home e End trocam. A ativação é automática.
   fonts.ready reposiciona: a largura muda quando a fonte cai.

   O QUE É E QUANDO USAR
   - Descrição: Uma pílula só desliza até o período escolhido e estica um pouco no meio do caminho.
   - Objetivo: Mostrar continuidade espacial ao alternar entre opções mutuamente exclusivas, deslizando uma única pílula indicadora até a aba ativa.
   - Casos de utilização:
     - Seletores de período (Dia, Semana, Mês, Ano) ou filtros segmentados de 2 a 5 opções.
     - Abas compactas que alternam um painel de conteúdo imediato.
     - Quando não usar: Navegação com muitos itens ou hierarquia profunda (use sidebar-collapse A1-17 ou scrollspy A1-31).

   COMPORTAMENTO
   - Funcionamento:
     - Inicialização: sincroniza posição e largura da pílula com a aba inicialmente aria-selected="true" sem animação (glide = false).
     - Seleção (click ou setas ArrowLeft/ArrowRight/Home/End): atualiza aria-selected, ajusta tabindex (roving tabindex), move a pílula para tab.offsetLeft e tab.offsetWidth, e atualiza o painel.
     - Squash durante o deslizamento: se glide for verdadeiro e !reduce.matches, reinicia .is-gliding na pílula (animação glide-squash) e limpa no animationend.
     - Redimensionamento (resize na window): chama sync() sem animação para manter a pílula colada à aba ativa.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Aba selecionada | aria-selected="true" + tabindex="0" | Texto em --glide-ink; pílula posicionada sob a aba (translate: offsetLeft 0, width: offsetWidth). |
   | Aba inativa | aria-selected="false" + tabindex="-1" | Texto em --glide-soft; focável apenas via setas. |
   | Deslizando (transitório) | .is-gliding em [data-glide-pill] | Executa @keyframes glide-squash esticando levemente a pílula no meio do trajeto. |

   - Eventos: click, keydown, animationend, resize — registrados no escopo de [data-pattern="tap-pill-glide"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: O JS mede offsetLeft e offsetWidth do tab e grava translate e width na pílula. O esticar é scale, à parte.
   - Transições: transition: translate 480ms cubic-bezier(0.22, 1.15, 0.36, 1), width 480ms cubic-bezier(0.22, 1.15, 0.36, 1);; transition: none;; animation: glide-squash 480ms linear;; animation: none;; Keyframes: @keyframes glide-squash
   - Lógica / Pseudocódigo real:

       place(tab, glide):
       pill.style.width = tab.offsetWidth + "px"
       pill.style.translate = tab.offsetLeft + "px 0"
       if glide && !reduce.matches:
       pill.classList.remove("is-gliding")
       void pill.offsetWidth
       pill.classList.add("is-gliding")

       onKeyDown(tablist):
       ArrowRight -> next index (wrap)
       ArrowLeft  -> prev index (wrap)
       Home -> 0 ; End -> last
       select(tabs[i], true); tabs[i].focus()

   - Regras:
     - A pílula usa tab.offsetLeft e tab.offsetWidth dentro do mesmo pai posicionado (left: 0), dispensando descontar padding manualmente.
     - Roving tabindex: apenas a aba ativa tem tabindex="0".
     - A pílula é puramente decorativa (aria-hidden="true").
   - Exceções:
     - Resize da janela: reposiciona a pílula sem squash para nunca ficar desalinhada.
     - Clique na aba já selecionada: mantém estado consistente sem quebrar o painel.
     - Reduced motion: CSS desativa transições/animação e JS pula .is-gliding.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <span>, <button>.
   - ARIA: Papéis: role="tablist", role="tab", role="tabpanel". Atributos: aria-label, aria-hidden, aria-selected, aria-controls, aria-labelledby.
   - Teclado: Teclas tratadas explicitamente no JS: ArrowRight, ArrowLeft, Home, End (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-selected, aria-labelledby) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="tap-pill-glide"] .glide__pill { transition: none; animation: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-04-tap-pill-glide.css
     - scripts/A1-04-tap-pill-glide.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --glide-track | #e3dbcf | / [data-pattern="tap-pill-glide"] |
   | --glide-pill | var(--white, #fffcf7) | / [data-pattern="tap-pill-glide"] |
   | --glide-ink | var(--ink, #1c1714) | / [data-pattern="tap-pill-glide"] |
   | --glide-soft | var(--ink-soft, #5e564e) | / [data-pattern="tap-pill-glide"] |

   - Instalação:
     1. Copie styles/A1-04-tap-pill-glide.css e scripts/A1-04-tap-pill-glide.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-04-tap-pill-glide.css"> e <script src="scripts/A1-04-tap-pill-glide.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="tap-pill-glide">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="tap-pill-glide"] (e em html.is-dark [data-pattern="tap-pill-glide"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="tap-pill-glide"], os atributos data-* usados pelo JS (data-pattern, data-glide-tab, data-glide-pill, data-glide-panel) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Posicionar a pílula com getBoundingClientRect().left sem descontar o left do trilho.
     - Deixar todas as abas com tabindex="0" quebrando o padrão WAI-ARIA Tabs.
   - Implementações incorretas:
     - Criar um fundo separado em cada botão em vez de uma única pílula móvel.
     - Usar left animado em vez de translate.
   - Comportamentos a preservar:
     - Leitura de offsetLeft/offsetWidth no mesmo container position: relative.
     - Navegação completa por ArrowLeft, ArrowRight, Home e End.
   - Limitações:
     - Projetado para linha única; se houver quebra de linha das abas em viewports muito estreitos, a pílula horizontal precisa de top também.
     - Escopo no primeiro [data-pattern="tap-pill-glide"].

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var COPY = {
    dia: "Hoje, até agora.",
    semana: "Os últimos sete dias.",
    mes: "O mês corrente.",
    ano: "O ano inteiro."
  };

  var root = document.querySelector('[data-pattern="tap-pill-glide"]');
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-glide-tab]"));
  var pill = root.querySelector("[data-glide-pill]");
  var panel = root.querySelector("[data-glide-panel]");
  if (!tabs.length || !pill || !panel) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function place(tab, glide) {
    pill.style.width = tab.offsetWidth + "px";
    pill.style.translate = tab.offsetLeft + "px 0";
    if (!glide || reduce.matches) return;
    pill.classList.remove("is-gliding");
    void pill.offsetWidth;
    pill.classList.add("is-gliding");
  }

  function select(tab, glide) {
    tabs.forEach(function (item) {
      var on = item === tab;
      item.setAttribute("aria-selected", on ? "true" : "false");
      item.tabIndex = on ? 0 : -1;
    });
    panel.textContent = COPY[tab.dataset.value] || "";
    panel.setAttribute("aria-labelledby", tab.id);
    place(tab, glide);
  }

  function indexOfSelected() {
    var index = tabs.findIndex(function (tab) {
      return tab.getAttribute("aria-selected") === "true";
    });
    return index < 0 ? 0 : index;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      select(tab, true);
    });
    tab.addEventListener("keydown", function (event) {
      var index = indexOfSelected();
      var next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(tabs[next], true);
      tabs[next].focus();
    });
  });

  pill.addEventListener("animationend", function () {
    pill.classList.remove("is-gliding");
  });

  function sync() {
    var current = tabs[indexOfSelected()];
    select(current, false);
  }

  sync();
  window.addEventListener("resize", sync);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
})();
