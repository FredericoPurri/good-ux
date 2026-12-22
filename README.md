<div align="center">

# Atelier

**Biblioteca viva de referências de frontend para humanos e agentes de desenvolvimento.**

80 referências em 3 segmentos — **Website**, **Application** e **Foundation** — abertas ao vivo no navegador por `file://`, sem build e sem bundler, cada uma com um contrato de reprodução para agentes.

[Começar](#como-abrir-localmente) · [Os 3 segmentos](#os-3-segmentos) · [Para agentes](#para-agentes-de-desenvolvimento) · [Índice mestre](docs/INDEX.md)

</div>

[![Capa do Atelier: título «Referências prontas para estudar e copiar», busca global pelas 80 referências e os cartões dos segmentos Website, Application e Foundation](docs/assets/hub.webp)](index.html)

<div align="center"><sub>A capa (<code>index.html</code>) aberta direto no navegador: busca global pelas 80 referências e entrada para os 3 segmentos.</sub></div>

## O que é

Cada referência é uma peça de interface funcionando ao vivo, cercada no próprio container `[data-pattern="<id>"]`, com modo claro e escuro, suporte a `prefers-reduced-motion` e uma ficha técnica com contrato de reprodução. Serve para estudar um padrão, comparar variações e levar para outro projeto só o que resolve o problema.

| | |
|---|---|
| **80 referências** | 29 de Website · 44 de Application · 7 de Foundation, em 12 páginas HTML |
| **31 gestos originais** | preservados em `application/index.html` (`styles/01..31-*.css` e `scripts/01..31-*.js`) |
| **Abre por `file://`** | duplo clique no arquivo, sem servidor local, sem build e sem bundler |
| **Contrato por referência** | cada ficha em `docs/` responde às 10 perguntas do `REPRODUCTION CONTRACT` |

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
      <p><strong>Application · 44 referências</strong><br>
      Os 31 gestos originais preservados e mais 13 componentes funcionais: botões, formulários, navegação, sobreposições, dados, feedback e interações.<br>
      <a href="application/index.html"><code>application/index.html</code></a> + <a href="application/componentes.html"><code>application/componentes.html</code></a></p>
    </td>
    <td width="33%" valign="top">
      <a href="foundation/index.html"><img src="docs/assets/foundation.webp" alt="Página do segmento Foundation com os sete sistemas de design, começando por Paletas e Escalas"></a>
      <p><strong>Foundation · 7 referências</strong><br>
      Sistemas de design vivos: cores, tipografia, espaçamento, layouts, superfícies, tokens técnicos e identidade visual.<br>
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
      <a href="application/componentes.html"><img src="docs/assets/application-componentes.webp" alt="Página dos 13 componentes funcionais de Application, começando por Buttons e Button Groups"></a>
      <p><sub>Application · <a href="application/componentes.html"><code>application/componentes.html</code></a>: os 13 componentes funcionais, sem duplicar os 31 gestos originais.</sub></p>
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
| **Hub geral** | [`index.html`](index.html) | Entrada principal, busca global e mapa dos 3 segmentos | 80 (índice) |
| **Website** | [`website/index.html`](website/index.html) + 7 páginas (`navegacao`, `hero`, `banners`, `galerias`, `conteudo`, `conversao`, `visuais`) | Cabeçalhos, hero, banners, carrosséis, galerias, conteúdo editorial, conversão e visuais complementares | **29** |
| **Application** | [`application/index.html`](application/index.html) + [`application/componentes.html`](application/componentes.html) | **31 gestos originais preservados** + **13 componentes funcionais** | **44** |
| **Foundation** | [`foundation/index.html`](foundation/index.html) | 7 sistemas de design vivos | **7** |

```text
good-ux/
|-- index.html            capa e busca global
|-- website/              29 referências em 7 categorias
|-- application/          31 gestos originais + 13 componentes
|-- foundation/           7 sistemas de design
|-- styles/  scripts/     casca (00) e os 31 gestos originais (01..31)
|-- data/                 catálogo usado pela busca
`-- docs/
    |-- INDEX.md          índice mestre das 80 referências
    |-- _MODELO-COMPONENTE.md
    `-- website/  application/  foundation/   uma ficha por referência
```

## Para agentes de desenvolvimento

1. **Comece pelo índice mestre:** [`docs/INDEX.md`](docs/INDEX.md) mapeia as **80 referências** com `id`, página HTML ao vivo, arquivos CSS/JS exatos e o caminho da ficha `.md`.
2. **Leia a ficha da referência:** toda ficha em `docs/<segmento>/<categoria>/<id>.md` segue [`docs/_MODELO-COMPONENTE.md`](docs/_MODELO-COMPONENTE.md) e traz a seção **`REPRODUCTION CONTRACT`**, com as perguntas numeradas de `1.` a `10.` (anatomia DOM, estados, física e curvas, tokens, acessibilidade, reduced motion e limites).
3. **Copie só a referência:** cada componente vive isolado em `[data-pattern="<id>"]`, declara suas custom properties com fallback local e não depende de utilitários compartilhados nem da casca (`styles/00-base.css` e `scripts/00-shell.js`). Copie o palco, o CSS e o JS da referência e adapte ao seu projeto.
4. **Consulte o catálogo em runtime:** os scripts clássicos (`<script defer>`) em `data/` expõem `window.ATELIER_CATALOG`, `window.searchAtelierCatalog(query, segment)` e `window.getSegmentCounts()`, sem `fetch()`, sem `XMLHttpRequest` e sem `type="module"`.

## Princípios de implementação

- **31 gestos originais intactos:** os 62 arquivos `styles/01..31-*.css` e `scripts/01..31-*.js` permanecem preservados, sem alterações, em `application/index.html`.
- **Acessibilidade e movimento:** `prefers-reduced-motion` é tratado no CSS e no JS de cada padrão; ponteiro grosso (`hover: none`) desliga gestos que dependem de hover fino; controles interativos respeitam navegação por teclado e atributos ARIA.
- **Mídia local:** ilustrações, ícones, mapas, gráficos e efeitos usam SVG inline ou data-URI, gradientes CSS ou `<canvas>`.

## O que este repositório não é

Não é um kit para colar inteiro. Não é um framework. Não tem número de versão. Leve o padrão que resolve o seu problema e deixe a casca aqui.
