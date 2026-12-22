/* ============================================================
   A1-31 · Scrollspy navigation
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="scrollspy"]
   Arquivos: styles/A1-31-scrollspy.css + scripts/A1-31-scrollspy.js
   HTML: <section id="scrollspy"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-31-scrollspy.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="scrollspy"]
   Cada corte tem o próprio scroller. A conta é o
   scrollTop mais a faixa, não um observer que pisca
   na fronteira. O clique rola o miolo e não a página.
   O item ativo do menu horizontal entra na vista.
   Reduced motion rola sem suavidade.

   O QUE É E QUANDO USAR
   - Descrição: O menu acompanha a seção que está na vista.
   - Objetivo: Acompanhar em tempo real qual seção está visível dentro de um scroller próprio (por scrollTop + faixa, sem piscar na fronteira), destacando o item ativo no índice com indicador deslizante e suporte a árvore aninhada, sticky e offset.
   - Casos de utilização:
     - Documentação técnica, artigos longos, páginas de configuração ou painéis com índice lateral/superior.
     - Navegação interna em containers com rolagem própria onde cliques no índice não devem rolar a página externa.
     - Quando não usar: Conteúdo curto de 1–2 telas onde um índice só adiciona ruído visual.

   COMPORTAMENTO
   - Funcionamento:
     - Cálculo de seção ativa (currentSection(port)): soma port.scrollTop + coverOf(port) (altura sticky + offset configurável) e percorre as seções para eleger a seção atual — sem flicker de IntersectionObserver na borda; ao chegar no fundo (.is-end), marca a última seção.
     - Pintura (paint(port, quiet)): aplica .is-on e aria-current="location" no botão correspondente, posiciona [data-sy-mark] via placeMark(nav, button) e garante visibilidade do item na nav (reveal).
     - Clique no índice (go(port, id)): rola exclusivamente [data-sy-port] (smooth se [data-sy-smooth] ativo e !reduce.matches) sem rolar a janela externa; aguarda scrollend (ou fallback timeout) para evitar saltos intermediários.
     - Teclado (keydown): ArrowUp/ArrowDown/ArrowLeft/ArrowRight navegam entre botões visíveis da nav.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Item ativo | .is-on + aria-current="location" no botão | Destaque em --sy-mark e indicador [data-sy-mark] alinhado ao item. |
   | Sticky ativo | .is-sticky em [data-sy-port] | Cabeçalho/nav permanece colado no topo do scroller com desconto em coverOf(port). |
   | Fim da rolagem | .is-end em [data-sy-port] | Garante que a última seção curta seja marcada ao encostar no fundo. |

   - Eventos: scrollend, click, keydown, scroll, resize — registrados no escopo de [data-pattern="scrollspy"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: Três cortes no mesmo palco. Lateral gruda e o traço acompanha o item. Horizontal fica no topo e, se o menu não cabe, o item ativo entra na vista. Aninhado marca o grupo e a subseção, e abre o grupo da seção visível. O espião olha o miolo do palco, não a página do livro. O clique rola o miolo. A faixa do balcão entra na conta. O fim do miolo ganha folga para a última seção chegar nessa faixa.
   - Transições: transition: translate 220ms cubic-bezier(0.2, 0.8, 0.2, 1), height 220ms ease, width 220ms ease;; transition: rotate 180ms ease;; transition: none;
   - Lógica / Pseudocódigo real:

       currentSection(port):
       if atBottom(port): return lastSection // .is-end
       y = port.scrollTop + coverOf(port)    // stickyHeight + offset
       return last section where section.offsetTop <= y

       go(port, id):
       targetY = section.offsetTop - coverOf(port)
       port.scrollTo({ top: targetY, behavior: smoothOn() && !reduce.matches ? "smooth" : "auto" })

   - Regras:
     - O cálculo usa scrollTop + coverOf(port) determinístico, nunca IntersectionObserver que oscila na linha de fronteira.
     - Clicar num item rola apenas [data-sy-port], nunca a página inteira.
     - Usa aria-current="location" no item ativo e aria-expanded nos grupos dobráveis.
   - Exceções:
     - Última seção muito curta: detecção de fim de scroll (.is-end) garante que o último item fique alcançável.
     - Redimensionamento (resize): recalcula placeMark e stickHeight.
     - Reduced motion: força rolagem instantânea (behavior: 'auto') mesmo com [data-sy-smooth] ligado.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <nav>, <span>, <section>, <h3>, <h4>.
   - ARIA: Papéis: role="group". Atributos: aria-pressed, aria-label, aria-hidden, aria-current, aria-expanded, aria-live.
   - Teclado: Teclas tratadas explicitamente no JS: ArrowDown, ArrowUp, ArrowLeft, ArrowRight (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-expanded, aria-current, aria-pressed) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="scrollspy"] .sy__mark, [data-pattern="scrollspy"] .sy__fold::before { transition: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-31-scrollspy.css
     - scripts/A1-31-scrollspy.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --sy-ink | var(--ink, #1c1714) | [data-pattern="scrollspy"] |
   | --sy-soft | var(--ink-soft, #5e564e) | [data-pattern="scrollspy"] |
   | --sy-muted | var(--muted, #8a8178) | [data-pattern="scrollspy"] |
   | --sy-paper | var(--white, #fffcf7) | [data-pattern="scrollspy"] |
   | --sy-line | var(--line, rgba(28, 23, 20, 0.12)) | [data-pattern="scrollspy"] |
   | --sy-mark | var(--terracotta, #c24b32) | [data-pattern="scrollspy"] |

   - Instalação:
     1. Copie styles/A1-31-scrollspy.css e scripts/A1-31-scrollspy.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-31-scrollspy.css"> e <script src="scripts/A1-31-scrollspy.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="scrollspy">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="scrollspy"] (e em html.is-dark [data-pattern="scrollspy"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="scrollspy"], os atributos data-* usados pelo JS (data-pattern, data-sy-cue, data-sy-demo, data-sy-id, data-sy-smooth, data-sy-head, data-sy-nav, data-sy-mark, data-sy-go, data-sy-tree, data-sy-parent, data-sy-group, data-sy-fold, data-sy-sticky, data-sy-side, data-sy-offset, data-sy-port) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Usar element.scrollIntoView() no clique — rola também a página inteira fora do demo.
     - Não descontar a altura do cabeçalho sticky (coverOf(port)), fazendo a seção ativa trocar atrasada.
   - Implementações incorretas:
     - Usar IntersectionObserver sem desempate determinístico (faz o destaque piscar entre duas seções).
   - Comportamentos a preservar:
     - Conta determinística scrollTop + coverOf(port) + regra de fundo .is-end.
     - Suporte completo a modo sticky, posição da nav, smooth, offset, árvore dobrável e @media (max-width: 640px).
   - Limitações:
     - Ouvinte de scrollend usa fallback de timeout para navegadores que ainda não disparam scrollend.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="scrollspy"]');
  if (!root) return;

  var cue = root.querySelector("[data-sy-cue]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var seen = {};
  var seenGroup = {};
  var driving = false;

  var kinds = {
    vertical: "Lateral",
    horizontal: "Horizontal",
    nested: "Aninhado"
  };

  function say(text) {
    if (cue) cue.textContent = text;
  }

  function demos() {
    return Array.prototype.slice.call(root.querySelectorAll("[data-sy-demo]"));
  }

  function sectionsOf(port) {
    return Array.prototype.slice.call(port.querySelectorAll("[data-sy-id]"));
  }

  function smoothOn() {
    return root.getAttribute("data-sy-smooth") !== "off" && !reduce.matches;
  }

  function coverOf(port) {
    var head = port.querySelector("[data-sy-head]");
    var cover = head ? head.offsetHeight : 0;
    var demo = port.closest("[data-sy-demo]");
    var nav = port.querySelector("[data-sy-nav]");
    if (demo && demo.getAttribute("data-sy-demo") === "horizontal" && port.classList.contains("is-sticky") && nav) {
      cover += nav.offsetHeight;
    }
    return cover;
  }

  function currentSection(port) {
    var list = sectionsOf(port);
    if (!list.length) return null;
    var line = port.scrollTop + coverOf(port) + 2;
    var hit = list[0];
    var i;
    for (i = 0; i < list.length; i++) {
      if (list[i].offsetTop <= line + 1) hit = list[i];
    }
    var nearEnd = port.scrollTop + port.clientHeight >= port.scrollHeight - 2;
    if (nearEnd) hit = list[list.length - 1];
    return hit;
  }

  function visibleButtons(nav) {
    return Array.prototype.filter.call(nav.querySelectorAll("button"), function (btn) {
      return btn.offsetParent !== null;
    });
  }

  function placeMark(nav, button) {
    var mark = nav.querySelector("[data-sy-mark]");
    if (!mark || !button) return;
    if (nav.classList.contains("sy__nav--row")) {
      mark.style.translate = button.offsetLeft + "px 0";
      mark.style.width = button.offsetWidth + "px";
      mark.style.height = "2px";
      return;
    }
    mark.style.translate = "0 " + button.offsetTop + "px";
    mark.style.height = button.offsetHeight + "px";
    mark.style.width = "2px";
  }

  function reveal(nav, button) {
    if (!nav.classList.contains("sy__nav--row") || !button) return;
    var left = button.offsetLeft;
    var right = left + button.offsetWidth;
    if (left < nav.scrollLeft) nav.scrollTo({ left: Math.max(0, left - 8), behavior: "auto" });
    else if (right > nav.scrollLeft + nav.clientWidth) {
      nav.scrollTo({ left: right - nav.clientWidth + 8, behavior: "auto" });
    }
  }

  function nameOf(port, id) {
    var btn = port.querySelector('[data-sy-go="' + id + '"]');
    if (btn) return btn.textContent.trim();
    var section = port.querySelector('[data-sy-id="' + id + '"]');
    var heading = section ? section.querySelector("h3, h4") : null;
    return heading ? heading.textContent.trim() : id;
  }

  function paint(port, quiet) {
    var hit = currentSection(port);
    if (!hit) return;
    var demo = port.closest("[data-sy-demo]");
    var kind = demo ? demo.getAttribute("data-sy-demo") : "";
    var flat = demo && demo.getAttribute("data-sy-tree") === "flat";
    var id = hit.getAttribute("data-sy-id");
    var parent = hit.getAttribute("data-sy-parent") || id;
    var nav = port.querySelector("[data-sy-nav]");
    if (!nav) return;
    var target = flat ? parent : id;
    var active = null;
    var entered = seenGroup[kind] !== parent;
    Array.prototype.forEach.call(nav.querySelectorAll("[data-sy-group]"), function (group) {
      var mine = group.getAttribute("data-sy-group") === parent;
      group.classList.toggle("is-on", mine);
      if (!mine || flat || !entered) return;
      var subs = group.querySelector(".sy__subs");
      var fold = group.querySelector("[data-sy-fold]");
      if (subs) subs.hidden = false;
      if (fold) fold.setAttribute("aria-expanded", "true");
    });
    if (!flat) seenGroup[kind] = parent;
    Array.prototype.forEach.call(nav.querySelectorAll("[data-sy-go]"), function (btn) {
      var on = btn.getAttribute("data-sy-go") === target && btn.offsetParent !== null;
      if (on) {
        btn.setAttribute("aria-current", "true");
        active = btn;
      } else btn.removeAttribute("aria-current");
    });
    if (!active) {
      Array.prototype.forEach.call(nav.querySelectorAll("[data-sy-go]"), function (btn) {
        var on = btn.getAttribute("data-sy-go") === parent && btn.offsetParent !== null;
        if (on && !active) {
          btn.setAttribute("aria-current", "true");
          active = btn;
        }
      });
    }
    placeMark(nav, active);
    reveal(nav, active);
    if (!quiet && seen[kind] && seen[kind] !== target) {
      say((kinds[kind] || "Seção") + ". " + nameOf(port, target) + ".");
    }
    seen[kind] = target;
  }

  function stickHeight(port) {
    var head = port.querySelector("[data-sy-head]");
    var height = head ? head.offsetHeight : 0;
    port.style.setProperty("--sy-stick", height + "px");
  }

  function trail(port) {
    var sheet = port.querySelector(".sy__sheet");
    if (!sheet) return;
    var room = port.clientHeight - coverOf(port);
    if (room < 48) room = 48;
    sheet.style.paddingBottom = room + "px";
  }

  function apply() {
    var sticky = root.getAttribute("data-sy-sticky") !== "off";
    var end = root.getAttribute("data-sy-side") === "end";
    var offset = root.getAttribute("data-sy-offset") || "0";
    var tree = root.getAttribute("data-sy-tree") !== "flat";
    demos().forEach(function (demo) {
      var port = demo.querySelector("[data-sy-port]");
      if (!port) return;
      port.classList.toggle("is-sticky", sticky);
      port.classList.toggle("is-end", end);
      port.setAttribute("data-sy-offset", offset);
      if (demo.getAttribute("data-sy-demo") === "nested") {
        demo.setAttribute("data-sy-tree", tree ? "tree" : "flat");
      }
      stickHeight(port);
      trail(port);
      paint(port, true);
    });
  }

  function go(port, id) {
    var section = port.querySelector('[data-sy-id="' + id + '"]');
    if (!section) return;
    var top = section.offsetTop - coverOf(port);
    if (top < 0) top = 0;
    driving = true;
    port.scrollTo({ top: top, behavior: smoothOn() ? "smooth" : "auto" });
    var demo = port.closest("[data-sy-demo]");
    var kind = demo ? demo.getAttribute("data-sy-demo") : "";
    say((kinds[kind] || "Seção") + ". Foi para " + nameOf(port, id) + ".");
    seen[kind] = id;
    function done() {
      driving = false;
      paint(port, true);
    }
    if ("onscrollend" in port) {
      port.addEventListener("scrollend", function once() {
        port.removeEventListener("scrollend", once);
        done();
      });
    } else window.setTimeout(done, smoothOn() ? 700 : 40);
  }

  function control(event, selector) {
    var node = event.target.closest(selector);
    if (!node || node === root || node.tagName !== "BUTTON" || !root.contains(node)) return null;
    return node;
  }

  root.addEventListener("click", function (event) {
    var side = control(event, "[data-sy-side]");
    if (side) {
      root.setAttribute("data-sy-side", side.getAttribute("data-sy-side"));
      press("[data-sy-side]", "data-sy-side", side.getAttribute("data-sy-side"));
      apply();
      say(side.getAttribute("data-sy-side") === "end"
        ? "O menu lateral foi para a direita. O horizontal fica no topo."
        : "O menu lateral foi para a esquerda. O horizontal fica no topo.");
      return;
    }
    var offset = control(event, "[data-sy-offset]");
    if (offset) {
      var value = offset.getAttribute("data-sy-offset");
      root.setAttribute("data-sy-offset", value);
      press("[data-sy-offset]", "data-sy-offset", value);
      apply();
      say(value === "0" ? "Sem faixa." : value === "32" ? "Faixa baixa." : "Faixa alta.");
      return;
    }
    var sticky = control(event, "[data-sy-sticky]");
    if (sticky) {
      var on = sticky.getAttribute("aria-pressed") !== "true";
      root.setAttribute("data-sy-sticky", on ? "on" : "off");
      sticky.setAttribute("aria-pressed", on ? "true" : "false");
      apply();
      say(on ? "O menu grudou." : "O menu rola junto.");
      return;
    }
    var smooth = control(event, "[data-sy-smooth]");
    if (smooth) {
      var soft = smooth.getAttribute("aria-pressed") !== "true";
      root.setAttribute("data-sy-smooth", soft ? "on" : "off");
      smooth.setAttribute("aria-pressed", soft ? "true" : "false");
      say(soft ? "A rolagem ficou suave." : "A rolagem ficou direta.");
      return;
    }
    var tree = control(event, "[data-sy-tree]");
    if (tree) {
      var hier = tree.getAttribute("aria-pressed") !== "true";
      root.setAttribute("data-sy-tree", hier ? "tree" : "flat");
      tree.setAttribute("aria-pressed", hier ? "true" : "false");
      seenGroup.nested = "";
      apply();
      say(hier ? "A navegação mostra os grupos." : "A navegação ficou só nos pais.");
      return;
    }
    var fold = control(event, "[data-sy-fold]");
    if (fold) {
      var group = fold.closest("[data-sy-group]");
      var subs = group ? group.querySelector(".sy__subs") : null;
      var open = fold.getAttribute("aria-expanded") !== "true";
      fold.setAttribute("aria-expanded", open ? "true" : "false");
      if (subs) subs.hidden = !open;
      var port = fold.closest("[data-sy-port]");
      if (port) paint(port, true);
      return;
    }
    var link = control(event, "[data-sy-go]");
    if (!link) return;
    var host = link.closest("[data-sy-port]");
    if (!host) return;
    event.preventDefault();
    go(host, link.getAttribute("data-sy-go"));
  });

  function press(selector, attr, value) {
    Array.prototype.forEach.call(root.querySelectorAll(selector), function (btn) {
      if (btn.tagName !== "BUTTON") return;
      btn.setAttribute("aria-pressed", btn.getAttribute(attr) === value ? "true" : "false");
    });
  }

  root.addEventListener("keydown", function (event) {
    var key = event.key;
    if (key !== "ArrowDown" && key !== "ArrowUp" && key !== "ArrowLeft" && key !== "ArrowRight") return;
    var port = event.target.closest("[data-sy-port]");
    if (!port || !root.contains(port)) return;
    if (event.target === port) {
      if (key !== "ArrowDown" && key !== "ArrowUp") return;
      event.preventDefault();
      port.scrollBy({ top: key === "ArrowDown" ? 80 : -80, behavior: smoothOn() ? "smooth" : "auto" });
      return;
    }
    var btn = event.target.closest("button");
    if (!btn) return;
    var nav = btn.closest("[data-sy-nav]");
    if (!nav) return;
    var row = nav.classList.contains("sy__nav--row");
    if (row && (key === "ArrowUp" || key === "ArrowDown")) return;
    if (!row && (key === "ArrowLeft" || key === "ArrowRight")) return;
    var all = visibleButtons(nav);
    var index = all.indexOf(btn);
    if (index < 0) return;
    var next = index + (key === "ArrowDown" || key === "ArrowRight" ? 1 : -1);
    if (next < 0 || next >= all.length) return;
    event.preventDefault();
    all[next].focus();
  });

  demos().forEach(function (demo) {
    var port = demo.querySelector("[data-sy-port]");
    if (!port) return;
    var ticking = false;
    port.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        paint(port, driving);
      });
    }, { passive: true });
  });

  window.addEventListener("resize", function () { apply(); });
  apply();
})();
