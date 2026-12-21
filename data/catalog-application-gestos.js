/* ============================================================
   ATELIER · Catalog — Application · 31 Gestos Originais
   Mapeamento oficial nas 7 categorias de APPLICATION:
     controles (7):      01, 02, 03, 04, 06, 10, 19
     formularios (5):    08, 12, 14, 16, 18
     navegacao (5):      17, 27, 29, 30, 31
     sobreposicoes (2):  07, 13
     dados (5):          11, 20, 21, 25, 28
     feedback (3):       05, 15, 24
     interacoes (4):     09, 22, 23, 26
   ============================================================ */
(function () {
  "use strict";
  if (typeof window.registerAtelierItems !== "function") return;

  window.registerAtelierItems([
    {
      "id": "toggle-squash",
      "number": "01",
      "name": "Toggle squash",
      "segment": "application",
      "category": "controles",
      "categoryLabel": "Controles",
      "summary": "O interruptor esmaga no clique e o knob viaja como borracha, sem sair do trilho.",
      "tags": [
        "toggle",
        "switch",
        "interruptor",
        "controle",
        "boolean",
        "liga",
        "desliga",
        "squash",
        "elastic",
        "borracha",
        "booleano",
        "aria-checked"
      ],
      "css": "styles/01-toggle-squash.css",
      "js": "scripts/01-toggle-squash.js",
      "href": "application/index.html#toggle-squash",
      "doc": "docs/application/controles/toggle-squash.md",
      "docPath": "docs/application/controles/toggle-squash.md",
      "status": "ready",
      "variations": [
        "Desligado (repouso)",
        "Ligado (.is-on)",
        "Esmagando (.is-squashing)",
        "Reduced motion (troca instantânea)"
      ],
      "related": [
        "tap-pill-glide",
        "liquid-heart",
        "dark-wipe"
      ]
    },
    {
      "id": "hold-to-confirm",
      "number": "02",
      "name": "Hold to confirm",
      "segment": "application",
      "category": "controles",
      "categoryLabel": "Controles",
      "summary": "Segurar até encher confirma. Soltar antes devolve o botão e não faz nada.",
      "tags": [
        "hold",
        "confirm",
        "segurar",
        "confirmar",
        "destrutivo",
        "botao",
        "button",
        "progresso",
        "long press",
        "confirmacao",
        "scaleX",
        "raf",
        "long-press"
      ],
      "css": "styles/02-hold-to-confirm.css",
      "js": "scripts/02-hold-to-confirm.js",
      "href": "application/index.html#hold-to-confirm",
      "doc": "docs/application/controles/hold-to-confirm.md",
      "docPath": "docs/application/controles/hold-to-confirm.md",
      "status": "ready",
      "variations": [
        "Repouso",
        "Segurando (.is-holding, 900ms)",
        "Confirmado (.is-done, reset 1400ms)",
        "Cancelamento antecipado"
      ],
      "related": [
        "button-to-progress",
        "delete-collapse",
        "checkmark-draw"
      ]
    },
    {
      "id": "magnetic-button",
      "number": "03",
      "name": "Magnetic button",
      "segment": "application",
      "category": "controles",
      "categoryLabel": "Controles",
      "summary": "O botão anda uma fração do caminho até o ponteiro e volta com mola quando o ponteiro sai.",
      "tags": [
        "magnetic",
        "magnetico",
        "botao",
        "button",
        "ponteiro",
        "cursor",
        "hover",
        "mola",
        "spring",
        "cta",
        "pointermove",
        "raf",
        "lerp",
        "translate3d"
      ],
      "css": "styles/03-magnetic-button.css",
      "js": "scripts/03-magnetic-button.js",
      "href": "application/index.html#magnetic-button",
      "doc": "docs/application/controles/magnetic-button.md",
      "docPath": "docs/application/controles/magnetic-button.md",
      "status": "ready",
      "variations": [
        "Repouso centralizado",
        "Atração proporcional ao ponteiro",
        "Retorno amortecido",
        "Touch / Reduced motion (estático)"
      ],
      "related": [
        "velocity-tilt",
        "button-to-progress"
      ]
    },
    {
      "id": "tap-pill-glide",
      "number": "04",
      "name": "Tap pill glide",
      "segment": "application",
      "category": "controles",
      "categoryLabel": "Controles",
      "summary": "Uma pílula só desliza até o período escolhido e estica um pouco no meio do caminho.",
      "tags": [
        "segmented",
        "pill",
        "pilula",
        "tabs",
        "abas",
        "filtro",
        "periodo",
        "toggle",
        "glide",
        "desliza",
        "segmented-control",
        "tablist",
        "roving-tabindex",
        "offsetLeft"
      ],
      "css": "styles/04-tap-pill-glide.css",
      "js": "scripts/04-tap-pill-glide.js",
      "href": "application/index.html#tap-pill-glide",
      "doc": "docs/application/controles/tap-pill-glide.md",
      "docPath": "docs/application/controles/tap-pill-glide.md",
      "status": "ready",
      "variations": [
        "Segmento ativo com pílula deslizante",
        "Squash de trajeto (.is-gliding)",
        "Roving tabindex por teclado",
        "Reduced motion (salto seco)"
      ],
      "related": [
        "toggle-squash",
        "scrollspy"
      ]
    },
    {
      "id": "skeleton-handoff",
      "number": "05",
      "name": "Skeleton handoff",
      "segment": "application",
      "category": "feedback",
      "categoryLabel": "Feedback",
      "summary": "O osso e o texto dividem a mesma célula. Um apaga onde o outro acende, e o card não pula.",
      "tags": [
        "skeleton",
        "esqueleto",
        "loading",
        "carregamento",
        "shimmer",
        "placeholder",
        "cls",
        "layout shift",
        "handoff",
        "layout-shift",
        "aria-busy",
        "intersection-observer"
      ],
      "css": "styles/05-skeleton-handoff.css",
      "js": "scripts/05-skeleton-handoff.js",
      "href": "application/index.html#skeleton-handoff",
      "doc": "docs/application/feedback/skeleton-handoff.md",
      "docPath": "docs/application/feedback/skeleton-handoff.md",
      "status": "ready",
      "variations": [
        "Carregando com shimmer (aria-busy=true)",
        "Pronto (.is-ready)",
        "Replay manual",
        "Reduced motion (osso estático)"
      ],
      "related": [
        "loading-screen",
        "checkmark-draw"
      ]
    },
    {
      "id": "button-to-progress",
      "number": "06",
      "name": "Button to progress",
      "segment": "application",
      "category": "controles",
      "categoryLabel": "Controles",
      "summary": "O mesmo botão encolhe até um círculo, o arco anda, vira confirmação e volta a ser botão.",
      "tags": [
        "button",
        "botao",
        "progress",
        "progresso",
        "submit",
        "envio",
        "loading",
        "morph",
        "spinner",
        "confirmacao",
        "svg-ring",
        "stroke-dashoffset",
        "aria-busy"
      ],
      "css": "styles/06-button-to-progress.css",
      "js": "scripts/06-button-to-progress.js",
      "href": "application/index.html#button-to-progress",
      "doc": "docs/application/controles/button-to-progress.md",
      "docPath": "docs/application/controles/button-to-progress.md",
      "status": "ready",
      "variations": [
        "Idle (repouso)",
        "Loading (.is-loading + arco SVG)",
        "Done (.is-done + check)",
        "Reduced motion (sem encolher)"
      ],
      "related": [
        "hold-to-confirm",
        "checkmark-draw",
        "loading-screen"
      ]
    },
    {
      "id": "origin-aware-menu",
      "number": "07",
      "name": "Origin aware menu",
      "segment": "application",
      "category": "sobreposicoes",
      "categoryLabel": "Sobreposições",
      "summary": "O menu cresce a partir do clique. Pelo teclado, cresce a partir do centro do gatilho.",
      "tags": [
        "menu",
        "popover",
        "context",
        "acoes",
        "actions",
        "origin",
        "origem",
        "dropdown",
        "overlay",
        "sobreposicao",
        "context-menu",
        "transform-origin",
        "menuitem",
        "aria-haspopup",
        "floating"
      ],
      "css": "styles/07-origin-aware-menu.css",
      "js": "scripts/07-origin-aware-menu.js",
      "href": "application/index.html#origin-aware-menu",
      "doc": "docs/application/sobreposicoes/origin-aware-menu.md",
      "docPath": "docs/application/sobreposicoes/origin-aware-menu.md",
      "status": "ready",
      "variations": [
        "Abertura por ponteiro (transform-origin dinâmico)",
        "Abertura por teclado (origem no gatilho)",
        "Item destrutivo (--oa-danger)",
        "Reduced motion"
      ],
      "related": [
        "modal-open",
        "dropdown"
      ]
    },
    {
      "id": "search-expand",
      "number": "08",
      "name": "Search expand",
      "segment": "application",
      "category": "formularios",
      "categoryLabel": "Formulários",
      "summary": "O campo cresce a partir do ícone, para a direita. A lista filtra os gestos daqui.",
      "tags": [
        "search",
        "busca",
        "pesquisa",
        "filtro",
        "input",
        "campo",
        "expand",
        "lupa",
        "autocomplete",
        "listbox",
        "mark",
        "highlight",
        "accent-insensitive"
      ],
      "css": "styles/08-search-expand.css",
      "js": "scripts/08-search-expand.js",
      "href": "application/index.html#search-expand",
      "doc": "docs/application/formularios/search-expand.md",
      "docPath": "docs/application/formularios/search-expand.md",
      "status": "ready",
      "variations": [
        "Recolhido (ícone)",
        "Expandido (.is-open)",
        "Com destaque <mark>",
        "Estado vazio ([data-sx-empty])"
      ],
      "related": [
        "dropdown",
        "select-modes",
        "input-shake"
      ]
    },
    {
      "id": "velocity-tilt",
      "number": "09",
      "name": "Velocity tilt",
      "segment": "application",
      "category": "interacoes",
      "categoryLabel": "Interações",
      "summary": "A inclinação segue o ponteiro, e a velocidade dá um tranco por cima. Parar não é a mesma coisa que passar rápido.",
      "tags": [
        "tilt",
        "inclinacao",
        "3d",
        "card",
        "cartao",
        "velocidade",
        "velocity",
        "hover",
        "ponteiro",
        "fisica",
        "perspective",
        "glare",
        "inercia",
        "raf"
      ],
      "css": "styles/09-velocity-tilt.css",
      "js": "scripts/09-velocity-tilt.js",
      "href": "application/index.html#velocity-tilt",
      "doc": "docs/application/interacoes/velocity-tilt.md",
      "docPath": "docs/application/interacoes/velocity-tilt.md",
      "status": "ready",
      "variations": [
        "Repouso plano",
        "Inclinação por posição + velocidade",
        "Reflexo especular (glare)",
        "Tema escuro (sombra e borda reforçadas)"
      ],
      "related": [
        "magnetic-button",
        "carousel-depth"
      ]
    },
    {
      "id": "liquid-heart",
      "number": "10",
      "name": "Liquid heart",
      "segment": "application",
      "category": "controles",
      "categoryLabel": "Controles",
      "summary": "O coração esmaga, o líquido sobe dentro do contorno e três gotas saltam. Clicar de novo esvazia.",
      "tags": [
        "like",
        "curtir",
        "favorito",
        "favorite",
        "heart",
        "coracao",
        "liquid",
        "liquido",
        "toggle",
        "microinteracao",
        "svg",
        "clipPath",
        "onda",
        "aria-pressed"
      ],
      "css": "styles/10-liquid-heart.css",
      "js": "scripts/10-liquid-heart.js",
      "href": "application/index.html#liquid-heart",
      "doc": "docs/application/controles/liquid-heart.md",
      "docPath": "docs/application/controles/liquid-heart.md",
      "status": "ready",
      "variations": [
        "Não curtido (vazio)",
        "Curtido (.is-liked com onda)",
        "Explosão de gotas (.is-pop)",
        "Reduced motion (preenchimento seco)"
      ],
      "related": [
        "toggle-squash",
        "checkmark-draw"
      ]
    },
    {
      "id": "charts",
      "number": "11",
      "name": "Charts",
      "segment": "application",
      "category": "dados",
      "categoryLabel": "Dados",
      "summary": "Uma série, dois jeitos de ler. Linha para a tendência, barras para o tamanho de cada dia. O eixo não se mexe.",
      "tags": [
        "chart",
        "charts",
        "grafico",
        "graficos",
        "linha",
        "barras",
        "line",
        "bar",
        "svg",
        "dados",
        "analytics",
        "metricas",
        "tooltip",
        "pathLength"
      ],
      "css": "styles/11-charts.css",
      "js": "scripts/11-charts.js",
      "href": "application/index.html#charts",
      "doc": "docs/application/dados/charts.md",
      "docPath": "docs/application/dados/charts.md",
      "status": "ready",
      "variations": [
        "Modo Linha (.is-line)",
        "Modo Barras (.is-bar)",
        "Tooltip / ponto ativo (.is-hot)",
        "Reduced motion (desenho instantâneo)"
      ],
      "related": [
        "number-odometer",
        "tap-pill-glide"
      ]
    },
    {
      "id": "date-range",
      "number": "12",
      "name": "Date range",
      "segment": "application",
      "category": "formularios",
      "categoryLabel": "Formulários",
      "summary": "Um campo partido em De e Até. Um calendário, da mesma largura, abre embaixo.",
      "tags": [
        "date",
        "data",
        "calendario",
        "calendar",
        "periodo",
        "intervalo",
        "range",
        "de",
        "ate",
        "picker",
        "formulario",
        "datas",
        "date-picker",
        "popover"
      ],
      "css": "styles/12-date-range.css",
      "js": "scripts/12-date-range.js",
      "href": "application/index.html#date-range",
      "doc": "docs/application/formularios/date-range.md",
      "docPath": "docs/application/formularios/date-range.md",
      "status": "ready",
      "variations": [
        "Sem seleção",
        "Apenas início (com .is-preview)",
        "Intervalo fechado (.is-start/.is-between/.is-end)",
        "Limpar período"
      ],
      "related": [
        "dropdown",
        "select-modes"
      ]
    },
    {
      "id": "modal-open",
      "number": "13",
      "name": "Modal open",
      "segment": "application",
      "category": "sobreposicoes",
      "categoryLabel": "Sobreposições",
      "summary": "O diálogo nasce no centro do botão e pousa no meio da tela. O fundo borra junto. O X ou o clique fora devolvem o foco.",
      "tags": [
        "modal",
        "dialog",
        "dialogo",
        "popup",
        "overlay",
        "backdrop",
        "blur",
        "sobreposicao",
        "focus trap",
        "top-layer",
        "showModal",
        "escape"
      ],
      "css": "styles/13-modal-open.css",
      "js": "scripts/13-modal-open.js",
      "href": "application/index.html#modal-open",
      "doc": "docs/application/sobreposicoes/modal-open.md",
      "docPath": "docs/application/sobreposicoes/modal-open.md",
      "status": "ready",
      "variations": [
        "Entrada do gatilho (md-in)",
        "Backdrop desfocado (--md-blur 16px)",
        "Saída animada (.is-closing / md-out)",
        "Reduced motion"
      ],
      "related": [
        "origin-aware-menu",
        "offcanvas"
      ]
    },
    {
      "id": "dropdown",
      "number": "14",
      "name": "Dropdown",
      "segment": "application",
      "category": "formularios",
      "categoryLabel": "Formulários",
      "summary": "O campo mostra o substantivo escolhido. A lista tem a mesma largura e um visto no item atual.",
      "tags": [
        "dropdown",
        "select",
        "lista",
        "listbox",
        "combobox",
        "escolha",
        "opcao",
        "formulario",
        "typeahead",
        "option"
      ],
      "css": "styles/14-dropdown.css",
      "js": "scripts/14-dropdown.js",
      "href": "application/index.html#dropdown",
      "doc": "docs/application/formularios/dropdown.md",
      "docPath": "docs/application/formularios/dropdown.md",
      "status": "ready",
      "variations": [
        "Fechado",
        "Aberto (.is-open)",
        "Fechando (.is-closing)",
        "Typeahead por teclado"
      ],
      "related": [
        "select-modes",
        "origin-aware-menu",
        "date-range"
      ]
    },
    {
      "id": "loading-screen",
      "number": "15",
      "name": "Loading screen",
      "segment": "application",
      "category": "feedback",
      "categoryLabel": "Feedback",
      "summary": "O véu nasce em gradiente, do centro até as bordas. A barra corre. O véu recolhe do mesmo jeito.",
      "tags": [
        "loading",
        "carregamento",
        "splash",
        "veu",
        "overlay",
        "progresso",
        "barra",
        "transicao",
        "feedback",
        "loader",
        "preloader",
        "radial",
        "clip-path",
        "barra-de-progresso"
      ],
      "css": "styles/15-loading-screen.css",
      "js": "scripts/15-loading-screen.js",
      "href": "application/index.html#loading-screen",
      "doc": "docs/application/feedback/loading-screen.md",
      "docPath": "docs/application/feedback/loading-screen.md",
      "status": "ready",
      "variations": [
        "Véu abrindo (.is-cover)",
        "Barra correndo (.is-running)",
        "Véu recolhendo (.is-closing)",
        "Concluído (.is-done)"
      ],
      "related": [
        "skeleton-handoff",
        "button-to-progress"
      ]
    },
    {
      "id": "select-modes",
      "number": "16",
      "name": "Select modes",
      "segment": "application",
      "category": "formularios",
      "categoryLabel": "Formulários",
      "summary": "O mesmo campo aceita um item ou vários. No simples a lista fecha. No múltiplo ela soma pastilhas e continua aberta.",
      "tags": [
        "select",
        "multiselect",
        "multiplo",
        "simples",
        "chips",
        "pastilhas",
        "tags",
        "combobox",
        "formulario",
        "listbox",
        "aria-multiselectable"
      ],
      "css": "styles/16-select-modes.css",
      "js": "scripts/16-select-modes.js",
      "href": "application/index.html#select-modes",
      "doc": "docs/application/formularios/select-modes.md",
      "docPath": "docs/application/formularios/select-modes.md",
      "status": "ready",
      "variations": [
        "Modo Simples (.is-single)",
        "Modo Múltiplo com pastilhas (.is-multi)",
        "Vazio vs Preenchido (.is-filled)",
        "Typeahead por teclado"
      ],
      "related": [
        "dropdown",
        "search-expand",
        "date-range"
      ]
    },
    {
      "id": "sidebar-collapse",
      "number": "17",
      "name": "Sidebar collapse",
      "segment": "application",
      "category": "navegacao",
      "categoryLabel": "Navegação",
      "summary": "A barra do aplicativo cede a largura. Os ícones ficam. Os nomes continuam no botão, só saem da vista.",
      "tags": [
        "sidebar",
        "barra lateral",
        "rail",
        "trilho",
        "collapse",
        "recolher",
        "menu",
        "navegacao",
        "app shell",
        "menu-lateral",
        "aria-current"
      ],
      "css": "styles/17-sidebar-collapse.css",
      "js": "scripts/17-sidebar-collapse.js",
      "href": "application/index.html#sidebar-collapse",
      "doc": "docs/application/navegacao/sidebar-collapse.md",
      "docPath": "docs/application/navegacao/sidebar-collapse.md",
      "status": "ready",
      "variations": [
        "Expandida (160px)",
        "Recolhida (.is-collapsed, 64px)",
        "Item ativo (aria-current)",
        "Tema escuro (html.is-dark)"
      ],
      "related": [
        "offcanvas",
        "scrollspy",
        "nested-accordion"
      ]
    },
    {
      "id": "input-shake",
      "number": "18",
      "name": "Input shake",
      "segment": "application",
      "category": "formularios",
      "categoryLabel": "Formulários",
      "summary": "O valor foi recusado. Só o campo vibra, no envio. A frase fica quieta embaixo e o botão não entra na dança.",
      "tags": [
        "input",
        "campo",
        "shake",
        "vibrar",
        "erro",
        "error",
        "validacao",
        "validation",
        "formulario",
        "recusa",
        "aria-invalid",
        "aria-describedby"
      ],
      "css": "styles/18-input-shake.css",
      "js": "scripts/18-input-shake.js",
      "href": "application/index.html#input-shake",
      "doc": "docs/application/formularios/input-shake.md",
      "docPath": "docs/application/formularios/input-shake.md",
      "status": "ready",
      "variations": [
        "Neutro",
        "Inválido + vibração (.is-invalid/.is-shake)",
        "Válido (.is-valid)",
        "Reduced motion (sem vibração)"
      ],
      "related": [
        "checkmark-draw",
        "search-expand"
      ]
    },
    {
      "id": "dark-wipe",
      "number": "19",
      "name": "Dark mode wipe",
      "segment": "application",
      "category": "controles",
      "categoryLabel": "Controles",
      "summary": "O perfil troca a casa. O escuro nasce no centro da tela e abre até as bordas. Aqui a página inteira vira de verdade.",
      "tags": [
        "dark",
        "escuro",
        "claro",
        "light",
        "theme",
        "tema",
        "wipe",
        "view transition",
        "toggle",
        "modo escuro",
        "dark-mode",
        "view-transition",
        "clip-path",
        "circle",
        "mutation-observer"
      ],
      "css": "styles/19-dark-wipe.css",
      "js": "scripts/19-dark-wipe.js",
      "href": "application/index.html#dark-wipe",
      "doc": "docs/application/controles/dark-wipe.md",
      "docPath": "docs/application/controles/dark-wipe.md",
      "status": "ready",
      "variations": [
        "Tema claro",
        "Tema escuro (html.is-dark)",
        "Transição radial (View Transitions)",
        "Fallback instantâneo / Reduced motion"
      ],
      "related": [
        "toggle-squash"
      ]
    },
    {
      "id": "number-odometer",
      "number": "20",
      "name": "Number odometer",
      "segment": "application",
      "category": "dados",
      "categoryLabel": "Dados",
      "summary": "O número sobe até o resultado, casa por casa. Somar acrescenta e, se passar de 999, nasce outra casa.",
      "tags": [
        "odometer",
        "odometro",
        "numero",
        "number",
        "contador",
        "counter",
        "kpi",
        "metrica",
        "dados",
        "digitos",
        "tabular-nums"
      ],
      "css": "styles/20-number-odometer.css",
      "js": "scripts/20-number-odometer.js",
      "href": "application/index.html#number-odometer",
      "doc": "docs/application/dados/number-odometer.md",
      "docPath": "docs/application/dados/number-odometer.md",
      "status": "ready",
      "variations": [
        "Revelação inicial (0 → 128)",
        "Incremento (+24)",
        "Expansão de casa decimal (> 999)",
        "Reduced motion"
      ],
      "related": [
        "charts",
        "text-decode"
      ]
    },
    {
      "id": "text-decode",
      "number": "21",
      "name": "Text decode",
      "segment": "application",
      "category": "dados",
      "categoryLabel": "Dados",
      "summary": "O título chega embaralhado e as letras vão caindo no lugar. Serve para um nome de abertura.",
      "tags": [
        "text",
        "texto",
        "decode",
        "scramble",
        "embaralhar",
        "titulo",
        "tipografia",
        "abertura",
        "reveal",
        "glitch",
        "terminal",
        "interval",
        "textContent"
      ],
      "css": "styles/21-text-decode.css",
      "js": "scripts/21-text-decode.js",
      "href": "application/index.html#text-decode",
      "doc": "docs/application/dados/text-decode.md",
      "docPath": "docs/application/dados/text-decode.md",
      "status": "ready",
      "variations": [
        "Revelação progressiva (70ms/char)",
        "Replay manual",
        "Reduced motion (texto imediato)"
      ],
      "related": [
        "number-odometer",
        "hover-reveal"
      ]
    },
    {
      "id": "drag-lift",
      "number": "22",
      "name": "Drag lift",
      "segment": "application",
      "category": "interacoes",
      "categoryLabel": "Interações",
      "summary": "O card sobe na mão e a lista se reorganiza. As setas fazem a mesma troca.",
      "tags": [
        "drag",
        "drop",
        "arrastar",
        "ordenar",
        "reorder",
        "sortable",
        "lista",
        "card",
        "lift",
        "interacao",
        "reordenar",
        "flip",
        "pointer-capture",
        "kanban"
      ],
      "css": "styles/22-drag-lift.css",
      "js": "scripts/22-drag-lift.js",
      "href": "application/index.html#drag-lift",
      "doc": "docs/application/interacoes/drag-lift.md",
      "docPath": "docs/application/interacoes/drag-lift.md",
      "status": "ready",
      "variations": [
        "Arraste por ponteiro (.is-lifted)",
        "Assentamento (.is-settling)",
        "Reordenação por teclado (ArrowUp/ArrowDown)",
        "Reduced motion"
      ],
      "related": [
        "swipe-actions",
        "delete-collapse"
      ]
    },
    {
      "id": "swipe-actions",
      "number": "23",
      "name": "Swipe actions",
      "segment": "application",
      "category": "interacoes",
      "categoryLabel": "Interações",
      "summary": "A linha desliza e as ações aparecem do lado. Arquivar ofusca. Apagar implode. De novo devolve as mesas.",
      "tags": [
        "swipe",
        "deslizar",
        "gesto",
        "acoes",
        "arquivar",
        "apagar",
        "lista",
        "mobile",
        "touch",
        "arrastar",
        "pointer-capture"
      ],
      "css": "styles/23-swipe-actions.css",
      "js": "scripts/23-swipe-actions.js",
      "href": "application/index.html#swipe-actions",
      "doc": "docs/application/interacoes/swipe-actions.md",
      "docPath": "docs/application/interacoes/swipe-actions.md",
      "status": "ready",
      "variations": [
        "Swipe horizontal (.is-open)",
        "Atalho de teclado ([data-sw-key])",
        "Arquivar (.is-archived)",
        "Apagar com colapso (.is-leaving)"
      ],
      "related": [
        "delete-collapse",
        "drag-lift"
      ]
    },
    {
      "id": "checkmark-draw",
      "number": "24",
      "name": "Checkmark draw",
      "segment": "application",
      "category": "feedback",
      "categoryLabel": "Feedback",
      "summary": "A validação pede um instante. O círculo se fecha e desenha o visto, ou o xis. No fim do traço, a tinta vira verde ou vermelho.",
      "tags": [
        "checkmark",
        "visto",
        "sucesso",
        "erro",
        "confirmacao",
        "svg",
        "stroke",
        "draw",
        "feedback",
        "validacao",
        "stroke-dashoffset",
        "xis"
      ],
      "css": "styles/24-checkmark-draw.css",
      "js": "scripts/24-checkmark-draw.js",
      "href": "application/index.html#checkmark-draw",
      "doc": "docs/application/feedback/checkmark-draw.md",
      "docPath": "docs/application/feedback/checkmark-draw.md",
      "status": "ready",
      "variations": [
        "Sucesso — visto verde (.is-ok + .is-dyed)",
        "Recusa — xis vermelho (.is-bad + .is-dyed)",
        "Tema escuro (cores pastel de alto contraste)",
        "Reduced motion"
      ],
      "related": [
        "button-to-progress",
        "input-shake",
        "skeleton-handoff"
      ]
    },
    {
      "id": "carousel-depth",
      "number": "25",
      "name": "Carousel depth",
      "segment": "application",
      "category": "dados",
      "categoryLabel": "Dados",
      "summary": "Os cards vizinhos ficam menores e borrados. Só o destaque está nítido.",
      "tags": [
        "carousel",
        "carrossel",
        "slider",
        "cards",
        "profundidade",
        "depth",
        "blur",
        "galeria",
        "dados",
        "deck"
      ],
      "css": "styles/25-carousel-depth.css",
      "js": "scripts/25-carousel-depth.js",
      "href": "application/index.html#carousel-depth",
      "doc": "docs/application/dados/carousel-depth.md",
      "docPath": "docs/application/dados/carousel-depth.md",
      "status": "ready",
      "variations": [
        "Card central em foco (delta=0)",
        "Vizinhos em profundidade (|delta| 1..2)",
        "Navegação por arraste curto",
        "Reduced motion (sem deslocamento)"
      ],
      "related": [
        "velocity-tilt",
        "hover-reveal"
      ]
    },
    {
      "id": "delete-collapse",
      "number": "26",
      "name": "Delete collapse",
      "segment": "application",
      "category": "interacoes",
      "categoryLabel": "Interações",
      "summary": "Apagar recolhe a linha e a lista fecha o vão. Vazia, ela descansa. Repor devolve os itens.",
      "tags": [
        "delete",
        "apagar",
        "remover",
        "collapse",
        "recolher",
        "lista",
        "animacao",
        "empty state",
        "colapso",
        "empty-state",
        "transitionend"
      ],
      "css": "styles/26-delete-collapse.css",
      "js": "scripts/26-delete-collapse.js",
      "href": "application/index.html#delete-collapse",
      "doc": "docs/application/interacoes/delete-collapse.md",
      "docPath": "docs/application/interacoes/delete-collapse.md",
      "status": "ready",
      "variations": [
        "Remoção com colapso (.is-leaving)",
        "Estado vazio ([data-dc-empty])",
        "Repor lista ([data-dc-reset])",
        "Reduced motion (remoção seca)"
      ],
      "related": [
        "swipe-actions",
        "drag-lift",
        "hold-to-confirm"
      ]
    },
    {
      "id": "nested-accordion",
      "number": "27",
      "name": "Nested accordion",
      "segment": "application",
      "category": "navegacao",
      "categoryLabel": "Navegação",
      "summary": "O pai abre e fecha. O que estava aberto por dentro espera, e volta junto.",
      "tags": [
        "accordion",
        "acordeao",
        "sanfona",
        "aninhado",
        "nested",
        "arvore",
        "tree",
        "disclosure",
        "navegacao",
        "aria-expanded",
        "region"
      ],
      "css": "styles/27-nested-accordion.css",
      "js": "scripts/27-nested-accordion.js",
      "href": "application/index.html#nested-accordion",
      "doc": "docs/application/navegacao/nested-accordion.md",
      "docPath": "docs/application/navegacao/nested-accordion.md",
      "status": "ready",
      "variations": [
        "Modo Vários abertos",
        "Modo Um só (fecha irmãos)",
        "Ações em lote (tudo / 1º nível / fechar)",
        "Tema escuro (html.is-dark)"
      ],
      "related": [
        "sidebar-collapse",
        "scrollspy",
        "breadcrumb-morph"
      ]
    },
    {
      "id": "hover-reveal",
      "number": "28",
      "name": "Hover reveal",
      "segment": "application",
      "category": "dados",
      "categoryLabel": "Dados",
      "summary": "O detalhe entra no item. A lista em volta fica no lugar.",
      "tags": [
        "hover",
        "reveal",
        "detalhe",
        "preview",
        "lista",
        "tabela",
        "dados",
        "disclosure",
        "inert",
        "acoes-linha",
        "touch",
        "focus-within"
      ],
      "css": "styles/28-hover-reveal.css",
      "js": "scripts/28-hover-reveal.js",
      "href": "application/index.html#hover-reveal",
      "doc": "docs/application/dados/hover-reveal.md",
      "docPath": "docs/application/dados/hover-reveal.md",
      "status": "ready",
      "variations": [
        "Repouso (ações inert)",
        "Hover / focus-within (desktop)",
        "Preso por toque/Enter (.is-on)",
        "Tema escuro (html.is-dark)"
      ],
      "related": [
        "carousel-depth",
        "text-decode"
      ]
    },
    {
      "id": "breadcrumb-morph",
      "number": "29",
      "name": "Breadcrumb morph",
      "segment": "application",
      "category": "navegacao",
      "categoryLabel": "Navegação",
      "summary": "O caminho entra, sai e, quando o vão aperta, guarda o meio.",
      "tags": [
        "breadcrumb",
        "caminho",
        "trilha",
        "hierarquia",
        "responsivo",
        "collapse",
        "navegacao",
        "morph",
        "arvore",
        "resize-observer",
        "ellipsis",
        "overflow"
      ],
      "css": "styles/29-breadcrumb-morph.css",
      "js": "scripts/29-breadcrumb-morph.js",
      "href": "application/index.html#breadcrumb-morph",
      "doc": "docs/application/navegacao/breadcrumb-morph.md",
      "docPath": "docs/application/navegacao/breadcrumb-morph.md",
      "status": "ready",
      "variations": [
        "Trilha expandida",
        "Trilha compactada com … (ResizeObserver)",
        "Menu de níveis ocultos / irmãos",
        "Tema escuro (html.is-dark)"
      ],
      "related": [
        "nested-accordion",
        "scrollspy",
        "sidebar-collapse"
      ]
    },
    {
      "id": "offcanvas",
      "number": "30",
      "name": "Offcanvas drawer",
      "segment": "application",
      "category": "navegacao",
      "categoryLabel": "Navegação",
      "summary": "A gaveta entra pela borda. A página fica.",
      "tags": [
        "offcanvas",
        "drawer",
        "gaveta",
        "painel",
        "lateral",
        "overlay",
        "navegacao",
        "menu",
        "bottom-sheet",
        "dialog",
        "showModal",
        "sidebar-mobile"
      ],
      "css": "styles/30-offcanvas.css",
      "js": "scripts/30-offcanvas.js",
      "href": "application/index.html#offcanvas",
      "doc": "docs/application/navegacao/offcanvas.md",
      "docPath": "docs/application/navegacao/offcanvas.md",
      "status": "ready",
      "variations": [
        "Lado direito (oc-right)",
        "Lado esquerdo (oc-left)",
        "Gaveta inferior (oc-bottom)",
        "Larguras 280px / 360px / 520px (--oc-w)",
        "Com/sem véu (.is-bare)",
        "Clique fora opcional"
      ],
      "related": [
        "modal-open",
        "sidebar-collapse"
      ]
    },
    {
      "id": "scrollspy",
      "number": "31",
      "name": "Scrollspy navigation",
      "segment": "application",
      "category": "navegacao",
      "categoryLabel": "Navegação",
      "summary": "O menu acompanha a seção que está na vista.",
      "tags": [
        "scrollspy",
        "navegacao",
        "indice",
        "toc",
        "sumario",
        "scroll",
        "rolagem",
        "sticky",
        "secoes",
        "aria-current",
        "scrollend"
      ],
      "css": "styles/31-scrollspy.css",
      "js": "scripts/31-scrollspy.js",
      "href": "application/index.html#scrollspy",
      "doc": "docs/application/navegacao/scrollspy.md",
      "docPath": "docs/application/navegacao/scrollspy.md",
      "status": "ready",
      "variations": [
        "Nav sticky (.is-sticky)",
        "Posição da nav ([data-sy-side])",
        "Rolagem suave vs direta ([data-sy-smooth])",
        "Offset ajustável ([data-sy-offset])",
        "Árvore dobrável ([data-sy-tree])",
        "Mobile (<= 640px)"
      ],
      "related": [
        "sidebar-collapse",
        "nested-accordion",
        "breadcrumb-morph"
      ]
    }
  ]);
})();
