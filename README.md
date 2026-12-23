<div align="center">

# Atelier

**Biblioteca viva de referências de frontend para humanos e agentes de desenvolvimento.**

81 referências em 3 segmentos — **Website**, **Application** e **Foundation** — abertas ao vivo no navegador por `file://`, sem build e sem bundler, cada uma com um ID próprio e a documentação nos comentários do seu CSS e do seu JS.

[Começar](#como-abrir-localmente) · [Os 3 segmentos](#os-3-segmentos) · [Para agentes](#para-agentes-de-desenvolvimento) · [Índice mestre](docs/INDEX.md)

</div>

[![Capa do Atelier: título «Referências prontas para estudar e copiar», busca global pelas 81 referências e os cartões dos segmentos Website, Application e Foundation](docs/assets/hub.webp)](index.html)

<div align="center"><sub>A capa (<code>index.html</code>) aberta direto no navegador: busca global pelas 81 referências e entrada para os 3 segmentos.</sub></div>

## O que é

Cada referência é uma peça de interface funcionando ao vivo, cercada no próprio container `[data-pattern="<id>"]`, com modo claro e escuro, suporte a `prefers-reduced-motion` e a documentação para replicá-la nos comentários do próprio CSS e do próprio JS. Serve para estudar um padrão, comparar variações e levar para outro projeto só o que resolve o problema.

| | |
|---|---|
| **81 referências** | 29 de Website · 45 de Application · 7 de Foundation, em 11 páginas HTML |
| **Um ID por referência** | no título e no nome dos arquivos CSS e JS (ex.: `W2-06`, `website/styles/W2-06-editorial-showcases.css`) |
| **Abre por `file://`** | duplo clique no arquivo, sem servidor local, sem build e sem bundler |
| **Documentação nos comentários** | o CSS e o JS de cada item explicam em comentários como replicá-lo |

## Os 3 segmentos

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="website/index.html"><img src="docs/assets/website.webp" alt="Hub do segmento Website com as sete categorias: navegação, hero, banners, galerias, conteúdo, conversão e visuais"></a>
      <p><strong>Website · 29 referências</strong><br>
      Páginas públicas: cabeçalhos e rodapés, hero, banners, carrosséis e galerias, conteúdo editorial, conversão e visuais.<br>
      <a href="website/index.html"><code>website/index.html</code></a> + 7 páginas de categoria</p>
    </td>
    <td width="33%" valign="top">
      <a href="application/index.html"><img src="docs/assets/application.webp" alt="Página do segmento Application com os 31 gestos originais e os filtros por categoria"></a>
      <p><strong>Application · 45 referências</strong><br>
      Os 31 gestos originais preservados e mais 14 componentes funcionais: botões, formulários, navegação, sobreposições, dados, feedback e interações.<br>
      <a href="application/index.html"><code>application/index.html</code></a></p>
    </td>
    <td width="33%" valign="top">
      <a href="foundation/index.html"><img src="docs/assets/foundation.webp" alt="Configurador Foundation: formulário em sete etapas e prévia ao vivo"></a>
      <p><strong>Foundation · 7 referências</strong><br>
      Configurador: formulário em sete etapas (cores, tipografia, espaçamento, layouts, superfícies, técnico e identidade), prévia ao vivo e um botão flutuante que copia a foundation em <code>.md</code>, pronta para colar no prompt do agente.<br>
      <a href="foundation/index.html"><code>foundation/index.html</code></a></p>
    </td>
  </tr>
</table>

### Por dentro das páginas

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="website/hero.html"><img src="docs/assets/website-hero.webp" alt="Página Hero do segmento Website com a referência Hero editorial ao vivo e suas variações"></a>
      <p><sub>Website · <a href="website/hero.html"><code>website/hero.html</code></a>: cada referência traz o palco ao vivo, os arquivos CSS e JS e as variações.</sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="application/index.html#buttons-groups"><img src="docs/assets/application-componentes.webp" alt="Componentes de Application, começando por Buttons e Button Groups, na mesma página dos 31 gestos"></a>
      <p><sub>Application · <a href="application/index.html#buttons-groups"><code>application/index.html#buttons-groups</code></a>: os 14 componentes funcionais (A2-01 a A2-14), na mesma página e na mesma lista dos 31 gestos.</sub></p>
    </td>
  </tr>
</table>

## Como abrir localmente

1. Baixe o repositório (botão **Code → Download ZIP** no GitHub) ou clone:

   ```bash
   git clone https://github.com/FredericoPurri/good-ux.git
   ```

2. Abra `index.html` direto no navegador, com duplo clique ou pelo endereço `file://`. Não há servidor local nem passo de compilação.
3. Use a busca global da capa ou os cartões dos segmentos para chegar a qualquer referência.

> No GitHub, os arquivos `.html` aparecem como código. Para ver as referências funcionando, abra os arquivos no seu navegador.

## Estrutura

| Segmento | Páginas HTML | Conteúdo | Referências |
|---|---|---|---|
| **Hub geral** | [`index.html`](index.html) | Entrada principal, busca global e mapa dos 3 segmentos | 81 (índice) |
| **Website** | [`website/index.html`](website/index.html) + 7 páginas (`navegacao`, `hero`, `banners`, `galerias`, `conteudo`, `conversao`, `visuais`) | Cabeçalhos, hero, banners, carrosséis, galerias, conteúdo editorial, conversão e visuais complementares | **29** |
| **Application** | [`application/index.html`](application/index.html) | **31 gestos originais preservados** + **14 componentes funcionais** | **45** |
| **Foundation** | [`foundation/index.html`](foundation/index.html) | Configurador em 7 etapas que gera a foundation de um projeto | **7** |

```text
good-ux/
|-- index.html            capa e busca global
|-- website/              29 referências em 7 categorias
|-- application/          31 gestos originais + 14 componentes
|-- foundation/           configurador em 7 etapas (+ styles/scripts 00-*, comuns)
|-- styles/  scripts/     casca (00) e os 45 itens de Application (A1-01..A1-31 e A2-01..A2-14)
|-- data/                 catálogo usado pela busca
`-- docs/
    `-- INDEX.md          índice mestre das 81 referências (ID, página, CSS e JS)
```

## Para agentes de desenvolvimento

1. **Comece pelo índice mestre:** [`docs/INDEX.md`](docs/INDEX.md) mapeia as **81 referências** com o **ID**, a página HTML ao vivo e os arquivos CSS/JS exatos de cada uma.
2. **Busque pelo ID:** cada referência tem um ID (`W1-01` a `W1-10`, `W2-01` a `W2-11`, `W3-01` a `W3-08`, `A1-01` a `A1-31`, `A2-01` a `A2-14`, `F01` a `F07`). O ID está no título da referência e no nome dos arquivos CSS e JS dela, então buscar o ID no diretório (por exemplo `rg -il "w2-06" .`) encontra exatamente os arquivos desse item, sem ler os outros.
3. **Leia os comentários do CSS e do JS:** não há ficha separada. Os arquivos CSS e JS de cada item têm comentários bem explicados com o que o item faz, a estrutura HTML necessária, o comportamento, os estados, a acessibilidade e os cuidados para replicar. Eles também dizem em qual página e âncora está o HTML do item.
4. **Botão Copiar ID:** ao lado do título de cada referência há um botão que copia o ID e o título juntos (por exemplo `W2-06 Editorial, Product & Service Showcases`), pronto para colar no pedido ao agente. Esse botão é o item **A2-14 · Copiar ID** do Application (`styles/A2-14-copy-id.css` + `scripts/A2-14-copy-id.js`), usado pelo próprio Ateliê nos três segmentos: tem ícone de caderno e, ao copiar, mostra um visto, fica verde, faz um squash curto e troca o texto para «Copiado».
5. **Copie só a referência:** cada componente vive isolado em `[data-pattern="<id>"]`, declara suas custom properties com fallback local e não depende de utilitários compartilhados nem da casca (`styles/00-base.css` e `scripts/00-shell.js`). Copie o palco, o CSS e o JS da referência e adapte ao seu projeto.
6. **Consulte o catálogo em runtime:** os scripts clássicos (`<script defer>`) em `data/` expõem `window.ATELIER_CATALOG`, `window.searchAtelierCatalog(query, segment)` e `window.getSegmentCounts()`, sem `fetch()`, sem `XMLHttpRequest` e sem `type="module"`.
7. **Não copie a pele do Ateliê:** paleta terracota, serifa, caixa alta de kicker e cores do demo ficam aqui; leve só a estrutura e a mecânica e ligue nos tokens do projeto destino.
8. **Zere estilos globais na raiz:** muitos projetos aplicam caixa alta ou cor primária global em `<button>`; zere ou isole esses estilos dentro da raiz do padrão para que botões e crachás não herdem o visual global.
9. **Um componente por vez (escopo da casca):** aplique a referência apenas à casca/componente pedido (ex.: `<dialog>` nativo); janelas ou controles parecidos com outra casca (ex.: `<div>` de véu) ficam para outra passagem.

## Princípios de implementação

- **Arquivos separados por item:** cada uma das 81 referências tem o próprio CSS e o próprio JS, nomeados com o ID, para um agente ler só o que pertence ao item pedido.
- **Acessibilidade e movimento:** `prefers-reduced-motion` é tratado no CSS e no JS de cada padrão; ponteiro grosso (`hover: none`) desliga gestos que dependem de hover fino; controles interativos respeitam navegação por teclado e atributos ARIA.
- **Mídia local:** ilustrações, ícones, mapas, gráficos e efeitos usam SVG inline ou data-URI, gradientes CSS ou `<canvas>`.

## O que este repositório não é

Não é um kit para colar inteiro. Não é um framework. Não tem número de versão. Leve o padrão que resolve o seu problema e deixe a casca aqui.
