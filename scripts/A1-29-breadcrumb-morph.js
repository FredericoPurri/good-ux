/* ============================================================
   A1-29 · Breadcrumb morph
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="breadcrumb-morph"]
   Arquivos: styles/A1-29-breadcrumb-morph.css + scripts/A1-29-breadcrumb-morph.js
   HTML: <section id="breadcrumb-morph"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-29-breadcrumb-morph.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="breadcrumb-morph"]
   A árvore mora no HTML. Cada demo guarda o caminho
   em data-bc-path e desenha a trilha sozinho.
   O compacto mede um rastro fantasma: scrollWidth
   com overflow visível mente. O que sai fica .is-out
   e deixa o fluxo na hora. O atual não é link.
   Reduced motion está no CSS.

   O QUE É E QUANDO USAR
   - Descrição: O caminho entra, sai e, quando o vão aperta, guarda o meio.
   - Objetivo: Transformar a trilha de navegação (breadcrumb) ao descer ou subir na árvore, medindo overflow real em tempo real (ResizeObserver) para colapsar níveis intermediários em … com menu acessível.
   - Casos de utilização:
     - Exploradores de pastas, catálogos profundos, configurações multi-nível ou sistemas de arquivos.
     - Trilhas cuja largura muda com a janela e não podem quebrar em duas linhas nem vazar horizontalmente.
     - Quando não usar: Navegação plana de 1 nível (use tap-pill-glide A1-04 ou sidebar-collapse A1-17).

   COMPORTAMENTO
   - Funcionamento:
     - Leitura da árvore: readNode monta o grafo a partir de [data-bc-tree] no HTML.
     - Cálculo de slots (slotsFor + overflows): mede se a trilha completa estoura well.scrollWidth > well.clientWidth; se estourar, substitui nós intermediários por um botão … (.bc__more) e popula o popover oculto com os itens escondidos.
     - Animação de morfose (paintTrail): itens que saem recebem .is-out, novos itens entram com .is-in (@keyframes bc-in).
     - Responsividade (ResizeObserver em watchWidth()): recalcula o colapso automaticamente ao redimensionar.
     - Teclado: ArrowLeft/ArrowRight navegam a trilha; ArrowUp/ArrowDown navegam menus; Escape fecha popovers.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Trilha completa | Todos os nós em [data-bc-trail] | Cabe na largura de [data-bc-well] sem overflow. |
   | Trilha compactada | Botão .bc__more (…) inserido | Níveis intermediários recolhidos em menu flutuante acessível. |
   | Entrando / Saindo | .is-in (bc-in) / .is-out | Transição direcional ao navegar para filho ou ancestral. |

   - Eventos: click, mouseover, mouseout, focusin, focusout, keydown, pointerdown — registrados no escopo de [data-pattern="breadcrumb-morph"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: A mesma árvore em três cortes. Transforma mostra o caminho inteiro: o nível novo entra e o que saiu deixa o fluxo na hora. Compacto mede um rastro fantasma num vão de 300px. Se não cabe, o meio vai para as reticências. Interativo, no hover ou no foco de um nível anterior, abre os outros filhos. O atual é o nome em serifa. O filho fica na fileira de baixo. Cinco níveis até Fumê A12.
   - Transições: transition: opacity 200ms ease, translate 200ms ease;; transition: none;; animation: bc-in 280ms cubic-bezier(0.2, 0.8, 0.2, 1);; animation: none;; Keyframes: @keyframes bc-in
   - Lógica / Pseudocódigo real:

       render(demo):
       nodes = pathTo(demo.dataset.bcPath)
       slots = overflows(well, nodes) ? [first, ELLIPSIS(middle), last] : nodes
       paintTrail(demo, slots) // aplica .is-in / .is-out
       paintKids(demo, last)   // renderiza próximos níveis

       // ResizeObserver chama render(demo, silent=true) em mudanças de largura

   - Regras:
     - A árvore de dados vive semanticamente no HTML ([data-bc-tree]), sem fetch().
     - O item atual recebe aria-current="page".
     - Zero overflow horizontal em qualquer largura graças à medição real + ResizeObserver.
   - Exceções:
     - Ausência de ResizeObserver: mantém renderização inicial e nas navegações.
     - Reduced motion: CSS zera @keyframes bc-in e transições.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <ul>, <li>, <nav>, <ol>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-label, aria-current, aria-hidden, aria-expanded, aria-haspopup.
   - Teclado: Teclas tratadas explicitamente no JS: Escape, ArrowLeft, ArrowRight, ArrowUp, ArrowDown (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-current, aria-hidden, aria-expanded, aria-haspopup, aria-label) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="breadcrumb-morph"] .bc__item.is-in, [data-pattern="breadcrumb-morph"] .bc__item.is-out { animation: none; transition: none; } }
     - JS: Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por @media (prefers-reduced-motion: reduce).

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-29-breadcrumb-morph.css
     - scripts/A1-29-breadcrumb-morph.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --bc-ink | var(--ink, #1c1714) | [data-pattern="breadcrumb-morph"] |
   | --bc-soft | var(--ink-soft, #5e564e) | [data-pattern="breadcrumb-morph"] |
   | --bc-muted | var(--muted, #8a8178) | [data-pattern="breadcrumb-morph"] |
   | --bc-paper | var(--white, #fffcf7) | [data-pattern="breadcrumb-morph"] |
   | --bc-line | var(--line, rgba(28, 23, 20, 0.12)) | [data-pattern="breadcrumb-morph"] |

   - Instalação:
     1. Copie styles/A1-29-breadcrumb-morph.css e scripts/A1-29-breadcrumb-morph.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-29-breadcrumb-morph.css"> e <script src="scripts/A1-29-breadcrumb-morph.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="breadcrumb-morph">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="breadcrumb-morph"] (e em html.is-dark [data-pattern="breadcrumb-morph"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="breadcrumb-morph"], os atributos data-* usados pelo JS (data-pattern, data-bc-path, data-bc-cue, data-bc-tree, data-bc-id, data-bc-label, data-bc-demo, data-bc-item, data-bc-go, data-bc-well, data-bc-menu, data-bc-trail, data-bc-seen, data-bc-kids, data-bc-drawn, data-bc-alts) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Compactar por número fixo de itens (ex.: > 4) em vez de medir a largura real (scrollWidth > clientWidth).
     - Esquecer aria-label="Breadcrumb" no <nav> e aria-current="page" no último item.
   - Implementações incorretas:
     - Deixar o breadcrumb quebrar em 3 linhas ou criar barra de rolagem horizontal.
   - Comportamentos a preservar:
     - Medição real de overflow + ResizeObserver.
     - Menu interativo nos nós ocultos sob … e alternador de irmãos (.bc__alt).
   - Limitações:
     - Árvore definida no DOM inicial; para árvores remotas, alimentar [data-bc-tree] antes de inicializar.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="breadcrumb-morph"]');
  if (!root) return;

  var cue = root.querySelector("[data-bc-cue]");
  var source = root.querySelector("[data-bc-tree]");
  if (!source) return;

  var names = { morph: "Transforma", compact: "Compacto", interactive: "Interativo" };

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function readNode(li) {
    var node = {
      id: li.getAttribute("data-bc-id"),
      label: li.getAttribute("data-bc-label") || "",
      children: []
    };
    var ul = null;
    var i;
    for (i = 0; i < li.children.length; i++) {
      if (li.children[i].tagName === "UL") ul = li.children[i];
    }
    if (!ul) return node;
    for (i = 0; i < ul.children.length; i++) {
      if (ul.children[i].tagName === "LI") node.children.push(readNode(ul.children[i]));
    }
    return node;
  }

  var tree = null;
  var first = source.querySelector("li");
  if (first) tree = readNode(first);
  if (!tree) return;

  function find(id, node) {
    var here = node || tree;
    if (!here) return null;
    if (here.id === id) return here;
    var i;
    for (i = 0; i < here.children.length; i++) {
      var hit = find(id, here.children[i]);
      if (hit) return hit;
    }
    return null;
  }

  function pathTo(id) {
    var found = null;
    function walk(node, acc) {
      var next = acc.concat([node]);
      if (node.id === id) {
        found = next;
        return true;
      }
      var i;
      for (i = 0; i < node.children.length; i++) {
        if (walk(node.children[i], next)) return true;
      }
      return false;
    }
    walk(tree, []);
    return found || [];
  }

  function demos() {
    return Array.prototype.slice.call(root.querySelectorAll("[data-bc-demo]"));
  }

  function nodesOf(demo) {
    var key = demo.getAttribute("data-bc-path") || "";
    var ids = key.split("/");
    var nodes = [];
    var i;
    for (i = 0; i < ids.length; i++) {
      if (!ids[i]) continue;
      var node = find(ids[i]);
      if (!node) return [];
      nodes.push(node);
    }
    return nodes;
  }

  function makeCrumb(node, current) {
    var li = document.createElement("li");
    li.className = "bc__item";
    li.setAttribute("data-bc-item", node.id);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bc__crumb";
    btn.textContent = node.label;
    btn.title = node.label;
    if (current) btn.setAttribute("aria-current", "page");
    else btn.setAttribute("data-bc-go", node.id);
    li.appendChild(btn);
    return li;
  }

  function markCurrent(li, current) {
    var btn = li.querySelector(".bc__crumb");
    if (!btn) return;
    var id = li.getAttribute("data-bc-item");
    if (current) {
      btn.setAttribute("aria-current", "page");
      btn.removeAttribute("data-bc-go");
    } else {
      btn.removeAttribute("aria-current");
      btn.setAttribute("data-bc-go", id);
    }
  }

  function liveItem(trail, id) {
    var items = trail.children;
    var i;
    for (i = 0; i < items.length; i++) {
      if (items[i].getAttribute("data-bc-item") === id && !items[i].classList.contains("is-out")) {
        return items[i];
      }
    }
    return null;
  }

  function overflows(well, nodes) {
    var ghost = document.createElement("ol");
    ghost.className = "bc__trail";
    ghost.setAttribute("aria-hidden", "true");
    ghost.style.position = "absolute";
    ghost.style.visibility = "hidden";
    ghost.style.pointerEvents = "none";
    ghost.style.width = "max-content";
    ghost.style.flexWrap = "nowrap";
    var i;
    for (i = 0; i < nodes.length; i++) ghost.appendChild(makeCrumb(nodes[i], i === nodes.length - 1));
    well.appendChild(ghost);
    var wide = ghost.offsetWidth > well.clientWidth + 1;
    well.removeChild(ghost);
    return wide;
  }

  function slotsFor(demo, nodes) {
    var plain = nodes.map(function (node) { return { kind: "crumb", node: node }; });
    if (demo.getAttribute("data-bc-demo") !== "compact" || nodes.length <= 2) return plain;
    var well = demo.querySelector("[data-bc-well]");
    if (!well || !overflows(well, nodes)) return plain;
    return [
      { kind: "crumb", node: nodes[0] },
      { kind: "more", hidden: nodes.slice(1, nodes.length - 1) },
      { kind: "crumb", node: nodes[nodes.length - 1] }
    ];
  }

  function signature(slots) {
    return slots.map(function (slot) {
      if (slot.kind === "more") {
        return "more:" + slot.hidden.map(function (node) { return node.id; }).join(",");
      }
      return slot.node.id;
    }).join("/");
  }

  function ensureMenu(well) {
    var menu = well.querySelector("[data-bc-menu]");
    if (menu) return menu;
    menu = document.createElement("div");
    menu.className = "bc__menu";
    menu.setAttribute("data-bc-menu", "");
    menu.setAttribute("role", "menu");
    menu.hidden = true;
    well.appendChild(menu);
    return menu;
  }

  function fillMenu(well, hidden) {
    var menu = ensureMenu(well);
    while (menu.firstChild) menu.removeChild(menu.firstChild);
    hidden.forEach(function (node) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bc__pick";
      btn.setAttribute("role", "menuitem");
      btn.setAttribute("data-bc-go", node.id);
      btn.textContent = node.label;
      menu.appendChild(btn);
    });
    return menu;
  }

  function clearMenu(well) {
    var menu = well.querySelector("[data-bc-menu]");
    if (!menu) return;
    menu.hidden = true;
    while (menu.firstChild) menu.removeChild(menu.firstChild);
    var more = well.querySelector(".bc__more");
    if (more) more.setAttribute("aria-expanded", "false");
  }

  function paintTrail(demo, slots, silent) {
    var trail = demo.querySelector("[data-bc-trail]");
    var well = demo.querySelector("[data-bc-well]");
    if (!trail || !well) return;
    var seen = (demo.getAttribute("data-bc-seen") || "").split("/");
    var wanted = { more: false };
    slots.forEach(function (slot) {
      if (slot.kind === "more") wanted.more = true;
      else wanted[slot.node.id] = true;
    });

    var leaving = [];
    Array.prototype.slice.call(trail.children).forEach(function (item) {
      if (item.classList.contains("is-out")) return;
      var id = item.getAttribute("data-bc-item");
      if (!wanted[id]) leaving.push(item);
    });
    if (silent) {
      leaving.forEach(function (item) { trail.removeChild(item); });
    } else {
      var origin = well.getBoundingClientRect();
      var placed = leaving.map(function (item) {
        var rect = item.getBoundingClientRect();
        return {
          item: item,
          left: rect.left - origin.left,
          top: rect.top - origin.top
        };
      });
      placed.forEach(function (place) {
        place.item.style.left = place.left + "px";
        place.item.style.top = place.top + "px";
        place.item.classList.remove("is-in");
        place.item.classList.add("is-out");
        place.item.setAttribute("inert", "");
        well.appendChild(place.item);
        window.setTimeout(function () {
          if (place.item.parentNode) place.item.parentNode.removeChild(place.item);
        }, 220);
      });
    }

    var hidden = [];
    slots.forEach(function (slot) {
      if (slot.kind === "more") hidden = slot.hidden;
    });

    slots.forEach(function (slot, index) {
      var last = index === slots.length - 1;
      if (slot.kind === "more") {
        var moreItem = liveItem(trail, "more");
        if (!moreItem) {
          moreItem = document.createElement("li");
          moreItem.className = "bc__item";
          moreItem.setAttribute("data-bc-item", "more");
          var moreBtn = document.createElement("button");
          moreBtn.type = "button";
          moreBtn.className = "bc__more";
          moreBtn.setAttribute("aria-expanded", "false");
          moreBtn.setAttribute("aria-haspopup", "menu");
          moreBtn.setAttribute("aria-label", "Níveis no meio");
          moreBtn.textContent = "…";
          moreItem.appendChild(moreBtn);
          if (!silent) moreItem.classList.add("is-in");
        }
        fillMenu(well, hidden);
        trail.appendChild(moreItem);
        return;
      }
      var item = liveItem(trail, slot.node.id);
      if (!item) {
        item = makeCrumb(slot.node, last);
        if (!silent && seen.indexOf(slot.node.id) === -1) item.classList.add("is-in");
      } else {
        markCurrent(item, last);
      }
      trail.appendChild(item);
    });

    if (!wanted.more) clearMenu(well);
    demo.setAttribute("data-bc-seen", demo.getAttribute("data-bc-path") || "");
  }

  function paintKids(demo, node) {
    var box = demo.querySelector("[data-bc-kids]");
    if (!box || !node) return;
    while (box.firstChild) box.removeChild(box.firstChild);
    if (!node.children.length) {
      var end = document.createElement("p");
      end.className = "bc__end";
      end.textContent = "Fim do caminho.";
      box.appendChild(end);
      return;
    }
    node.children.forEach(function (child) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bc__kid";
      btn.setAttribute("data-bc-go", child.id);
      btn.textContent = child.label;
      box.appendChild(btn);
    });
  }

  function render(demo, silent) {
    var nodes = nodesOf(demo);
    if (!nodes.length) return;
    var slots = slotsFor(demo, nodes);
    var sig = signature(slots);
    if (silent && demo.getAttribute("data-bc-drawn") === sig) return;
    demo.setAttribute("data-bc-drawn", sig);
    paintTrail(demo, slots, silent);
    paintKids(demo, nodes[nodes.length - 1]);
    if (silent) return;
    var current = demo.querySelector('.bc__crumb[aria-current="page"]');
    if (current) current.focus();
  }

  function speak(demo, prevIds, next) {
    var kind = names[demo.getAttribute("data-bc-demo")] || "Caminho";
    var nextIds = next.map(function (node) { return node.id; });
    var name = next[next.length - 1].label;
    var limit = Math.min(prevIds.length, nextIds.length);
    var common = 0;
    var i;
    for (i = 0; i < limit; i++) {
      if (prevIds[i] !== nextIds[i]) break;
      common += 1;
    }
    if (nextIds.length < prevIds.length && common === nextIds.length) say(kind + ". Voltou para " + name + ".");
    else if (common === prevIds.length && nextIds.length > prevIds.length) say(kind + ". Entrou em " + name + ".");
    else say(kind + ". Trocou para " + name + ".");
  }

  function go(demo, id) {
    var next = pathTo(id);
    if (!next.length) return;
    var prevKey = demo.getAttribute("data-bc-path") || "";
    var nextKey = next.map(function (node) { return node.id; }).join("/");
    if (prevKey === nextKey) return;
    demo.setAttribute("data-bc-path", nextKey);
    render(demo, false);
    speak(demo, prevKey ? prevKey.split("/") : [], next);
  }

  function lift(demo) {
    if (!demo) return;
    var kids = demo.querySelector("[data-bc-kids]");
    demo.style.paddingBottom = "";
    if (kids) kids.style.marginTop = "";
    var menu = demo.querySelector("[data-bc-menu]");
    var alts = demo.querySelector("[data-bc-alts]");
    var pop = alts || (menu && !menu.hidden ? menu : null);
    if (!pop) return;
    if (kids) {
      var popRect = pop.getBoundingClientRect();
      var kidsRect = kids.getBoundingClientRect();
      var cover = Math.ceil(popRect.bottom - kidsRect.top + 8);
      if (cover > 0) kids.style.marginTop = cover + "px";
    }
    var overflow = Math.ceil(pop.getBoundingClientRect().bottom - demo.getBoundingClientRect().bottom + 12);
    if (overflow <= 0) return;
    var base = parseFloat(window.getComputedStyle(demo).paddingBottom) || 0;
    demo.style.paddingBottom = (base + overflow) + "px";
  }

  function closeAlts(demo) {
    Array.prototype.slice.call(demo.querySelectorAll("[data-bc-alts]")).forEach(function (pop) {
      if (pop.parentNode) pop.parentNode.removeChild(pop);
    });
    lift(demo);
  }

  function closeMenu(demo) {
    var menu = demo.querySelector("[data-bc-menu]");
    var more = demo.querySelector(".bc__more");
    var was = menu && !menu.hidden;
    if (menu) menu.hidden = true;
    if (more) more.setAttribute("aria-expanded", "false");
    lift(demo);
    return was;
  }

  function closePopovers(demo) {
    var hadAlts = !!demo.querySelector("[data-bc-alts]");
    closeAlts(demo);
    return closeMenu(demo) || hadAlts;
  }

  function openMenu(demo, focusFirst) {
    var menu = demo.querySelector("[data-bc-menu]");
    var more = demo.querySelector(".bc__more");
    if (!menu || !more) return;
    closeAlts(demo);
    menu.hidden = false;
    more.setAttribute("aria-expanded", "true");
    var labels = Array.prototype.map.call(menu.querySelectorAll("button"), function (btn) {
      return btn.textContent;
    });
    if (labels.length) say("Compacto. No meio: " + labels.join(", ") + ".");
    lift(demo);
    if (!focusFirst) return;
    var first = menu.querySelector("button");
    if (first) first.focus();
  }

  function openAlts(demo, crumb) {
    if (!demo || demo.getAttribute("data-bc-demo") !== "interactive") return;
    if (crumb.getAttribute("aria-current") === "page") return;
    var item = crumb.closest(".bc__item");
    if (!item) return;
    var node = find(item.getAttribute("data-bc-item"));
    if (!node || !node.children.length) return;
    if (item.querySelector("[data-bc-alts]")) return;
    closeAlts(demo);
    closeMenu(demo);
    var pop = document.createElement("div");
    pop.className = "bc__alts";
    pop.setAttribute("data-bc-alts", "");
    node.children.forEach(function (child) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bc__alt";
      btn.setAttribute("data-bc-go", child.id);
      btn.textContent = child.label;
      pop.appendChild(btn);
    });
    item.appendChild(pop);
    lift(demo);
  }

  function moveButtons(buttons, current, dir) {
    var index = buttons.indexOf(current);
    if (index < 0) return false;
    var next = index + dir;
    if (next < 0 || next >= buttons.length) return false;
    buttons[next].focus();
    return true;
  }

  root.addEventListener("click", function (event) {
    var goBtn = event.target.closest("[data-bc-go]");
    if (goBtn && root.contains(goBtn)) {
      var demo = goBtn.closest("[data-bc-demo]");
      var id = goBtn.getAttribute("data-bc-go");
      closePopovers(demo);
      go(demo, id);
      return;
    }
    var more = event.target.closest(".bc__more");
    if (!more || !root.contains(more)) return;
    var host = more.closest("[data-bc-demo]");
    var menu = host.querySelector("[data-bc-menu]");
    if (menu && !menu.hidden) closeMenu(host);
    else openMenu(host, true);
  });

  root.addEventListener("mouseover", function (event) {
    var crumb = event.target.closest(".bc__crumb");
    if (!crumb || !root.contains(crumb)) return;
    openAlts(crumb.closest("[data-bc-demo]"), crumb);
  });

  root.addEventListener("mouseout", function (event) {
    var item = event.target.closest(".bc__item");
    if (!item || !root.contains(item)) return;
    if (event.relatedTarget && item.contains(event.relatedTarget)) return;
    var pop = item.querySelector("[data-bc-alts]");
    if (pop && pop.parentNode) pop.parentNode.removeChild(pop);
    lift(item.closest("[data-bc-demo]"));
  });

  root.addEventListener("focusin", function (event) {
    var crumb = event.target.closest(".bc__crumb");
    if (!crumb || !root.contains(crumb)) return;
    openAlts(crumb.closest("[data-bc-demo]"), crumb);
  });

  root.addEventListener("focusout", function (event) {
    var item = event.target.closest(".bc__item");
    if (!item) return;
    window.setTimeout(function () {
      if (document.activeElement && item.contains(document.activeElement)) return;
      var pop = item.querySelector("[data-bc-alts]");
      if (pop && pop.parentNode) pop.parentNode.removeChild(pop);
      lift(item.closest("[data-bc-demo]"));
    }, 0);
  });

  root.addEventListener("keydown", function (event) {
    var key = event.key;
    if (key === "Escape") {
      var host = event.target.closest("[data-bc-demo]");
      if (!host) return;
      if (!closePopovers(host)) return;
      event.preventDefault();
      var back = host.querySelector(".bc__more") || host.querySelector('.bc__crumb[aria-current="page"]');
      if (back) back.focus();
      say((names[host.getAttribute("data-bc-demo")] || "Caminho") + ". O extra fechou.");
      return;
    }
    if (key !== "ArrowLeft" && key !== "ArrowRight" && key !== "ArrowUp" && key !== "ArrowDown") return;
    var demo = event.target.closest("[data-bc-demo]");
    if (!demo || !root.contains(demo)) return;

    var alt = event.target.closest(".bc__alt");
    if (alt) {
      var alts = Array.prototype.slice.call(alt.parentNode.querySelectorAll(".bc__alt"));
      if (moveButtons(alts, alt, key === "ArrowDown" || key === "ArrowRight" ? 1 : -1)) event.preventDefault();
      return;
    }
    var pick = event.target.closest(".bc__pick");
    if (pick) {
      var picks = Array.prototype.slice.call(pick.parentNode.querySelectorAll(".bc__pick"));
      if (moveButtons(picks, pick, key === "ArrowDown" || key === "ArrowRight" ? 1 : -1)) event.preventDefault();
      return;
    }

    var trailBtn = event.target.closest(".bc__crumb, .bc__more");
    if (trailBtn && demo.contains(trailBtn)) {
      if ((key === "ArrowDown" || key === "ArrowUp") && trailBtn.classList.contains("bc__more")) {
        event.preventDefault();
        if (key === "ArrowDown") openMenu(demo, true);
        else closeMenu(demo);
        return;
      }
      if (key === "ArrowDown" && trailBtn.classList.contains("bc__crumb")) {
        var pop = trailBtn.parentNode.querySelector("[data-bc-alts]");
        var firstAlt = pop ? pop.querySelector(".bc__alt") : null;
        if (firstAlt) {
          event.preventDefault();
          firstAlt.focus();
          return;
        }
      }
      if (key === "ArrowLeft" || key === "ArrowRight") {
        var buttons = Array.prototype.filter.call(
          demo.querySelectorAll("[data-bc-trail] .bc__crumb, [data-bc-trail] .bc__more"),
          function (btn) { return !btn.closest(".is-out"); }
        );
        if (moveButtons(buttons, trailBtn, key === "ArrowRight" ? 1 : -1)) event.preventDefault();
      }
      return;
    }

    var kid = event.target.closest(".bc__kid");
    if (!kid) return;
    var kids = Array.prototype.slice.call(demo.querySelectorAll(".bc__kid"));
    if (moveButtons(kids, kid, key === "ArrowRight" || key === "ArrowDown" ? 1 : -1)) event.preventDefault();
  });

  document.addEventListener("pointerdown", function (event) {
    demos().forEach(function (demo) {
      var menu = demo.querySelector("[data-bc-menu]");
      var alts = demo.querySelector("[data-bc-alts]");
      if (menu && !menu.hidden && menu.contains(event.target)) return;
      if (alts && alts.contains(event.target)) return;
      var more = event.target.closest && event.target.closest(".bc__more");
      if (more && demo.contains(more)) return;
      var crumb = event.target.closest && event.target.closest(".bc__crumb");
      if (crumb && demo.contains(crumb)) return;
      closePopovers(demo);
    });
  });

  var widths = {};
  function watchWidth() {
    if (!window.ResizeObserver) return;
    var observer = new ResizeObserver(function (entries) {
      var changed = false;
      entries.forEach(function (entry) {
        var demo = entry.target.closest("[data-bc-demo]");
        if (!demo) return;
        var id = demo.getAttribute("data-bc-demo");
        var w = Math.round(entry.contentRect.width);
        if (widths[id] === w) return;
        widths[id] = w;
        changed = true;
      });
      if (!changed) return;
      demos().forEach(function (demo) { render(demo, true); });
    });
    demos().forEach(function (demo) {
      var well = demo.querySelector("[data-bc-well]");
      if (!well) return;
      widths[demo.getAttribute("data-bc-demo")] = Math.round(well.getBoundingClientRect().width);
      observer.observe(well);
    });
  }

  demos().forEach(function (demo) { render(demo, true); });
  watchWidth();
})();
