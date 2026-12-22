/* ============================================================
   A1-19 · Dark mode wipe
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="dark-wipe"]
   Arquivos: styles/A1-19-dark-wipe.css + scripts/A1-19-dark-wipe.js
   HTML: <section id="dark-wipe"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-19-dark-wipe.css.

   Notas originais do arquivo:
   Escopo do controle: [data-pattern="dark-wipe"]
   O tema é da página: html.is-dark. Este arquivo não
   escreve no localStorage. A capa lembra a classe, então
   recarregar fica como a casa estava. O círculo nasce
   no centro da tela, não no botão. Reduced motion troca
   na hora. O botão acompanha a classe se a capa mudar.

   O QUE É E QUANDO USAR
   - Descrição: O perfil troca a casa. O escuro nasce no centro da tela e abre até as bordas. Aqui a página inteira vira de verdade.
   - Objetivo: Alternar o tema claro/escuro da página inteira usando View Transitions API com uma cortina circular (clip-path: circle) que nasce exatamente do centro do botão clicado.
   - Casos de utilização:
     - Controles de tema claro/escuro em aplicações e documentação.
     - Qualquer troca de tema global que mereça continuidade visual a partir do ponto de clique.
     - Quando não usar: Alternâncias locais de um único card (use toggle-squash A1-01).

   COMPORTAMENTO
   - Funcionamento:
     - Sincronização (MutationObserver no <html>): observa mudanças em class de document.documentElement (ex.: se o botão da capa do Ateliê trocar o tema) e mantém aria-pressed + [data-dk-cue] sempre sincronizados.
     - Clique (click em [data-dk-toggle]): calcula o centro do botão (x, y) e o raio até o canto mais distante da viewport (Math.hypot(maxX, maxY)), define --dk-x, --dk-y, --dk-r em <html>.
     - Transição: se document.startViewTransition existir e !reduce.matches, executa document.startViewTransition(() => apply()) acionando @keyframes dk-wipe em ::view-transition-new(root); caso contrário, chama apply() instantaneamente.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Tema Claro | <html> sem .is-dark + aria-pressed="false" | Paleta clara ativa. |
   | Tema Escuro | html.is-dark + aria-pressed="true" | Paleta escura global ativa + overrides de gestos com fundo claro. |

   - Eventos: click — registrados no escopo de [data-pattern="dark-wipe"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: O clique liga html.is-dark. document.startViewTransition revela o novo tema num círculo de borda macia, devagar, a partir do centro da tela (--dk-x, --dk-y). O segundo clique volta ao claro pelo mesmo caminho. Este botão não escreve sozinho. A capa lembra a escolha, então recarregar fica como a casa estava. Os tokens do livro moram no 00. O wipe e as sobras de fundo claro moram neste arquivo.
   - Transições: animation: none;; animation: dk-wipe 1400ms cubic-bezier(0.45, 0.05, 0.28, 1) both;; Keyframes: @keyframes dk-wipe
   - Lógica / Pseudocódigo real:

       onClick(btn):
       x = rect.left + rect.width / 2 ; y = rect.top + rect.height / 2
       r = hypot(max(x, vw - x), max(y, vh - y))
       html.style.setProperty("--dk-x", x+"px") // idem --dk-y, --dk-r
       if document.startViewTransition && !reduce.matches:
       document.startViewTransition(() => html.classList.toggle("is-dark"))
       else:
       html.classList.toggle("is-dark")

   - Regras:
     - O script não escreve em localStorage diretamente (deixa persistência para a casca/aplicação).
     - MutationObserver garante sincronia mesmo quando outro botão altera html.is-dark.
     - Fallback instantâneo garantido quando startViewTransition não existe ou prefers-reduced-motion: reduce está ativo.
   - Exceções:
     - Navegadores sem document.startViewTransition: cai no apply() direto sem erro.
     - Reduced motion: pula startViewTransition e troca html.is-dark na hora.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>, <span>, <strong>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-pressed, aria-hidden.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (aria-pressed) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { ::view-transition-old(root), ::view-transition-new(root) { animation: none; filter: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-19-dark-wipe.css
     - scripts/A1-19-dark-wipe.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --dk-ink | var(--ink, #1c1714) | [data-pattern="dark-wipe"] |
   | --dk-soft | var(--ink-soft, #5e564e) | [data-pattern="dark-wipe"] |
   | --dk-paper | var(--white, #fffcf7) | [data-pattern="dark-wipe"] |
   | --dk-accent | var(--terracotta, #c24b32) | [data-pattern="dark-wipe"] |
   | --sq-off | #3a332e | html.is-dark [data-pattern="toggle-squash"] |
   | --glide-track | #3a332e | html.is-dark [data-pattern="tap-pill-glide"] |
   | --sk-bone | #3a332e | html.is-dark [data-pattern="skeleton-handoff"] |
   | --sk-shine | #4a433c | html.is-dark [data-pattern="skeleton-handoff"] |
   | --sx-mark | #5a332c | html.is-dark [data-pattern="search-expand"] |
   | --dr-fill | #5a332c | html.is-dark [data-pattern="date-range"] |

   - Instalação:
     1. Copie styles/A1-19-dark-wipe.css e scripts/A1-19-dark-wipe.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-19-dark-wipe.css"> e <script src="scripts/A1-19-dark-wipe.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="dark-wipe">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="dark-wipe"] (e em html.is-dark [data-pattern="dark-wipe"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="dark-wipe"], os atributos data-* usados pelo JS (data-pattern, data-dk-toggle, data-dk-cue) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Esquecer ::view-transition-old(root) { animation: none; mix-blend-mode: normal; z-index: 1; } — causa flash/crossfade indesejado.
     - Usar raio fixo de 100vw em vez de Math.hypot(max(x, vw-x), max(y, vh-y)), deixando cantos sem cobrir.
   - Implementações incorretas:
     - Animar background-color em todos os elementos da página (* { transition: ... }), causando jank severo.
   - Comportamentos a preservar:
     - Cálculo geométrico do raio máximo via Math.hypot a partir do centro do botão.
     - Sincronização reativa via MutationObserver em document.documentElement.
   - Limitações:
     - O efeito circular depende de document.startViewTransition (fallback instantâneo em navegadores sem suporte).
     - styles/A1-19-dark-wipe.css contém só o dark-wipe. Os ajustes de tema escuro dos outros gestos ficam no CSS de cada gesto.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var root = document.querySelector('[data-pattern="dark-wipe"]');
  if (!root) return;

  var button = root.querySelector("[data-dk-toggle]");
  var cue = root.querySelector("[data-dk-cue]");
  if (!button) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function sync() {
    var dark = document.documentElement.classList.contains("is-dark");
    button.setAttribute("aria-pressed", dark ? "true" : "false");
    if (cue) cue.textContent = dark ? "A casa está escura." : "A casa está clara.";
  }

  function apply() {
    document.documentElement.classList.toggle("is-dark");
    sync();
  }

  button.addEventListener("click", function () {
    if (reduce.matches || typeof document.startViewTransition !== "function") {
      apply();
      return;
    }
    document.documentElement.style.setProperty("--dk-x", window.innerWidth / 2 + "px");
    document.documentElement.style.setProperty("--dk-y", window.innerHeight / 2 + "px");
    try {
      document.startViewTransition(apply);
    } catch (err) {
      apply();
    }
  });

  sync();
  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"]
  });
})();
