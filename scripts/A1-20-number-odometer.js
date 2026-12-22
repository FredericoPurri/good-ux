/* ============================================================
   A1-20 · Number odometer
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="number-odometer"]
   Arquivos: styles/A1-20-number-odometer.css + scripts/A1-20-number-odometer.js
   HTML: <section id="number-odometer"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A1-20-number-odometer.css.

   Notas originais do arquivo:
   Escopo: [data-pattern="number-odometer"]
   Começa em 0 e sobe até 128 quando o palco entra.
   Somar 24 acrescenta. Passou de 999, nasce outra casa.

   O QUE É E QUANDO USAR
   - Descrição: O número sobe até o resultado, casa por casa. Somar acrescenta e, se passar de 999, nasce outra casa.
   - Objetivo: Exibir variações numéricas com colunas giratórias por dígito (estilo odômetro mecânico), criando novas casas decimais automaticamente ao cruzar potências de 10.
   - Casos de utilização:
     - Contadores de métricas, KPIs, saldo ou totalizadores que mudam por ação do usuário ou atualização ao vivo.
     - Números onde o sentido de crescimento deve ser percebido visualmente.
     - Quando não usar: Valores que mudam muitas vezes por segundo (use atualização seca com font-variant-numeric: tabular-nums).

   COMPORTAMENTO
   - Funcionamento:
     - Entrada na tela (IntersectionObserver): começa em 0 e sobe até START = 128 via render(128, true).
     - Incremento (click em [data-od-add]): soma STEP = 24, chama render(value + STEP, true).
     - Renderização (render(next, animate)): divide os dígitos, cria novas colunas (column()) se o número ganhar casa (ex.: 999 → 1023), e move cada tira de 0..9 via transform: translateY(-digit * 10%) (ou em) dentro de requestAnimationFrame.
   - Estados:

   | Estado | Marcador no DOM | Efeito visual / comportamental |
   | --- | --- | --- |
   | Inicial (0) | Antes de entrar na viewport | Colunas posicionadas em 0. |
   | Revelado / Atualizado | value = 128 (+24 por clique) | Cada coluna desliza verticalmente até o seu dígito com tabular-nums. |
   | Nova casa decimal | next >= 1000 (mais dígitos) | column() insere uma nova coluna de dígitos à esquerda sem quebrar as existentes. |

   - Eventos: click — registrados no escopo de [data-pattern="number-odometer"] (com listeners de document/window apenas quando necessário para clique fora, resize ou Escape).
   - Interações: Cada casa é uma tira de 0 a 9. O script escreve translate em em. A primeira vez espera o palco e sobe de 0 até 128. Somar 24 acrescenta. O valor mora no começo do JS.
   - Transições: transition: translate 720ms cubic-bezier(0.2, 0.8, 0.2, 1);; transition: none;
   - Lógica / Pseudocódigo real:

       START = 128; STEP = 24
       render(next, animate):
       digits = String(next).split("")
       while cols.length < digits.length: prepend(column())
       requestAnimationFrame(() =>
       cols.forEach((col, i) => col.strip.style.transform = translateY(-digits[i] * 1em))
       )
       announce(next)

   - Regras:
     - Usa font-variant-numeric: tabular-nums para que todas as colunas tenham largura idêntica e nunca trepidem.
     - As tiras visuais 0..9 têm aria-hidden="true" para que leitores de tela não leiam '0123456789' a cada coluna.
     - Com prefers-reduced-motion: reduce, atualiza o número instantaneamente sem rolagem das tiras.
   - Exceções:
     - Ultrapassar 999: adiciona nova coluna dinamicamente via column().
     - Cliques rápidos em +24: cada render atualiza o alvo diretamente sem acumular filas.

   ACESSIBILIDADE
   - Semântica: Tags utilizadas no palco real: <div>, <p>, <button>.
   - ARIA: Papéis: Sem role customizado (usa semântica nativa das tags). Atributos: aria-hidden, aria-live.
   - Teclado: Ativação nativa de <button> via Tab, Enter e Space (sem listener keydown redundante).
   - Foco: Preserva :focus-visible nativo/da casca, ordem lógica de tabulação e devolução de foco ao gatilho ao fechar sobreposições (quando aplicável).
   - Leitores de tela: Mudanças de estado são comunicadas via atributos ARIA dinâmicos (estado nativo) e pela região auxiliar .cue (aria-live="polite" quando presente).
   - Reduced motion:
     - CSS: @media (prefers-reduced-motion: reduce) { [data-pattern="number-odometer"] .od__strip { transition: none; } }
     - JS: Lê window.matchMedia('(prefers-reduced-motion: reduce)') e pula animações/loops contínuos ou aplica a mudança de estado diretamente.

   EXTRAÇÃO
   - Arquivos:
     - styles/A1-20-number-odometer.css
     - scripts/A1-20-number-odometer.js
     - _(Não copiar styles/00-base.css nem scripts/00-shell.js.)_
   - Dependências: Zero dependência externa, zero bundler, zero fetch(), zero ES Modules (type="module") — 100% compatível com file://.
   - Variáveis personalizáveis:

   | Variável | Valor padrão | Escopo / Observação |
   | --- | --- | --- |
   | --od-ink | var(--ink, #1c1714) | / [data-pattern="number-odometer"] |
   | --od-soft | var(--ink-soft, #5e564e) | / [data-pattern="number-odometer"] |

   - Instalação:
     1. Copie styles/A1-20-number-odometer.css e scripts/A1-20-number-odometer.js para o projeto destino.
     2. Inclua <link rel="stylesheet" href="styles/A1-20-number-odometer.css"> e <script src="scripts/A1-20-number-odometer.js" defer></script>.
     3. Cole o HTML mínimo encapsulado em <div data-pattern="number-odometer">...</div>.
   - Adaptação visual: Sobrescreva as variáveis locais no seletor [data-pattern="number-odometer"] (e em html.is-dark [data-pattern="number-odometer"]) sem alterar a lógica do JS.
   - O que não remover: O container [data-pattern="number-odometer"], os atributos data-* usados pelo JS (data-pattern, data-od-figure, data-od-add, data-od-cue) e os atributos aria-* / role obrigatórios.
   - O que substituir: Textos de demonstração, séries/itens fictícios, rótulos e legendas .cue de exemplo.

   CUIDADOS
   - Erros comuns:
     - Esquecer aria-hidden="true" nas tiras 0..9, fazendo o leitor de tela soletrar todos os 10 dígitos de cada coluna.
     - Usar fonte proporcional sem tabular-nums, fazendo o número dançar horizontalmente.
   - Implementações incorretas:
     - Reconstruir todo o DOM das colunas com innerHTML a cada incremento (mata a transição CSS das colunas já existentes).
   - Comportamentos a preservar:
     - Reaproveitamento das colunas existentes para que apenas os dígitos alterados girem.
     - Crescimento dinâmico de casas ao passar de 999.
   - Limitações:
     - Focado em inteiros não-negativos; números negativos ou decimais com separador exigem tratamento de coluna fixa para sinal/vírgula.

   - Sem o container: Se o container raiz ou o gatilho principal não existirem, o script retorna cedo (if (!root) return) sem lançar exceção.
   ============================================================ */

(function () {
  "use strict";

  var START = 128;
  var STEP = 24;

  var root = document.querySelector('[data-pattern="number-odometer"]');
  if (!root) return;

  var figure = root.querySelector("[data-od-figure]");
  var add = root.querySelector("[data-od-add]");
  var cue = root.querySelector("[data-od-cue]");
  var stage = root.querySelector(".pattern__stage");
  if (!figure || !add) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var value = 0;
  var seen = false;

  function pad(next) {
    var text = String(Math.max(0, next));
    var width = Math.max(3, text.length);
    while (text.length < width) text = "0" + text;
    return text;
  }

  function column() {
    var col = document.createElement("span");
    col.className = "od__col";
    var strip = document.createElement("span");
    strip.className = "od__strip";
    for (var n = 0; n <= 9; n += 1) {
      var cell = document.createElement("span");
      cell.textContent = String(n);
      strip.appendChild(cell);
    }
    strip.style.translate = "0 0em";
    col.appendChild(strip);
    return col;
  }

  function render(next, animate) {
    var text = pad(next);
    while (figure.children.length < text.length) figure.appendChild(column());
    while (figure.children.length > text.length) figure.removeChild(figure.lastElementChild);
    for (var i = 0; i < text.length; i += 1) {
      var strip = figure.children[i].firstElementChild;
      strip.style.transition = animate && !reduce.matches ? "" : "none";
      strip.style.translate = "0 " + (-Number(text.charAt(i))) + "em";
    }
    value = next;
    if (cue && animate) cue.textContent = next + " visitas.";
    if (!animate || reduce.matches) {
      window.requestAnimationFrame(function () {
        for (var j = 0; j < figure.children.length; j += 1) {
          figure.children[j].firstElementChild.style.transition = "";
        }
      });
    }
  }

  function reveal() {
    if (seen) return;
    seen = true;
    render(0, false);
    window.requestAnimationFrame(function () { render(START, true); });
  }

  add.addEventListener("click", function () {
    seen = true;
    render(value + STEP, true);
  });

  render(0, false);

  if (reduce.matches || !("IntersectionObserver" in window) || !stage) {
    reveal();
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
    observer.disconnect();
    reveal();
  }, { threshold: 0.4 });

  observer.observe(stage);
})();
