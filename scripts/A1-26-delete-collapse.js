/* ============================================================
   A1-26 · Delete collapse
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="delete-collapse"]
   Arquivos: styles/A1-26-delete-collapse.css + scripts/A1-26-delete-collapse.js
   HTML: <section id="delete-collapse"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-26-delete-collapse.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="delete-collapse"]
   A linha colapsa e só então sai do DOM. Vazio mostra
   a frase e Repor devolve o miolo guardado.

   O QUE É E QUANDO USAR
   - Descrição: Apagar recolhe a linha e a lista fecha o vão. Vazia, ela descansa. Repor devolve os itens.
   - Objetivo: Remover um item de lista colapsando sua altura suavemente antes de retirá-lo do DOM, evitando saltos bruscos, com estado vazio claro e opção de repor.
   - Casos de utilização:
     - Listas de tarefas, anexos, itens de carrinho ou registros removíveis individualmente.
     - Qualquer lista onde a exclusão imediata sem colapso dificulta acompanhar o que sumiu.
     - Quando não usar: Exclusão crítica irreversível que exige confirmação prolongada (combine com hold-to-confirm A1-02).

   COMPORTAMENTO
   - Funcionamento:
     - Remoção (click em [data-dc-del]): marca o [data-dc-item] com .is-leaving (que zera altura/padding/margem/opacidade via transição CSS ou grid-template-rows: 0fr).
     - Saída do DOM (transitionend + fallback setTimeout): remove o nó do DOM e chama check().
     - Estado vazio (check()): se não restarem [data-dc-item], exibe [data-dc-empty] e anuncia em [data-dc-cue].
     - Repor (click em [data-dc-reset]): restaura o miolo inicial salvo na inicialização.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Normal | [data-dc-item] sem .is-leaving | Item visível em altura natural. |
   | Colapsando | .is-leaving em [data-dc-item] | Opacidade e altura colapsam suavemente antes do item.remove(). |
   | Lista vazia | [data-dc-empty] com hidden = false | Exibe frase de estado vazio e botão de reposição. |

   - Eventos: transitionend, click — registrados no escopo de [data-pattern="delete-collapse"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: A linha é grid-template-rows: 1fr. Ao apagar, vira 0fr e o miolo, com overflow: hidden, recolhe. O nó sai do DOM no fim da transição. Vazio, a frase aparece. Repor devolve o miolo guardado.
   - Transições: transition: grid-template-rows 280ms ease;; transition: none;
   - Lógica / Pseudocódigo real:

       remove(item):
       if item.classList.contains("is-leaving"): return
       if reduce.matches: item.remove(); check(); return
       item.classList.add("is-leaving")
       waitTransitionEnd(item, fallback) -> { item.remove(); check() }

   - Regras:
     - O item nunca sai do DOM antes do colapso terminar (exceto em prefers-reduced-motion: reduce).
     - Cliques duplicados no botão de remover do mesmo item são ignorados se .is-leaving já está ativa.
     - Ao zerar a lista, [data-dc-empty] sempre aparece.
   - Exceções:
     - Fallback de setTimeout: garante remoção mesmo se transitionend não disparar.
     - Reduced motion: remove imediatamente sem transição e chama check().

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <ul>, <li>, <span>, <button>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: Sem ARIA adicional além da semântica HTML nativa.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="delete-collapse"] .dc__item { transition: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-26-delete-collapse.css
     - scripts/A1-26-delete-collapse.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --dc-ink | var(--ink, #1c1714) | / [data-pattern="delete-collapse"] |
   | --dc-paper | var(--white, #fffcf7) | / [data-pattern="delete-collapse"] |
   | --dc-soft | var(--ink-soft, #5e564e) | / [data-pattern="delete-collapse"] |
   | --dc-bad | var(--terracotta, #c24b32) | / [data-pattern="delete-collapse"] |

   - Instalação:
     1. Copie styles/A1-26-delete-collapse.css e scripts/A1-26-delete-collapse.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-26-delete-collapse.css"> e <script src="scripts/A1-26-delete-collapse.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="delete-collapse">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="delete-collapse"] (e em html.is-dark [data-pattern="delete-collapse"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="delete-collapse"], os atributos data-* usados pelo JS (data-pattern, data-dc-list, data-dc-empty, data-dc-reset, data-dc-cue, data-dc-del, data-dc-item) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Chamar item.remove() logo após adicionar .is-leaving, tornando a animação invisível.
     - Esquecer o estado vazio quando o último item é removido.
   - Implementações incorretas:
     - Animar height: auto diretamente (não anima em CSS; usar max-height, altura medida ou grid-template-rows: 1fr → 0fr).
   - Comportamentos a preservar:
     - Sequência .is-leaving → transitionend (com fallback) → remove() → check().
     - Estado vazio explícito.
   - Limitações:
     - A restauração ([data-dc-reset]) clona o miolo inicial de demonstração.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="delete-collapse"]');
  if (!root) return;

  var list = root.querySelector("[data-dc-list]");
  var empty = root.querySelector("[data-dc-empty]");
  var reset = root.querySelector("[data-dc-reset]");
  var cue = root.querySelector("[data-dc-cue]");
  if (!list) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var seed = list.innerHTML;

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function check() {
    var left = list.children.length;
    if (empty) empty.hidden = left > 0;
    if (left === 0) say("A lista descansou.");
    else say(left + (left === 1 ? " item na mesa." : " itens na mesa."));
  }

  function remove(item) {
    if (reduce.matches) {
      item.remove();
      check();
      return;
    }
    item.classList.add("is-leaving");
    var done = false;
    function end(event) {
      if (done) return;
      if (event && event.propertyName !== "grid-template-rows") return;
      done = true;
      item.remove();
      check();
    }
    item.addEventListener("transitionend", end);
    window.setTimeout(function () { end(); }, 340);
  }

  list.addEventListener("click", function (event) {
    var button = event.target.closest("[data-dc-del]");
    if (!button) return;
    var item = button.closest("[data-dc-item]");
    if (!item || item.classList.contains("is-leaving")) return;
    remove(item);
  });

  if (reset) {
    reset.addEventListener("click", function () {
      list.innerHTML = seed;
      if (empty) empty.hidden = true;
      check();
    });
  }

  check();
})();
