/* ============================================================
   00 · Foundation · Geração do arquivo .md (00-export)
   Arquivos comuns do configurador Foundation: foundation/scripts/00-*.js e foundation/styles/00-*.css.
   Escopo: etapa F07 · 100% file:// (sem módulos, sem fetch).

   O QUE FAZ
   - Monta um único Markdown, autossuficiente, para um agente construir site ou aplicação
     exatamente com esta foundation: apresentação pronta para colar no prompt, instruções, identidade, papéis de cor, contraste,
     bloco CSS com tokens (:root, modo escuro) e o CSS das peças, tipografia e fontes,
     espaçamento, grid e breakpoints, superfícies, movimento, camadas, foco,
     especificação dos componentes com estados, comportamento por breakpoint,
     marcação HTML das peças e lista de conferência.
   - copy(f, done): copia esse mesmo texto; é a única cópia do configurador (botão flutuante e etapa F07).
     Usa navigator.clipboard quando existe; senão textarea + execCommand("copy").
   - Usa os mesmos tokens (00-kit tokens) e o mesmo CSS das peças (00-kit componentCss) da prévia.

   CUIDADOS
   - Contraste reprovado é registrado como reprovado; nada é chamado de aprovado sem passar.
   - Texto do usuário vai como texto; cercas de código dentro dele são neutralizadas.
   - Nome do arquivo: foundation-<nome-do-projeto>.md, só com letras, números e hífen.
   ============================================================ */
(function () {
  "use strict";
  var F = window.AtelierFoundation;
  if (!F || !F.kit) return;
  var K = F.kit;
  var BT = String.fromCharCode(96);
  var FENCE = BT + BT + BT;

  function code(v) { return BT + v + BT; }
  function txt(v) { return String(v == null ? "" : v).replace(/\r/g, "").split(FENCE).join("'''").trim(); }
  function cell(v) { return txt(v).replace(/\|/g, "\\|").replace(/\n+/g, " "); }
  function n(v, unit) { return F.fmt(v, 2) + (unit || ""); }
  function ratio(v) { return F.fmt(Math.floor(v * 100) / 100, 2) + ":1"; }
  function lines(v) {
    return txt(v).split("\n").map(function (l) { return l.replace(/^\s*[-*]\s*/, "").trim(); }).filter(Boolean);
  }

  function googleFontsUrl(d) {
    var names = [d.type.fontHeading, d.type.fontBody, d.type.fontMono].map(F.cleanFontName).filter(function (x, i, a) {
      return x && !F.isSystemFont(x) && a.indexOf(x) === i;
    });
    if (!names.length) return "";
    return "https://fonts.googleapis.com/css2?" + names.map(function (x) {
      return "family=" + encodeURIComponent(x).replace(/%20/g, "+") + ":wght@300..800";
    }).join("&") + "&display=swap";
  }

  function tokenCss(d) {
    var list = K.tokens(d);
    var out = [":root {", "  color-scheme: light;"];
    var group = "";
    list.forEach(function (t) {
      if (t.group !== group) { group = t.group; out.push("  /* " + group + " */"); }
      out.push("  " + t.name + ": " + t.light + ";");
    });
    out.push("}", "", "/* Modo escuro: quando o sistema pede escuro e a página não foi forçada ao claro */",
      "@media (prefers-color-scheme: dark) {", "  :root:not([data-theme=\"light\"]) {", "    color-scheme: dark;");
    list.forEach(function (t) { if (t.dark !== t.light) out.push("    " + t.name + ": " + t.dark + ";"); });
    out.push("  }", "}", "", "/* Modo escuro escolhido na página (ex.: botão de tema que põe data-theme=\"dark\" no <html>) */",
      ":root[data-theme=\"dark\"] {", "  color-scheme: dark;");
    list.forEach(function (t) { if (t.dark !== t.light) out.push("  " + t.name + ": " + t.dark + ";"); });
    out.push("}");
    return out.join("\n");
  }

  function escHtml(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  /* Mesma troca que a prévia faz por textContent: nome do projeto e descrição entram na marcação. */
  function fillMarkup(html, d) {
    var project = escHtml((d.identity.project || "").trim() || "Projeto");
    html = html.replace(/(<[^>]*data-fd-project[^>]*>)[^<]*/g, function (m, a) { return a + project; });
    var desc = (d.identity.description || "").trim();
    if (desc) html = html.replace(/(<[^>]*data-fd-description[^>]*>)[^<]*/g, function (m, a) { return a + escHtml(desc); });
    return html;
  }

  function build(f) {
    var d = f.data;
    var id = d.identity;
    var project = txt(id.project) || txt(f.name) || "Projeto";
    var L = [];
    var p = function (s) { L.push(s == null ? "" : s); };

    p("Olá! Esta é a foundation do projeto **" + project + "**, a base visual que o Fred escolheu para montar o site ou a aplicação. Aqui estão a paleta de cores no claro e no escuro, o sistema tipográfico, os espaçamentos e dimensões, os grids, as superfícies, o movimento e a identidade.");
    p("");
    p("Siga este documento em tudo o que construir neste projeto. Se o pedido do que construir não vier junto desta mensagem, leia o documento e pergunte ao Fred por onde começar.");
    p("");
    p("# Foundation · " + project);
    p("");
    p("Arquivo gerado pelo configurador Foundation do Ateliê. Ele basta sozinho: traz os tokens, o CSS, a marcação e as regras para construir o site ou a aplicação **exatamente** como esta foundation define.");
    p("");
    p("## 1. Instruções para o agente");
    p("");
    p("1. Use **somente** os tokens " + code("--fd-*") + " deste arquivo para cor, fonte, tamanho, espaçamento, raio, sombra, movimento e camadas. Não invente cor, tamanho, fonte ou sombra fora desta lista.");
    p("2. Copie o bloco CSS da seção 5 inteiro (tokens + peças) para o projeto. Ele já traz os componentes principais com seus estados.");
    p("3. Modo claro e escuro: o claro fica em " + code(":root") + "; o escuro entra por " + code("prefers-color-scheme: dark") + " ou por " + code('data-theme="dark"') + " no " + code("<html>") + ". Não crie um terceiro conjunto de cores.");
    p("4. Se o projeto **já tem tokens próprios** (por exemplo " + code("--cor-botao") + ", " + code("--cor-cartao") + ", " + code("--cor-primaria") + "), não duplique: aponte os tokens existentes para os desta foundation (ex.: " + code("--cor-primaria: var(--fd-primary);") + ") ou troque, componente por componente, o token antigo pelo " + code("--fd-*") + " equivalente da tabela da seção 3. Mantenha um único valor para cada papel.");
    p("5. Siga a especificação dos componentes (seção 10) e o comportamento por breakpoint (seção 11). Um componente novo deve repetir as mesmas medidas, cores e estados de um componente parecido daqui.");
    p("6. Respeite o que fazer e o que evitar (seção 2) e termine pela lista de conferência (seção 13).");
    p("");
    p("## 2. Identidade do projeto");
    p("");
    p("| Item | Valor |");
    p("|---|---|");
    p("| Nome do projeto | " + cell(project) + " |");
    p("| Foundation salva | " + cell(f.name) + " |");
    p("| Descrição | " + (cell(id.description) || "—") + " |");
    p("| Tom e estilo | " + (cell(id.tone) || "—") + " |");
    p("| Densidade | " + (K.DENSITY[id.density] || K.DENSITY.padrao).label + " (multiplica a escala de espaçamento e os paddings por " + n(K.densityFactor(d)) + ") |");
    p("");
    var dos = lines(id.dos), donts = lines(id.donts);
    p("**O que fazer**");
    p("");
    if (dos.length) dos.forEach(function (x) { p("- " + x); }); else p("- Seguir os tokens e as especificações deste arquivo.");
    p("");
    p("**O que evitar**");
    p("");
    if (donts.length) donts.forEach(function (x) { p("- " + x); }); else p("- Cores, fontes ou medidas que não estejam neste arquivo.");
    p("");

    p("## 3. Papéis das cores");
    p("");
    p("| Token | Papel | Quando usar | Claro | Escuro |");
    p("|---|---|---|---|---|");
    F.COLOR_ROLES.forEach(function (r) {
      p("| " + code(K.COLOR_VAR[r.key]) + " | " + r.label + " | " + r.use + " | " + code(d.colors.light[r.key]) + " | " + code(d.colors.dark[r.key]) + " |");
    });
    p("");

    p("## 4. Contraste (WCAG 2.x)");
    p("");
    p("Limite: 4,5:1 para texto normal (AA). A linha sobre superfície é só informativa (bordas decorativas).");
    p("");
    var fails = [];
    ["light", "dark"].forEach(function (mode) {
      p("### Modo " + (mode === "light" ? "claro" : "escuro"));
      p("");
      p("| Par | Frente | Fundo | Razão | Mínimo | Resultado |");
      p("|---|---|---|---|---|---|");
      F.contrastReport(d.colors, mode).forEach(function (c) {
        var res = c.pass ? "passa" : "REPROVADO";
        if (!c.pass && c.min >= 4.5) fails.push((mode === "light" ? "claro" : "escuro") + ": " + c.label + " (" + ratio(c.ratio) + ")");
        p("| " + c.label + " | " + code(d.colors[mode][c.fg]) + " | " + code(d.colors[mode][c.bg]) + " | " + ratio(c.ratio) + " | " + n(c.min) + ":1 | " + res + " |");
      });
      p("");
    });
    if (fails.length) {
      p("**Atenção: há pares de texto REPROVADOS no contraste.** Não trate esta paleta como aprovada nesses pares; avise quem pediu e proponha ajuste:");
      p("");
      fails.forEach(function (x) { p("- " + x); });
    } else {
      p("Todos os pares de texto conferidos passam em 4,5:1 nos dois modos.");
    }
    p("");

    p("## 5. CSS completo");
    p("");
    var fonts = googleFontsUrl(d);
    p("### 5.1 Fontes");
    p("");
    if (fonts) {
      p("Coloque no " + code("<head>") + ", antes do CSS:");
      p("");
      p(FENCE + "html");
      p('<link rel="preconnect" href="https://fonts.googleapis.com">');
      p('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>');
      p('<link rel="stylesheet" href="' + fonts + '">');
      p(FENCE);
      p("");
      p("Sem internet, valem as fontes de reserva escritas em cada " + code("--fd-font-*") + ".");
    } else {
      p("As fontes escolhidas são do sistema; não é preciso carregar nada.");
    }
    p("");
    p("Fontes: títulos " + code(F.cleanFontName(d.type.fontHeading)) + ", texto " + code(F.cleanFontName(d.type.fontBody)) + ", mono " + code(F.cleanFontName(d.type.fontMono)) + ".");
    p("");
    p("### 5.2 Tokens e peças");
    p("");
    p(FENCE + "css");
    p(tokenCss(d));
    p("");
    p("body { margin: 0; background: var(--fd-bg); color: var(--fd-text); font-family: var(--fd-font-body); }");
    p("");
    p(K.componentCss(d));
    p(K.layoutCss);
    p(FENCE);
    p("");
    var ts = K.typeScale(d), ty = d.type;
    p("## 6. Tipografia");
    p("");
    p("- Tamanho base do texto: " + n(ty.base, " px") + ". Razão da escala: " + n(ty.ratio) + " (cada nível multiplica o anterior pela razão).");
    p("- Pesos: títulos " + ty.weightHeading + ", texto " + ty.weightBody + ", destaque " + ty.weightStrong + ".");
    p("- Altura de linha: títulos " + n(ty.lhHeading) + ", texto " + n(ty.lhBody) + ".");
    p("- Espaço entre letras: títulos " + n(ty.trackingHeading) + " em, rótulos " + n(ty.trackingLabel) + " em.");
    p("- Caixa dos rótulos: " + (ty.labelCase === "uppercase" ? "maiúsculas" : "como escrito") + ". Caixa dos botões: " + (ty.buttonCase === "uppercase" ? "maiúsculas" : "como escrito") + ".");
    p("");
    p("| Token | Uso | Tamanho |");
    p("|---|---|---|");
    [["--fd-size-display", "Título do hero", ts.display], ["--fd-size-h1", "Título H1", ts.h1], ["--fd-size-h2", "Título de seção H2", ts.h2],
     ["--fd-size-h3", "H3", ts.h3], ["--fd-size-h4", "H4 e título de card", ts.h4], ["--fd-size-h5", "H5", ts.h5],
     ["--fd-size-base", "Texto", ts.base], ["--fd-size-sm", "Texto pequeno e células", ts.sm], ["--fd-size-xs", "Rótulos e selos", ts.xs]
    ].forEach(function (r) { p("| " + code(r[0]) + " | " + r[1] + " | " + n(r[2], " px") + " |"); });
    p("");

    var ss = K.spaceScale(d), sp = d.space;
    p("## 7. Espaçamento e dimensões");
    p("");
    p("Unidade base: " + n(sp.unit, " px") + ". Escala: " + code("--fd-space-N") + " = unidade × N × densidade.");
    p("");
    p("| Token | Valor |");
    p("|---|---|");
    ss.forEach(function (v, i) { p("| " + code("--fd-space-" + (i + 1)) + " | " + n(v, " px") + " |"); });
    p("| " + code("--fd-btn-h-sm") + " / " + code("--fd-btn-h-md") + " / " + code("--fd-btn-h-lg") + " | " + n(sp.btnS, " px") + " / " + n(sp.btnM, " px") + " / " + n(sp.btnL, " px") + " |");
    p("| " + code("--fd-field-h-sm") + " / " + code("--fd-field-h-md") + " / " + code("--fd-field-h-lg") + " | " + n(sp.fieldS, " px") + " / " + n(sp.fieldM, " px") + " / " + n(sp.fieldL, " px") + " |");
    p("| " + code("--fd-pad-card") + " | " + n(sp.padCard * K.densityFactor(d), " px") + " |");
    p("| " + code("--fd-pad-section") + " | " + n(sp.padSection * K.densityFactor(d), " px") + " |");
    p("| " + code("--fd-touch-min") + " | " + n(sp.touch, " px") + " (área mínima de toque; botões e campos nunca ficam menores que isso) |");
    p("");

    var g = d.grid;
    p("## 8. Grid e breakpoints");
    p("");
    p("- Container: largura máxima " + n(g.container, " px") + ", centralizado, margem lateral " + n(g.margin, " px") + ".");
    p("- Grade: " + g.columns + " colunas, espaço entre colunas " + n(g.gutter, " px") + ".");
    p("- Breakpoints (largura do contêiner " + code(".fd-root") + "): pequeno " + n(g.bpSm, " px") + ", médio " + n(g.bpMd, " px") + ", grande " + n(g.bpLg, " px") + ".");
    p("- As peças usam " + code("@container fd") + ", então respondem à largura do " + code(".fd-root") + ". Numa página inteira, o " + code(".fd-root") + " ocupa a largura da janela.");
    p("");

    var s = d.surface;
    p("## 9. Superfícies, movimento, camadas e foco");
    p("");
    p("- Raios: controle (botão e campo) " + n(s.radiusControl, " px") + ", card " + n(s.radiusCard, " px") + ", modal " + n(s.radiusModal, " px") + ", pílula/selo " + n(s.radiusPill, " px") + ".");
    p("- Borda: " + n(s.border, " px") + ", cor " + code("--fd-line") + ".");
    p("- Elevação dos cards: nível " + s.elevation + " (" + code("--fd-shadow-card") + "); modal e card em hover usam dois níveis acima (" + code("--fd-shadow-modal") + "). Os níveis 0 a 4 estão em " + code("--fd-shadow-0") + " a " + code("--fd-shadow-4") + ".");
    var tc = d.tech;
    p("- Movimento: rápido " + tc.durFast + " ms (hover, cor), padrão " + tc.durBase + " ms (cards), lento " + tc.durSlow + " ms (entradas maiores). Curva " + code(tc.ease) + ".");
    p("- Movimento reduzido: " + (tc.reducedMotion === "desligar" ? "desligar todas as transições e animações, mesmo sem preferência do sistema (use a classe " + code("fd-no-motion") + " no " + code(".fd-root") + ")." : "o CSS zera transições e animações quando o sistema pede " + code("prefers-reduced-motion: reduce") + "."));
    p("- Camadas (z-index): base " + tc.zBase + ", cabeçalho fixo " + tc.zSticky + ", menu suspenso " + tc.zDropdown + ", véu " + tc.zOverlay + ", modal " + tc.zModal + ", aviso flutuante " + tc.zToast + ".");
    p("- Ícones: " + n(tc.iconSize, " px") + ", traço " + n(tc.iconStroke) + ", cor herdada do texto (" + code("currentColor") + ").");
    p("- Foco: anel de " + n(tc.focusWidth, " px") + " na cor primária, afastado " + n(tc.focusOffset, " px") + ", em " + code(":focus-visible") + ". Nunca remova o foco sem substituto.");
    p("");

    var bw = n(s.border, " px");
    p("## 10. Componentes");
    p("");
    p("Todas as medidas abaixo são os tokens; use a variável, não o número solto.");
    p("");
    p("### Botão primário · " + code(".fd-btn.fd-btn--primary"));
    p("- Fundo " + code("--fd-primary") + ", texto " + code("--fd-on-primary") + ", sem borda visível. Altura média " + code("--fd-btn-h-md") + " (mínimo " + code("--fd-touch-min") + "), padding horizontal " + code("--fd-space-5") + ", raio " + code("--fd-radius-control") + ".");
    p("- Fonte do texto, peso " + code("--fd-weight-strong") + ", caixa " + code("--fd-case-button") + ".");
    p("- Hover: fundo " + code("color-mix(in srgb, var(--fd-primary) 86%, var(--fd-text))") + ". Pressionado: " + code("scale(0.98)") + ". Foco: anel padrão. Desabilitado: opacidade 0,5 e cursor " + code("not-allowed") + ".");
    p("");
    p("### Botão secundário · " + code(".fd-btn.fd-btn--secondary"));
    p("- Igual ao primário, com fundo " + code("--fd-secondary") + " e texto " + code("--fd-on-secondary") + "; hover mistura 14% de " + code("--fd-text") + ".");
    p("");
    p("### Botão terciário · " + code(".fd-btn.fd-btn--tertiary"));
    p("- Fundo transparente, texto e borda " + bw + " " + code("--fd-tertiary") + ". Hover: fundo " + code("--fd-tertiary") + " a 12%.");
    p("");
    p("### Tamanhos de botão");
    p("- Pequeno " + code(".fd-btn--sm") + ": altura " + code("--fd-btn-h-sm") + ", padding " + code("--fd-space-3") + ", fonte " + code("--fd-size-sm") + ". Grande " + code(".fd-btn--lg") + ": altura " + code("--fd-btn-h-lg") + ", padding " + code("--fd-space-6") + ".");
    p("");
    p("### Campo · " + code(".fd-field") + " + " + code(".fd-input"));
    p("- Rótulo acima, " + code("--fd-size-sm") + ", peso forte. Campo com altura " + code("--fd-field-h-md") + ", padding horizontal " + code("--fd-space-3") + ", fundo " + code("--fd-surface") + ", borda " + bw + " " + code("--fd-line") + ", raio " + code("--fd-radius-control") + ".");
    p("- Placeholder em " + code("--fd-text-soft") + ". Hover: borda " + code("--fd-text-soft") + ". Foco: borda " + code("--fd-primary") + " + anel de foco. Desabilitado: fundo " + code("--fd-surface-2") + ", opacidade 0,55.");
    p("- Erro: " + code(".fd-field--error") + ", borda " + code("--fd-error") + ", " + code('aria-invalid="true"') + " e mensagem " + code(".fd-error") + " em " + code("--fd-error") + " abaixo do campo. Dica: " + code(".fd-hint") + " em " + code("--fd-text-soft") + ".");
    p("");
    p("### Escolha · " + code(".fd-choice"));
    p("- Caixa/rádio de 20 px com " + code("accent-color: var(--fd-primary)") + ", rótulo ao lado, altura mínima " + code("--fd-touch-min") + ". Desabilitado: opacidade 0,55.");
    p("");
    p("### Card · " + code(".fd-card"));
    p("- Fundo " + code("--fd-surface") + ", borda " + bw + " " + code("--fd-line") + ", raio " + code("--fd-radius-card") + ", sombra " + code("--fd-shadow-card") + ", padding " + code("--fd-pad-card") + ", espaço interno " + code("--fd-space-3") + ".");
    p("- Título em " + code("--fd-size-h4") + "; texto em " + code("--fd-text-soft") + ". Selo " + code(".fd-card__tag") + ": fundo " + code("--fd-tertiary") + ", texto " + code("--fd-on-tertiary") + ", raio " + code("--fd-radius-pill") + ".");
    p("- Hover: sombra " + code("--fd-shadow-modal") + " e sobe 2 px, em " + code("--fd-duration-base") + ".");
    p("");
    p("### Cabeçalho · " + code(".fd-header"));
    p("- Fixo no topo (" + code("sticky") + ", z-index " + code("--fd-z-sticky") + "), fundo " + code("--fd-surface") + ", borda inferior " + code("--fd-line") + ", altura mínima 64 px, conteúdo no container.");
    p("- Marca na fonte de títulos, " + code("--fd-size-h4") + ". Links em " + code("--fd-text-soft") + "; hover e página atual em " + code("--fd-primary") + ". No celular o menu vira botão de ícone.");
    p("");
    p("### Hero · " + code(".fd-hero"));
    p("- Padding vertical " + code("--fd-pad-section") + ". Grade de " + code("--fd-columns") + " colunas: texto em 7, arte em 5. Título " + code("--fd-size-display") + ", texto de apoio " + code("--fd-size-h6") + " em " + code("--fd-text-soft") + ", até 56 caracteres de largura.");
    p("- Ações: botão primário grande + terciário grande. Arte com degradê de " + code("--fd-primary") + " para " + code("--fd-secondary") + ", raio " + code("--fd-radius-card") + ".");
    p("");
    p("### Tabela · " + code(".fd-table"));
    p("- Moldura com borda " + code("--fd-line") + ", raio " + code("--fd-radius-card") + ", fundo " + code("--fd-surface") + ", rolagem horizontal quando não couber.");
    p("- Cabeçalho em " + code("--fd-surface-2") + ", rótulo " + code("--fd-size-xs") + ", " + code("--fd-text-soft") + ". Células com padding " + code("--fd-space-3") + " × " + code("--fd-space-4") + ", divisória " + code("--fd-line") + ". Linha em hover: " + code("--fd-surface-2") + ".");
    p("- Status com " + code(".fd-badge--success|warning|error") + ": texto na cor do estado, borda da mesma cor, raio pílula.");
    p("");
    p("### Aviso · " + code(".fd-alert"));
    p("- Fundo " + code("--fd-surface") + ", borda na cor do estado com a esquerda 3 px mais grossa, raio " + code("--fd-radius-control") + ", ícone + título forte + texto em " + code("--fd-text") + ".");
    p("- Variações: " + code("--info") + ", " + code("--success") + ", " + code("--warning") + ", " + code("--error") + ".");
    p("");
    p("### Modal · " + code(".fd-modal"));
    p("- Cartão com largura até 440 px, fundo " + code("--fd-surface") + ", borda " + code("--fd-line") + ", raio " + code("--fd-radius-modal") + ", sombra " + code("--fd-shadow-modal") + ", padding " + code("--fd-pad-card") + ".");
    p("- Véu: " + code("--fd-text") + " a 45% sobre a página; camada em z-index " + code("--fd-z-modal") + ". Ações alinhadas à direita: terciário (cancelar) + primário (confirmar).");
    p("- Se usar " + code("<dialog>") + ", ele é só a casca transparente: fundo, borda e largura ficam no cartão interno; o véu é o " + code("::backdrop") + ".");
    p("");
    p("### Rodapé · " + code(".fd-footer"));
    p("- Fundo " + code("--fd-surface-2") + ", borda superior " + code("--fd-line") + ", texto " + code("--fd-text-soft") + ", padding vertical " + code("--fd-space-6") + ". Links em hover: " + code("--fd-primary") + ".");
    p("");

    p("## 11. Comportamento por breakpoint");
    p("");
    p("| Faixa | Largura do " + code(".fd-root") + " | O que muda |");
    p("|---|---|---|");
    p("| Desktop | acima de " + n(g.bpMd, " px") + " | Hero com texto e arte lado a lado (7 + 5 colunas); cards em 3 por linha; menu do cabeçalho visível. |");
    p("| Tablet | até " + n(g.bpMd, " px") + " | Hero empilha texto e arte; cards em 2 por linha. |");
    p("| Celular | até " + n(g.bpSm, " px") + " | Cards em 1 coluna; menu do cabeçalho vira botão; título do hero cai para " + code("--fd-size-h2") + ". |");
    p("");
    p("Breakpoint grande de referência: " + n(g.bpLg, " px") + ". O conteúdo nunca passa de " + code("--fd-container") + ".");
    p("");

    p("## 12. Marcação HTML das peças");
    p("");
    p("A página precisa de um elemento com a classe " + code("fd-root") + " envolvendo tudo (e " + code('data-theme="dark"') + " ou " + code("light") + " no " + code("<html>") + " se houver botão de tema). As etiquetas " + code(".fd-piece__id") + " mostram o ID da referência do Ateliê e podem ser removidas.");
    p("");
    p("### Website");
    p("");
    p(FENCE + "html");
    p('<div class="fd-root">');
    p(fillMarkup(K.markup.website, d));
    p("</div>");
    p(FENCE);
    p("");
    p("### Application");
    p("");
    p(FENCE + "html");
    p('<div class="fd-root">');
    p(fillMarkup(K.markup.application, d));
    p("</div>");
    p(FENCE);
    p("");

    p("## 13. Lista de conferência");
    p("");
    p("- [ ] Toda cor usada é um " + code("--fd-*") + " desta foundation, no claro e no escuro.");
    p("- [ ] Fontes, tamanhos e pesos seguem a seção 6; nenhuma fonte nova foi introduzida.");
    p("- [ ] Espaçamentos, alturas de botão e campo e paddings usam os tokens da seção 7.");
    p("- [ ] Container, colunas, espaço entre colunas e margem lateral seguem a seção 8.");
    p("- [ ] Raios, bordas e sombras seguem a seção 9.");
    p("- [ ] Botões, campos, cards, cabeçalho, hero, tabela, aviso, modal e rodapé têm os estados de hover, foco, desabilitado e erro da seção 10.");
    p("- [ ] O layout muda nos breakpoints da seção 11.");
    p("- [ ] Foco visível pelo teclado em todos os controles; área de toque mínima respeitada; movimento reduzido respeitado.");
    p("- [ ] Contraste conferido nos dois modos" + (fails.length ? "; os pares REPROVADOS da seção 4 foram resolvidos ou avisados." : "."));
    p("- [ ] O que fazer e o que evitar (seção 2) foi seguido.");
    p("");
    return L.join("\n");
  }

  function fileName(f) {
    return "foundation-" + F.slug(f.data.identity.project || f.name) + ".md";
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copy(f, done) {
    var text = build(f);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  }

  F.exporter = { build: build, copy: copy, fileName: fileName, tokenCss: tokenCss, googleFontsUrl: googleFontsUrl };
})();
