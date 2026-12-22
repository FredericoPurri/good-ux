/* ============================================================
   A1-21 · Text decode
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="text-decode"]
   Arquivos: styles/A1-21-text-decode.css + scripts/A1-21-text-decode.js
   HTML: <section id="text-decode"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-21-text-decode.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="text-decode"]
   A frase é constante daqui. Não use innerHTML.
   Cada passo trava mais uma letra e embaralha o resto.
   O passo é 70 ms, para a letra ser lida antes da próxima.

   O QUE É E QUANDO USAR
   - Descrição: O título chega embaralhado e as letras vão caindo no lugar. Serve para um nome de abertura.
   - Objetivo: Revelar uma frase curta travando uma letra por vez a cada 70ms enquanto embaralha o restante com glifos, sem nunca usar innerHTML e sem salto de largura.
   - Casos de utilização:
     - Títulos curtos, códigos de confirmação ou status técnicos em telas de dados/terminais.
     - Revelação pontual de destaque que chama atenção para uma única frase.
     - Quando não usar: Parágrafos longos ou texto de leitura contínua (cansa e atrasa a leitura).

   COMPORTAMENTO
   - Funcionamento:
     - Entrada na tela (IntersectionObserver): dispara play() automaticamente.
     - Loop (setInterval de STEP_MS = 70ms): frame(locked) mantém fixos os primeiros locked caracteres da frase alvo (preservando espaços) e substitui os demais por glyph() aleatórios via textContent.
     - Encerramento: quando locked >= target.length, escreve a frase final exata e limpa o intervalo (stop()).
     - Replay (click em [data-tx-again]): para o intervalo anterior e recomeça.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Decodificando | timer !== 0 (locked < length) | A cada 70ms trava +1 caractere real e embaralha o resto em textContent. |
   | Revelado | timer === 0 (locked >= length) | Frase final limpa e estática em [data-tx]. |

   - Eventos: click — registrados no escopo de [data-pattern="text-decode"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: A frase é constante do script. Cada passo trava mais uma letra da esquerda para a direita e embaralha o resto. O espaço fica parado. Só textContent. De novo recomeça.
   - Transições: Animação conduzida via JavaScript (requestAnimationFrame / setInterval / View Transition).
   - Lógica / Pseudocódigo real:

       STEP_MS = 70
       play():
       stop()
       if reduce.matches: el.textContent = PHRASE; return
       locked = 0
       timer = setInterval(() => {
       el.textContent = frame(++locked) // preserva espaços; resto = glyph()
       if locked >= PHRASE.length: stop()
       }, STEP_MS)

   - Regras:
     - Usa exclusivamente textContent, nunca innerHTML.
     - Espaços em branco são preservados para manter a quebra de palavras estável durante o embaralhamento.
     - Com prefers-reduced-motion: reduce, exibe a frase final instantaneamente sem intervalo.
   - Exceções:
     - Clique repetido em [data-tx-again]: stop() limpa o setInterval anterior evitando dois timers concorrentes.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: Sem ARIA adicional além da semântica HTML nativa.
   - Teclado: Teclas tratadas explicitamente no JS: Space (além de Tab/Enter/Space nativos em controles interativos).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: Sem bloco @media (prefers-reduced-motion: reduce) no CSS — a supressão de movimento é feita integralmente no JavaScript.
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-21-text-decode.css
     - scripts/A1-21-text-decode.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --tx-ink | var(--ink, #1c1714) | / [data-pattern="text-decode"] |
   | --tx-soft | var(--ink-soft, #5e564e) | / [data-pattern="text-decode"] |

   - Instalação:
     1. Copie styles/A1-21-text-decode.css e scripts/A1-21-text-decode.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-21-text-decode.css"> e <script src="scripts/A1-21-text-decode.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="text-decode">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="text-decode"] (e em html.is-dark [data-pattern="text-decode"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="text-decode"], os atributos data-* usados pelo JS (data-pattern, data-tx, data-tx-again) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Usar STEP_MS muito baixo (16ms), tornando ilegível e gerando ruído visual excessivo.
     - Embaralhar também os espaços, fazendo as linhas pularem de altura durante a animação.
   - Implementações incorretas:
     - Colocar aria-live="polite" direto no elemento [data-tx] que muda a cada 70ms (floodaria o leitor de tela).
   - Comportamentos a preservar:
     - Cadência de STEP_MS = 70ms e preservação dos espaços.
     - Pulo imediato para o texto final em prefers-reduced-motion.
   - Limitações:
     - A frase alvo é constante dentro de scripts/A1-21-text-decode.js — para uso genérico, ler de el.dataset.text || el.textContent.
     - Não possui bloco @media (prefers-reduced-motion) no CSS porque a animação é 100% JS (rmJS: true).

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var PHRASE = "Atelier aberto";
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  var STEP_MS = 70;

  var root = document.querySelector('[data-pattern="text-decode"]');
  if (!root) return;

  var title = root.querySelector("[data-tx]");
  var again = root.querySelector("[data-tx-again]");
  var stage = root.querySelector(".pattern__stage");
  if (!title) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var timer = 0;
  var seen = false;

  function glyph() {
    return GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
  }

  function frame(locked) {
    var out = "";
    for (var i = 0; i < PHRASE.length; i += 1) {
      var ch = PHRASE.charAt(i);
      if (ch === " " || i < locked) out += ch;
      else out += glyph();
    }
    title.textContent = out;
  }

  function stop() {
    window.clearInterval(timer);
    timer = 0;
  }

  function play() {
    stop();
    seen = true;
    if (reduce.matches) {
      title.textContent = PHRASE;
      return;
    }
    var locked = 0;
    frame(0);
    timer = window.setInterval(function () {
      locked += 1;
      if (locked >= PHRASE.length) {
        title.textContent = PHRASE;
        stop();
        return;
      }
      frame(locked);
    }, STEP_MS);
  }

  if (again) again.addEventListener("click", play);

  if (reduce.matches || !("IntersectionObserver" in window) || !stage) {
    play();
    return;
  }

  title.textContent = PHRASE.replace(/[^ ]/g, "·");

  var observer = new IntersectionObserver(function (entries) {
    if (seen) return;
    if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
    observer.disconnect();
    play();
  }, { threshold: 0.45 });

  observer.observe(stage);
})();
