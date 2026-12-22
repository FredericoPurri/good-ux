/* ============================================================
   A2-11 · Statistics Cards & Progress Indicators
   Não copiar: paleta terracota, serifa, caixa alta e cores do demo ficam no Ateliê; leve só estrutura/mecânica, use os tokens do projeto destino e zere estilos globais de botão (caixa alta, cor primária) dentro da raiz do padrão.
   Escopo: [data-pattern="kpi-progress-cards"]
   Arquivos: styles/A2-11-kpi-progress-cards.css + scripts/A2-11-kpi-progress-cards.js
   HTML: <section id="kpi-progress-cards"> em application/index.html (copie o miolo do .pattern__stage; não há HTML próprio).
   Este arquivo: comportamento, estados, acessibilidade e cuidados. Visual: styles/A2-11-kpi-progress-cards.css.

   O QUE É E QUANDO USAR
   - Descrição: Cartões de KPI com tendência (alta/baixa/estável) e troca de período (7d/30d/90d), barras lineares, anel circular SVG com stroke-dashoffset e indicador de passos.
   - Objetivo: Resumir métricas operacionais e avanço de metas em um painel compacto 100% offline sem biblioteca de gráficos.
   - Casos de utilização:
     - Topo de dashboards gerenciais, acompanhamento de SLA e metas de produção.
     - Quando não usar: Misturar períodos diferentes no mesmo bloco sem indicar claramente qual janela está ativa.

   TOKENS E ESTILO
   - Tokens locais com fallback: --kp-surface, --kp-surface-2, --kp-ink, --kp-muted, --kp-line, --kp-accent, --kp-up, --kp-down
   - Tema claro e escuro: Suporte nativo via bloco html.is-dark [data-pattern="kpi-progress-cards"] redefinindo os tokens locais com contraste AA.
   - Isolamento: 100% dos seletores CSS começam com [data-pattern="kpi-progress-cards"], funcionando mesmo sem styles/00-base.css.

   ESTADOS E TRANSIÇÕES
   - Período ativo: aria-pressed="true".
   - Tendência: .kp-delta--up, .kp-delta--down ou .kp-delta--flat.
   - Passos: .is-done para marcos concluídos e .is-active para o marco atual.

   COMPORTAMENTO E EVENTOS
   - click em [data-kp-period] atualiza os 3 KPIs, larguras das barras, stroke-dashoffset do anel SVG (2 * π * 31) e classes dos 4 passos.

   MOVIMENTO E PREFERS-REDUCED-MOTION
   - Movimento padrão: Barras lineares transitam width em 240ms e o anel SVG transita stroke-dashoffset em 260ms; tabular-nums impede deslocamento horizontal.
   - Movimento reduzido: CSS desliga transition em .kp-linear__fill e .kp-ring__fill.

   ACESSIBILIDADE E RESPONSIVIDADE
   - Acessibilidade: aria-pressed no seletor de período, aria-label no grupo, no anel e no stepper, e resumo anunciado via [data-kp-cue].
   - Responsividade (mobile <= 720px): Abaixo de 720px, .kp-cards e .kp-lower passam para 1 coluna e .kp-stepper usa 2 colunas.

   CASOS DE BORDA E EXTRAÇÃO
   - Casos de borda: Chave de período desconhecida faz fallback seguro para 7d sem NaN no stroke-dashoffset.
   ============================================================ */

(function () {
  "use strict";
  var root = document.querySelector('[data-pattern="kpi-progress-cards"]');
  if (!root) return;

  var DATA = {
    "7d": {
      orders: { val: "148", delta: "+12%", dir: "up", pct: 74, pts: [24, 19, 21, 14, 12, 7, 5] },
      sla: { val: "96,4%", delta: "+1,8%", dir: "up", pct: 96, pts: [18, 15, 16, 12, 10, 9, 6] },
      returns: { val: "2,1%", delta: "-0,4%", dir: "down", pct: 21, pts: [10, 12, 11, 16, 17, 20, 22] },
      ring: 78,
      step: 3
    },
    "30d": {
      orders: { val: "612", delta: "+8%", dir: "up", pct: 82, pts: [22, 20, 16, 17, 11, 9, 6] },
      sla: { val: "94,9%", delta: "0,0%", dir: "flat", pct: 95, pts: [14, 13, 15, 14, 12, 13, 12] },
      returns: { val: "2,6%", delta: "+0,3%", dir: "down", pct: 26, pts: [19, 17, 18, 15, 16, 14, 13] },
      ring: 86,
      step: 3
    },
    "90d": {
      orders: { val: "1.840", delta: "+19%", dir: "up", pct: 92, pts: [25, 22, 18, 15, 10, 6, 3] },
      sla: { val: "97,1%", delta: "+2,4%", dir: "up", pct: 97, pts: [19, 16, 13, 11, 9, 7, 4] },
      returns: { val: "1,7%", delta: "-1,1%", dir: "up", pct: 17, pts: [8, 11, 13, 16, 19, 21, 24] },
      ring: 92,
      step: 4
    }
  };

  var currentPeriod = "7d";
  var simOffset = 0;
  var periodsWrap = root.querySelector("[data-kp-periods]");
  var pill = root.querySelector("[data-kp-pill]");
  var periodBtns = Array.prototype.slice.call(root.querySelectorAll("[data-kp-period]"));
  var refreshBtn = root.querySelector("[data-kp-refresh]");
  var ringCircle = root.querySelector("[data-kp-ring]");
  var ringPct = root.querySelector("[data-kp-ring-pct]");
  var steps = Array.prototype.slice.call(root.querySelectorAll("[data-kp-step]"));
  var cue = root.querySelector("[data-kp-cue]");
  var CIRC = 2 * Math.PI * 33;

  function buildSparkPaths(pts) {
    var d = pts.map(function (y, idx) {
      var x = idx * 20;
      return (idx === 0 ? "M" : "L") + x + " " + y;
    }).join(" ");
    return { line: d, area: d + " L120 28 L0 28 Z" };
  }

  function movePill(btn, instant) {
    if (!pill || !btn) return;
    if (instant) pill.style.transition = "none";
    pill.style.width = btn.offsetWidth + "px";
    pill.style.height = btn.offsetHeight + "px";
    pill.style.transform = "translate3d(" + btn.offsetLeft + "px, " + btn.offsetTop + "px, 0)";
    if (instant) {
      pill.getBoundingClientRect();
      pill.style.transition = "";
    }
  }

  function apply(period, bump) {
    var base = DATA[period] || DATA["7d"];
    currentPeriod = period;

    ["orders", "sla", "returns"].forEach(function (key) {
      var item = base[key];
      var valEl = root.querySelector('[data-kp-val="' + key + '"]');
      var deltaEl = root.querySelector('[data-kp-delta="' + key + '"]');
      var barEl = root.querySelector('[data-kp-bar="' + key + '"]');
      var sparkLine = root.querySelector('[data-kp-spark="' + key + '"]');
      var sparkArea = root.querySelector('[data-kp-spark-area="' + key + '"]');

      var pct = Math.max(8, Math.min(99, item.pct + (bump ? ((simOffset % 2 === 0) ? 4 : -3) : 0)));
      var valText = item.val;
      if (bump && key === "orders") {
        var rawNum = parseInt(item.val.replace(/\./g, ""), 10) + simOffset * 7;
        valText = rawNum.toLocaleString("pt-BR");
      }

      if (valEl) valEl.textContent = valText;
      if (deltaEl) {
        deltaEl.textContent = item.delta;
        deltaEl.className = "kp-delta kp-delta--" + item.dir;
      }
      if (barEl) barEl.style.width = pct + "%";

      var pts = item.pts.map(function (y, i) {
        if (!bump) return y;
        var shift = ((i + simOffset) % 3) - 1;
        return Math.max(3, Math.min(25, y + shift * 2));
      });
      var paths = buildSparkPaths(pts);
      if (sparkLine) sparkLine.setAttribute("d", paths.line);
      if (sparkArea) sparkArea.setAttribute("d", paths.area);
    });

    var ringVal = Math.max(40, Math.min(98, base.ring + (bump ? ((simOffset % 2 === 0) ? 3 : -2) : 0)));
    if (ringCircle) {
      ringCircle.style.strokeDasharray = String(CIRC);
      ringCircle.style.strokeDashoffset = String(CIRC * (1 - ringVal / 100));
    }
    if (ringPct) ringPct.textContent = ringVal + "%";

    steps.forEach(function (st) {
      var n = Number(st.getAttribute("data-kp-step"));
      st.classList.toggle("is-done", n < base.step);
      st.classList.toggle("is-active", n === base.step);
    });

    if (cue) {
      cue.textContent = bump
        ? "Leitura atualizada em tempo real para a janela de " + period + " (meta " + ringVal + "%)."
        : "Indicadores atualizados para a janela de " + period + ".";
    }
  }

  periodBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var p = btn.getAttribute("data-kp-period") || "7d";
      periodBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      movePill(btn, false);
      apply(p, false);
    });
  });

  if (refreshBtn) {
    refreshBtn.addEventListener("click", function () {
      simOffset += 1;
      refreshBtn.classList.remove("is-spinning");
      void refreshBtn.offsetWidth;
      refreshBtn.classList.add("is-spinning");
      apply(currentPeriod, true);
    });
  }

  function syncInitial() {
    var active = periodsWrap ? periodsWrap.querySelector('[aria-pressed="true"]') : periodBtns[0];
    movePill(active, true);
  }

  apply("7d", false);
  requestAnimationFrame(syncInitial);
  window.addEventListener("resize", syncInitial);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncInitial);
  }
})();
