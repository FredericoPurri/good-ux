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
5. `styles/00-base.css` e `scripts/00-shell.js` são a capa: trilho, hero, palco, ficha, scroll. Não fazem parte do gesto. O trilho fica fora do miolo. Recolhe como o 17, a busca do topo cresce como o 08, filtra essa lista e o X limpa o texto, e o escuro no pé usa o wipe do 19. A capa lembra o tema. Um botão redondo no canto direito inferior sobe ao topo.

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
| 08 | search expand | A busca cresce a partir do ícone. O X limpa. |
| 09 | velocity tilt | O cartão inclina com a velocidade do ponteiro. |
| 10 | liquid heart | O coração enche e esvazia. |
| 11 | charts | Linha e barras desenham quando o cartão entra na tela. |
| 12 | date range | De e Até. O calendário se desdobra do campo. |
| 13 | modal open | Nasce no botão, pousa no centro, borra o fundo. X ou clique fora. |
| 14 | dropdown | A lista é uma pilha que desliza e amontoa de volta. |
| 15 | loading screen | Véu radial do centro até as bordas, e de volta. |
| 16 | select modes | O mesmo campo, um item ou vários. |
| 17 | sidebar collapse | A barra do aplicativo cede a largura. |
| 18 | input shake | O campo recusado vibra no envio. |
| 19 | dark mode wipe | O tema da página nasce no centro da tela. |
| 20 | number odometer | O número sobe até o total, casa por casa. |
| 21 | text decode | O título chega embaralhado e se resolve. |
| 22 | drag lift | O card sobe e a lista muda de ordem. |
| 23 | swipe actions | A linha desliza e as ações aparecem do lado. |
| 24 | checkmark draw | O círculo se fecha num visto ou num xis. |
| 25 | carousel depth | Só o card em destaque fica nítido. |
| 26 | delete collapse | A linha recolhe e a lista fecha o vão. |
| 27 | nested accordion | O pai abre e fecha. O de dentro fica guardado. |
| 28 | hover reveal | O detalhe entra na linha, sem mexer no resto. |
| 29 | breadcrumb morph | O caminho entra, sai e cabe quando o vão aperta. |
| 30 | offcanvas drawer | A gaveta entra pela borda. A página fica. |
| 31 | scrollspy navigation | O menu acompanha a seção que está na vista. |

A árvore completa está no colofão da página.

## Por que estes cinco têm este layout

**11 Charts.** Um cartão, uma série, duas leituras. Linha para a tendência, barras para o tamanho de cada dia. Trocar o tipo não move o eixo e não pede outro gráfico. O desenho espera o cartão entrar na tela. Trocar linha e barras, depois disso, desenha de novo. O interruptor é um fundo selecionado. A pílula que desliza já existe no gesto 04, e misturar as duas coisas prende este gesto naquele. O SVG é desenhado pelo script. Sete pontos não pedem biblioteca. A série e o teto do eixo estão no começo de `scripts/11-charts.js`.

**12 Date range.** Um controle partido, De | Até, e um mês só embaixo, da largura do campo. Dois meses lado a lado pedem uma barra larga. Numa barra larga, duplique o mês. Aqui o herói é o intervalo pintado: primeiro clique marca o início, segundo marca o fim e o calendário fecha, se o fim vier antes os dois trocam, e o ponteiro pré-visualiza enquanto o fim está vazio. Não é `input type="date"`. A semana começa no domingo. `WEEK_START` no JS (0 domingo, 1 segunda) é o lugar de virar isso. As datas são meia-noite local.

O palco deste gesto alinha o campo no topo e ganha altura, para o calendário caber sem empurrar o controle. Com o popover aberto, a section sobe no `z-index`. Abrir desdobra o mês a partir do centro do campo. Fechar dobra de volta antes de esconder.

**13 Modal open.** `<dialog>` com `showModal()`. A origem é o centro do botão. O cartão pousa no centro da tela. O véu é o `::backdrop`, e o blur acompanha a entrada e a saída. Enquanto o diálogo está aberto, a página de trás não rola. Se o cartão couber na tela, nada rola. Se passar, o scroll é o do diálogo. Ao fechar, a página está no mesmo ponto. Não há um botão escrito Fechar: o X no canto, o clique fora ou Escape. Os três esperam a saída antes de `close()`, senão o navegador apaga o diálogo no primeiro frame. O foco volta ao botão. Isto não substitui o gesto 07: aquele é uma lista de verbos, este é uma ficha.

**14 Dropdown.** O campo fechado já diz o valor (Lugar: Janela, Balcão, Calçada, Salão) e parece uma pilha. Abrir desce o box e desliza os itens para baixo. Escolher, clicar fora ou Escape sobe o box e a pilha amontoa antes de sumir. A lista tem a mesma largura, o item atual leva um visto, e as primeiras letras pulam para a opção. É escolha de substantivo. O gesto 07 é o menu de ação que nasce onde você clicou e executa um verbo. Os dois não se substituem.

O palco alinha o campo no topo, pelo mesmo motivo do calendário: a lista abre para baixo e não pode cobrir o gesto seguinte sem aviso. Aberta, a section sobe no `z-index`.

**15 Loading screen.** O véu é um gradiente radial: nasce no centro, cobre o palco, a barra corre, e o véu recolhe até o centro. Marca em itálico, uma barra determinada, uma frase. Nesta referência o véu cobre só o palco (`position: absolute` dentro dele, com `overflow: hidden` para respeitar o raio). Cobrir a página inteira esconderia o trilho e as outras fichas. No produto, o mesmo bloco cobre o viewport com `position: fixed`. A primeira corrida espera o palco entrar na tela. Ver de novo rearma. Reduced motion pula para o miolo.

## Por que estes três têm este layout

**16 Select modes.** Um campo de formulário com um interruptor Simples | Múltiplos. No simples, escolher substitui o texto e a lista fecha. O box desce e sobe como no 14. No múltiplo, a lista fica aberta, cada clique soma ou tira, e o campo mostra pastilhas. O × da pastilha fica fora do botão que abre, senão um botão mora dentro do outro. Trocar de volta para simples guarda só o primeiro. Isto não substitui o gesto 14, que é um substantivo só já escrito no campo, nem o gesto 07, que executa um verbo.

O palco alinha o campo no topo e ganha altura. Com a lista aberta, a section sobe no `z-index`.

**17 Sidebar collapse.** Uma barra de aplicativo dentro do palco, de 160px para 64px. Ícone e nome quando aberta, só o ícone quando recolhida. Os nomes saem da vista e continuam no texto do botão. `display: none` tiraria o rótulo do leitor. O miolo troca a seção sem navegar, para o catálogo não saltar. A capa usa a mesma ideia no arquivo 00, fora do miolo, sem este script. Recarregar este demo abre de novo.

**18 Input shake.** A vibração mora no envelope do input, por 420&nbsp;ms, e só no envio. A frase de erro fica quieta embaixo. O botão não vibra. A regra de exemplo é uma letra e dois números, como A12. Digitar um valor válido limpa o vermelho sem vibrar outra vez. Reduced motion deixa a cor e a frase.

## Por que estes oito têm este layout

**19 Dark mode wipe.** O controle é um perfil. O círculo não nasce nele: nasce no centro da tela, com a borda macia, e abre devagar até as bordas. Neste teste a página inteira escurece, trilho incluído. Os tokens de `html.is-dark` moram no `00-base.css` porque o livro precisa deles. O wipe e os fundos claros que os outros gestos deixaram soltos moram no 19. O botão do palco não escreve sozinho. A capa lembra a escolha, então recarregar fica como a casa estava. Sem movimento, o tema troca na hora.

**20 Number odometer.** Três casas, ou mais se o total passar de 999. Cada casa é uma tira 0–9 com `translate` em `em`. O script escreve o `translate`. Não anime uma variável dentro dele. A primeira subida espera o palco: de 0 até 128. Somar 24 acrescenta. O total falado mora na frase ao vivo, não nas tiras.

**21 Text decode.** Uma linha grande, a frase do próprio script. As letras embaralham e travam da esquerda para a direita. O espaço não mexe. Só `textContent`. De novo recomeça. Sem movimento, a frase aparece pronta.

**22 Drag lift.** Quatro cards numa coluna. O card sobe (`scale` e sombra) e a ordem muda no DOM quando o ponteiro cruza o meio do vão. O vizinho desliza até esse vão. O card na mão segue o ponteiro. A medida desconta o `translate`, porque o vizinho pode estar no meio do deslize. Setas para cima e para baixo fazem a mesma troca. `touch-action: none` fica na lista.

**23 Swipe actions.** Duas linhas. A face desliza e Arquivar e Apagar, que já estavam atrás, aparecem. O botão Ações abre pelo teclado. Arquivar ofusca a linha e fecha. Apagar implode o cartão e o vão fecha depois. De novo devolve as duas mesas. `touch-action: pan-y` para a página continuar rolando.

**24 Checkmark draw.** Um anel com `pathLength="1"`. Ele se fecha e então desenha o visto ou o xis, ainda na tinta. No fim do traço a cor chega devagar: verde no visto, vermelho no xis. Conferir e Recusar existem para os dois resultados caberem aqui. `aria-busy` enquanto corre. É loading de um item, não a tela do gesto 15.

**25 Carousel depth.** Cinco cards no mesmo palco. O destaque fica nítido. Os vizinhos encolhem, baixam e borram. Mais de dois passos some. O palco corta o que sai da borda, para o card não cobrir a ficha. Botões ou um arrasto curto andam. Sem movimento, só o destaque fica, sem viajar.

**26 Delete collapse.** Cada linha é `grid-template-rows: 1fr` com o miolo em `overflow: hidden`. Apagar vai a `0fr` e o nó só sai no fim, para a lista não pular. Vazia, a frase “A lista descansou” entra. Repor devolve o miolo guardado.

**27 Nested accordion.** Uma árvore. A altura do painel vai de `0fr` a `1fr`, sem altura marcada. O chevron gira e o miolo aparece. Fechar o pai não apaga o aberto dos filhos, e abrir o pai não abre os filhos. Um só fecha o irmão do mesmo grupo. Abrir tudo, só o primeiro nível e fechar são comandos à parte. O painel fechado fica `inert`. O número conta os de dentro. Não é o menu do 07 nem a linha que some no 26.

## Por que estes dois têm este layout

**28 Hover reveal.** Três listas no mesmo palco, para comparar o corte. Na linha, o meta já ocupa o lugar e só aparece. Embaixo, a frase vai de `0fr` a `1fr` e as outras descem só isso. Nas ações, Ver, Editar e Excluir entram pela direita com `max-width`. Hover, foco ou toque. O toque prende `.is-on`, porque ponteiro grosso não tem hover estável. Escape solta. As ações nascem `inert`. O verbo só fala: a linha continua. Não é o deslize do 23, nem o menu do 07, nem a linha que some no 26.

**29 Breadcrumb morph.** A mesma árvore em três cortes, cinco níveis até Fumê A12. Transforma mostra o caminho inteiro: o nível novo entra e o que saiu deixa o fluxo na hora. Compacto mede um rastro fantasma num vão de 300px e, se não cabe, guarda o meio nas reticências. Interativo, no hover ou no foco de um nível anterior, abre os outros filhos. O atual é o nome em serifa e não navega. O filho mora na fileira de baixo, então o toque não depende do hover. Não é o trilho.

## Por que estes dois têm este layout

**30 Offcanvas drawer.** Quatro entradas, uma gaveta. Direita, esquerda, a folha de baixo e a ficha do pedido 1842. O painel entra da borda, o véu aparece, e a saída termina antes do `close()`. X, Escape ou o clique fora, se o controle deixar. Arrastar de dentro para o véu não fecha. A largura troca com a gaveta aberta. O miolo rola sozinho. A página trava e volta ao mesmo ponto. O foco volta ao botão. Não é o cartão do 13.

**31 Scrollspy navigation.** Três cortes no mesmo palco. O espião olha o miolo, não a página do livro. A conta é a última seção cuja origem já passou da faixa. Lateral, horizontal e aninhado. O traço acompanha. No horizontal, o item ativo entra na vista do menu. No aninhado, o grupo e a subseção acendem, e o grupo da seção visível abre. O clique rola o miolo. Sem movimento, a rolagem é direta.

## Como acrescentar um gesto

O próximo número é 32. Sem helper novo.

1. Crie `styles/NN-nome.css` e `scripts/NN-nome.js`, com o próximo número.
2. O CSS só estiliza `[data-pattern="nome"]`. Cores com fallback.
3. O JS procura esse atributo, uma vez, e para se não achar.
4. No `index.html`, o `<link>` e o `<script defer>` entram no fim da lista, CSS ao lado do JS de mesmo número.
5. A `<section>` repete a anatomia dos outros: índice, título, palco com a etiqueta “Ao vivo”, uma `.cue`, e a ficha.
6. Um item no trilho, um `<li>` na busca do gesto 08 com `data-label` igual ao texto visível, e duas linhas no `<pre class="tree">`.
7. Atualize o número do título, da marca e do hero. A frase vazia da busca conta os `data-label` sozinha.

Se o gesto abre para baixo (calendário, lista, menu), alinhe o palco no topo e dê altura para o popover. Suba o `z-index` da section só enquanto estiver aberto. Se a lista cresce com o conteúdo, deixe-a no fluxo, como a busca faz, em vez de cobrir o próximo gesto.

`prefers-reduced-motion` mora no CSS e no JS daquele gesto. Ponteiro grosso desliga gesto que depende de hover fino. Não anime uma variável customizada dentro de `transform` sem registrar `@property`. Não meça um elemento já transformado para achar a origem.

## Para colaborar

Um gesto novo é o próximo número: CSS, JS, a section e a ficha. A lista acima é o contrato. Sem util compartilhado e sem número de versão neste README.

## O que esta página não é

Não é um kit para colar inteiro. Não é um framework. Não tem versão `X.Y.Z`. O colofão e esta página dizem o que levar. O resto fica aqui.
