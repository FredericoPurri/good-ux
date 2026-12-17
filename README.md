# Atelier

Referência viva de gestos de interface. Cada gesto mora num palco, com a ficha ao lado, e num par de arquivos numerados. Abre no navegador. Não tem build e não tem número de versão.

## Abrir

Abra o `index.html` desta pasta com dois cliques, ou arraste para o navegador. `file://` basta. Os scripts são clássicos, com `defer`, sem módulo.

A página pede as fontes Fraunces e Outfit. Sem rede, cai na serif e na sans do sistema. Os gestos continuam.

## Como ler, se você vai copiar um gesto

1. O comentário no topo do `index.html` é a porta.
2. O `data-pattern` da `<section>` é a cerca. O `id` é o mesmo nome.
3. O CSS e o JS com o mesmo número não tocam o resto da página.
4. A ficha (Quando, Gesto, Contrato, Evite) é o contrato. A linha `.cue` é o que a pessoa ouve enquanto usa.
5. `styles/00-base.css` e `scripts/00-shell.js` são a capa: trilho, hero, palco, ficha, scroll. Não fazem parte do gesto.

## O que copiar

Leve três coisas:

- o miolo do `.pattern__stage` daquele gesto
- `styles/NN-nome.css`
- `scripts/NN-nome.js`

Deixe o trilho, o hero, a ficha e o colofão.

Cada script é uma função imediata. Procura um único `[data-pattern]` e para se não achar. Não há util compartilhado. As cores são variáveis locais com fallback, então o gesto sobrevive sem o `00-base.css`.

Não copie um gesto para dentro de outro. O 04 é a pílula que desliza. O 07 é o menu de verbos que nasce no clique. O 11 e o 14 parecem primos e não são.

## Mapa

| | Arquivo | O que é |
|---|---|---|
| 00 | `00-base.css`, `00-shell.js` | Capa. Não copiar com o gesto. |
| 01 | toggle squash | Interruptor que esmaga. |
| 02 | hold to confirm | Segurar até confirmar. |
| 03 | magnetic button | O botão puxa na direção do ponteiro. |
| 04 | tap pill glide | Uma pílula desliza entre opções. |
| 05 | skeleton handoff | O esqueleto entrega o conteúdo sem pular o layout. |
| 06 | button to progress | O botão vira a barra de progresso. |
| 07 | origin aware menu | Menu de ações nascido no ponto do clique. |
| 08 | search expand | A busca cresce a partir do ícone. |
| 09 | velocity tilt | O cartão inclina com a velocidade do ponteiro. |
| 10 | liquid heart | O coração enche e esvazia. |
| 11 | charts | Linha e barras, a mesma série, o mesmo eixo. |
| 12 | date range | De e Até, um calendário. |
| 13 | modal open | `<dialog>` nativo, com entrada e saída. |
| 14 | dropdown | O campo troca o substantivo. Não dispara ação. |
| 15 | loading screen | Véu com marca e uma barra. |

A árvore completa está no colofão da página.

## Por que estes cinco têm este layout

**11 Charts.** Um cartão, uma série, duas leituras. Linha para a tendência, barras para o tamanho de cada dia. Trocar o tipo não move o eixo e não pede outro gráfico. O interruptor é um fundo selecionado. A pílula que desliza já existe no gesto 04, e misturar as duas coisas prende este gesto naquele. O SVG é desenhado pelo script. Sete pontos não pedem biblioteca. A série e o teto do eixo estão no começo de `scripts/11-charts.js`.

**12 Date range.** Um controle partido, De | Até, e um mês só embaixo, da largura do campo. Dois meses lado a lado pedem uma barra larga. Numa barra larga, duplique o mês. Aqui o herói é o intervalo pintado: primeiro clique marca o início, segundo marca o fim, se o fim vier antes os dois trocam, e o ponteiro pré-visualiza enquanto o fim está vazio. Não é `input type="date"`. A semana começa no domingo. `WEEK_START` no JS (0 domingo, 1 segunda) é o lugar de virar isso. As datas são meia-noite local.

O palco deste gesto alinha o campo no topo e ganha altura, para o calendário caber sem empurrar o controle. Com o popover aberto, a section sobe no `z-index`.

**13 Modal open.** `<dialog>` com `showModal()`. O véu é o `::backdrop`. O cartão sobe um pouco e o resto da página fica de fato por baixo, não só escurecido dentro do palco. Escape e clique no véu esperam a saída antes de `close()`, senão o navegador apaga o diálogo no primeiro frame. O foco volta ao botão. Isto não substitui o gesto 07: aquele é uma lista de verbos, este é uma ficha.

**14 Dropdown.** O campo fechado já diz o valor (Lugar: Janela, Balcão, Calçada, Salão). A lista tem a mesma largura, o item atual leva um visto, e as primeiras letras pulam para a opção. Clique fora fecha sem trocar o valor. É escolha de substantivo. O gesto 07 é o menu de ação que nasce onde você clicou e executa um verbo. Os dois não se substituem.

O palco alinha o campo no topo, pelo mesmo motivo do calendário: a lista abre para baixo e não pode cobrir o gesto seguinte sem aviso. Aberta, a section sobe no `z-index`.

**15 Loading screen.** Marca em itálico, uma barra determinada, uma frase, e a tela sai. Nesta referência o véu cobre só o palco (`position: absolute` dentro dele, com `overflow: hidden` para respeitar o raio). Cobrir a página inteira esconderia o trilho e as outras fichas. No produto, o mesmo bloco cobre o viewport com `position: fixed`. A primeira corrida espera o palco entrar na tela. Ver de novo rearma. Reduced motion pula para o miolo.

## Como acrescentar um gesto

O próximo número é 16. Sem helper novo.

1. Crie `styles/16-nome.css` e `scripts/16-nome.js`.
2. O CSS só estiliza `[data-pattern="nome"]`. Cores com fallback.
3. O JS procura esse atributo, uma vez, e para se não achar.
4. No `index.html`, o `<link>` e o `<script defer>` entram no fim da lista, CSS ao lado do JS de mesmo número.
5. A `<section>` repete a anatomia dos outros: índice, título, palco com a etiqueta “Ao vivo”, uma `.cue`, e a ficha.
6. Um item no trilho, um `<li>` na busca do gesto 08 com `data-label` igual ao texto visível, e duas linhas no `<pre class="tree">`.
7. Atualize o “15” do título, da marca e do hero. A frase vazia da busca conta os `data-label` sozinha.

Se o gesto abre para baixo (calendário, lista, menu), alinhe o palco no topo e dê altura para o popover. Suba o `z-index` da section só enquanto estiver aberto. Se a lista cresce com o conteúdo, deixe-a no fluxo, como a busca faz, em vez de cobrir o próximo gesto.

`prefers-reduced-motion` mora no CSS e no JS daquele gesto. Ponteiro grosso desliga gesto que depende de hover fino. Não anime uma variável customizada dentro de `transform` sem registrar `@property`. Não meça um elemento já transformado para achar a origem.

## O que esta página não é

Não é um kit para colar inteiro. Não é um framework. Não tem versão `X.Y.Z`. O colofão e esta página dizem o que levar. O resto fica aqui.
