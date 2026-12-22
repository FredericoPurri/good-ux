/* ============================================================
   A1-17 · Sidebar collapse
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="sidebar-collapse"]
   Arquivos: styles/A1-17-sidebar-collapse.css + scripts/A1-17-sidebar-collapse.js
   HTML: <section id="sidebar-collapse"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-17-sidebar-collapse.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="sidebar-collapse"]
   .is-collapsed troca a coluna de 160px para 64px.
   Os nomes saem da vista e ficam no texto do botão.
   A seção ativa é aria-current. Não há rota: o miolo
   troca o texto. Recarregar abre a barra de novo.

   O QUE É E QUANDO USAR
   - Descrição: A barra do aplicativo cede a largura. Os ícones ficam. Os nomes continuam no botão, só saem da vista.
   - Objetivo: Recolher a barra lateral de navegação de 160px para 64px (somente ícones) sem perder acessibilidade dos rótulos nem quebrar o fluxo do painel de conteúdo.
   - Casos de utilização:
     - Aplicações desktop com navegação lateral fixa onde o usuário quer ganhar espaço horizontal para tabelas ou editores.
     - Painéis com 4 a 8 seções principais identificáveis por ícone + rótulo curto.
     - Quando não usar: Telas mobile onde a barra não cabe fixa ao lado do conteúdo (use offcanvas A1-30).

   COMPORTAMENTO
   - Funcionamento:
     - Recolher/expandir (click em [data-sb-toggle]): chama setCollapsed(!collapsed), alterna .is-collapsed em [data-sb] e aria-expanded no botão.
     - Troca de seção (click em [data-sb-item]): move aria-current="page" para o item clicado, atualiza [data-sb-title]/[data-sb-copy] e anuncia em [data-sb-status].
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Expandida | aria-expanded="true" (sem .is-collapsed) | Coluna lateral de 160px, ícones e nomes visíveis. |
   | Recolhida | .is-collapsed em [data-sb] + aria-expanded="false" | Coluna encolhe para 64px; nomes saem da vista mas continuam no texto acessível do botão. |
   | Seção ativa | aria-current="page" em [data-sb-item] | Destaque de item ativo no trilho escuro --sb-bar. |

   - Eventos: click — registrados no escopo de [data-pattern="sidebar-collapse"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: A grade vai de 160px a 64px. Os nomes saem da vista com um recorte de um pixel e continuam no nome acessível do botão. O ícone fica no centro. A seção ativa usa aria-current e troca o texto do miolo. Não há rota. A barra fica escura nos dois temas, com ícone claro. O miolo acompanha a página.
   - Transições: transition: grid-template-columns 280ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: rotate 280ms ease;; transition: none;
   - Lógica / Pseudocódigo real:

       setCollapsed(next):
       root.classList.toggle("is-collapsed", next)
       toggleBtn.setAttribute("aria-expanded", String(!next))

       select(item):
       items.forEach(i => i.removeAttribute("aria-current"))
       item.setAttribute("aria-current", "page")
       updatePanel(item); updateStatus(item)

   - Regras:
     - Mesmo recolhida (.is-collapsed), os nomes das seções permanecem no DOM como texto do botão para leitores de tela.
     - aria-expanded reflete o oposto de .is-collapsed.
     - Tema escuro sobrescreve explicitamente --sb-bar, --sb-on, --sb-soft e --sb-panel.
   - Exceções:
     - Reduced motion: tratado inteiramente no CSS (@media (prefers-reduced-motion: reduce) zera transições de largura/opacidade).

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>, <nav>, <svg>, <path>, <circle>, <rect>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-expanded, aria-controls, aria-hidden, aria-label, aria-current.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-current, aria-expanded, aria-label) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="sidebar-collapse"] .sb, [data-pattern="sidebar-collapse"] .sb__grip { transition: none; } }
     - JS: Não precisa de branch JS extra porque toda transição/animação está em CSS e é zerada por @media (prefers-reduced-motion: reduce).

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-17-sidebar-collapse.css
     - scripts/A1-17-sidebar-collapse.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --sb-bar | #1c1714 | / [data-pattern="sidebar-collapse"] |
   | --sb-on | #fffcf7 | / [data-pattern="sidebar-collapse"] |
   | --sb-soft | rgba(255, 252, 247, 0.72) | / [data-pattern="sidebar-collapse"] |
   | --sb-panel | var(--white, #fffcf7) | / [data-pattern="sidebar-collapse"] |
   | --sb-bar | #100e0c | html.is-dark [data-pattern="sidebar-collapse"] |
   | --sb-on | #f4efe8 | html.is-dark [data-pattern="sidebar-collapse"] |
   | --sb-soft | rgba(244, 239, 232, 0.72) | html.is-dark [data-pattern="sidebar-collapse"] |
   | --sb-panel | var(--white, #2a2420) | html.is-dark [data-pattern="sidebar-collapse"] |

   - Instalação:
     1. Copie styles/A1-17-sidebar-collapse.css e scripts/A1-17-sidebar-collapse.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-17-sidebar-collapse.css"> e <script src="scripts/A1-17-sidebar-collapse.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="sidebar-collapse">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="sidebar-collapse"] (e em html.is-dark [data-pattern="sidebar-collapse"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="sidebar-collapse"], os atributos data-* usados pelo JS (data-pattern, data-sb, data-sb-toggle, data-sb-title, data-sb-copy, data-sb-status, data-sb-item) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Remover os rótulos com display: none ao recolher — isso apaga o nome acessível do botão para leitores de tela.
     - Usar aria-selected em vez de aria-current="page" em navegação de seções.
   - Implementações incorretas:
     - Animar margin-left em vez de transicionar a largura da coluna/grid.
   - Comportamentos a preservar:
     - Largura exata 160px ↔ 64px e preservação dos nomes acessíveis no botão.
     - Override explícito de html.is-dark para o trilho escuro.
   - Limitações:
     - Não persiste o estado recolhido entre recarregamentos (responsabilidade da aplicação destino).
     - Não inclui tooltip flutuante nativo nos ícones recolhidos.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var COPY = {
    "Início": "A casa do atelier, com a mesa posta.",
    "Gestos": "Os gestos ficam à mão, mesmo com a barra estreita.",
    "Ficha": "Ana Martins, revisão de movimento.",
    "Ajustes": "A largura mora na classe. Recarregar abre de novo."
  };

  var root = document.querySelector('[data-pattern="sidebar-collapse"]');
  if (!root) return;

  var frame = root.querySelector("[data-sb]");
  var toggle = root.querySelector("[data-sb-toggle]");
  var title = root.querySelector("[data-sb-title]");
  var copy = root.querySelector("[data-sb-copy]");
  var cue = root.querySelector("[data-sb-status]");
  var items = Array.prototype.slice.call(root.querySelectorAll("[data-sb-item]"));
  if (!frame || !toggle || !items.length) return;

  var collapsed = false;

  function setCollapsed(next) {
    collapsed = next;
    frame.classList.toggle("is-collapsed", next);
    toggle.setAttribute("aria-expanded", next ? "false" : "true");
    toggle.setAttribute("aria-label", next ? "Abrir a barra" : "Recolher a barra");
    if (cue) cue.textContent = next ? "A barra está recolhida. Os nomes continuam no botão." : "A barra está aberta.";
  }

  function select(item) {
    items.forEach(function (button) {
      if (button === item) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    var name = item.querySelector(".sb__label").textContent.trim();
    if (title) title.textContent = name;
    if (copy) copy.textContent = COPY[name] || "";
  }

  toggle.addEventListener("click", function () { setCollapsed(!collapsed); });
  items.forEach(function (item) {
    item.addEventListener("click", function () { select(item); });
  });

  setCollapsed(false);
})();
