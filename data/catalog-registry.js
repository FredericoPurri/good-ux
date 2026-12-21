/* ============================================================
   ATELIER · Catalog Registry (100% file://, sem fetch, sem ES Modules)
   Define window.ATELIER_CATALOG e window.registerAtelierItems(items).
   Carregado antes de todos os data/catalog-*.js via <script defer>.
   ============================================================ */
(function () {
  "use strict";

  var SEGMENTS = [
    {
      id: "website",
      name: "Website",
      subtitle: "Narrativa, marca e conversão",
      description: "Seções e padrões de páginas públicas: navegação editorial, heróis, banners, galerias, conteúdo, conversão e recursos visuais.",
      href: "website/index.html",
      plannedSprints: ["W1", "W2", "W3"],
      categories: [
        { id: "navegacao", label: "Navegação", description: "Cabeçalhos, menus mega, barras fixas e rodapés." },
        { id: "hero", label: "Hero", description: "Aberturas editoriais, split-screen e chamadas principais." },
        { id: "banners", label: "Banners", description: "Faixas de anúncio, alertas de topo e chamadas intermediárias." },
        { id: "galerias", label: "Galerias", description: "Grades fotográficas, carrosséis editoriais e vitrines." },
        { id: "conteudo", label: "Conteúdo", description: "Blocos de leitura, depoimentos, FAQ e comparativos." },
        { id: "conversao", label: "Conversão", description: "Tabelas de planos, captura de leads e CTAs finais." },
        { id: "visuais", label: "Visuais", description: "Efeitos de rolagem, superfícies e composição visual." }
      ]
    },
    {
      id: "application",
      name: "Application",
      subtitle: "Gestos e componentes funcionais",
      description: "Interações táteis e componentes de produto web: controles, formulários, navegação interna, sobreposições, dados, feedback e microinterações.",
      href: "application/index.html",
      plannedSprints: ["A0", "A1", "A2"],
      categories: [
        { id: "controles", label: "Controles", description: "Botões, interruptores, pílulas de opção e alternadores de estado." },
        { id: "formularios", label: "Formulários", description: "Campos de busca, seleção, datas, dropdowns e validação." },
        { id: "navegacao", label: "Navegação", description: "Barras laterais, acordeões, trilhas, gavetas e scrollspy." },
        { id: "sobreposicoes", label: "Sobreposições", description: "Menus contextuais e diálogos modais." },
        { id: "dados", label: "Dados", description: "Gráficos, contadores, carrosséis e revelação de detalhes." },
        { id: "feedback", label: "Feedback", description: "Esqueletos, telas de carregamento e confirmações visuais." },
        { id: "interacoes", label: "Interações", description: "Inclinação por velocidade, arrastar, deslizar e remoção fluida." }
      ]
    },
    {
      id: "foundation",
      name: "Foundation",
      subtitle: "Tokens, ritmo e linguagem base",
      description: "Alicerce visual e comportamental reutilizável: cores, tipografia, espaçamento, elevação, movimento, grade e ícones.",
      href: "foundation/index.html",
      plannedSprints: ["F1"],
      categories: [
        { id: "cores", label: "Cores", description: "Paleta editorial, contraste claro/escuro e tokens semânticos." },
        { id: "tipografia", label: "Tipografia", description: "Escala Fraunces + Outfit, medidas e hierarquia de leitura." },
        { id: "espacamento", label: "Espaçamento", description: "Ritmo vertical, respiro de palco e densidade de interface." },
        { id: "elevacao", label: "Elevação & Bordas", description: "Raios, linhas divisórias, superfícies e sombras sutis." },
        { id: "movimento", label: "Movimento", description: "Curvas, durações, molas e respeito a prefers-reduced-motion." },
        { id: "layout", label: "Grade & Layout", description: "Colunas, containers, breakpoints e proporções de página." },
        { id: "midia", label: "Ícones & Mídia", description: "SVG inline offline, proporções e placeholders leves." }
      ]
    }
  ];

  var seen = Object.create(null);

  window.ATELIER_CATALOG = {
    version: "1.0",
    segments: SEGMENTS,
    items: []
  };

  window.registerAtelierItems = function registerAtelierItems(items) {
    if (!Array.isArray(items)) return 0;
    var added = 0;
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (!item || !item.id || !item.segment) continue;
      var key = String(item.segment) + ":" + String(item.id);
      if (seen[key]) {
        // Atualiza entrada existente preservando ordem
        for (var j = 0; j < window.ATELIER_CATALOG.items.length; j++) {
          var cur = window.ATELIER_CATALOG.items[j];
          if (cur.segment === item.segment && cur.id === item.id) {
            window.ATELIER_CATALOG.items[j] = item;
            break;
          }
        }
        continue;
      }
      seen[key] = true;
      window.ATELIER_CATALOG.items.push(item);
      added += 1;
    }
    return added;
  };
})();
