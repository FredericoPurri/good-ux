# <Nome do Componente / Gesto>

> Template canônico obrigatório do Ateliê (`docs/_MODELO-COMPONENTE.md`).
> Todo componente ou gesto documentado em `docs/<segmento>/<categoria>/<id>.md` deve preencher todas as seções abaixo de forma objetiva, verificável no código e sem ambiguidade.

---

## 1. Identificação

- **Nome:** `<Nome legível do componente>`
- **ID / Escopo:** `<id>` (`[data-pattern="<id>"]`)
- **Categoria:** `<categoria>`
- **Segmento:** `website | application | foundation`
- **Descrição:** Resumo direto do que o componente é e do gesto ou papel que executa.
- **Objetivo:** Qual problema de interface ou experiência ele resolve para a pessoa usuária.
- **Casos de utilização:**
  - Cenário 1 em que o componente é a escolha certa.
  - Cenário 2 em que o componente é a escolha certa.
  - Quando **não** usar (alternativa recomendada no Ateliê).

---

## 2. Estrutura

- **Anatomia:** Lista nomeada das partes visuais e funcionais (ex.: gatilho, superfície, indicador, mensagem de status `.cue`).
- **Hierarquia:** Relação pai → filho entre os elementos do DOM dentro de `[data-pattern="<id>"]`.
- **Relação:** Como os atributos `data-*`, `aria-*` e `id`/`aria-controls` conectam as partes entre si.
- **HTML:** Trecho mínimo, limpo e semântico do miolo de `.pattern__stage` pronto para cópia.
- **Obrigatórios:** Elementos e atributos sem os quais o comportamento quebra ou perde acessibilidade.
- **Opcionais:** Elementos decorativos, textos auxiliares ou variações que podem ser omitidos sem quebrar o contrato.

```html
<!-- Exemplo mínimo de estrutura dentro de [data-pattern="<id>"] -->
```

---

## 3. Comportamento

- **Funcionamento:** Descrição passo a passo do ciclo de vida (inicialização, ativação, atualização, encerramento).
- **Estados:** Todos os estados possíveis (repouso, foco, hover, ativo, aberto, carregando, sucesso, erro, desabilitado) e como cada um é marcado no DOM (classes `.is-*`, `aria-*`, `data-*`, `hidden`).
- **Eventos:** Eventos escutados (pointer, mouse, keyboard, focus, scroll, MutationObserver, ResizeObserver) e onde são registrados.
- **Interações:** O que acontece em cada ação do usuário (clique, segurar, arrastar, teclas, clique fora).
- **Transições:** Sequência temporal entre estados (o que muda primeiro, o que espera `transitionend` / `requestAnimationFrame` / View Transition).
- **Regras:** Invariantes que o script garante sempre (ex.: foco devolvido ao gatilho, nunca escapar da cerca `[data-pattern]`, nunca usar `innerHTML` em texto do usuário).
- **Exceções:** Como o componente reage a cliques repetidos durante animação, janela redimensionada, lista vazia, ausência de API moderna ou `prefers-reduced-motion`.

---

## 4. Contrato Visual

- **Dimensões:** Larguras, alturas mínimas/máximas e áreas clicáveis mínimas (ex.: `>= 40px` / `44px`).
- **Proporções:** Razões de aspecto, relação entre gatilho e superfície (ex.: lista com a mesma largura do campo).
- **Espaçamentos:** Padding interno, gaps e margens que sustentam o respiro visual.
- **Posicionamento:** Fluxo normal, `relative`/`absolute`, `sticky`, `transform-origin` ou centralização.
- **Tipografia:** Família (variáveis locais com fallback), pesos, tamanhos, `line-height` e `font-variant-numeric`.
- **Cores:** Tokens locais (`--...`) com fallback para tema claro e adaptação explícita em `html.is-dark`.
- **Bordas:** Largura, estilo, cor e `border-radius`.
- **Sombras:** Elevações usadas em cada estado (repouso, flutuante, focado) no claro e no escuro.
- **Animações:** Propriedades animadas (preferindo `transform` e `opacity`), durações em `ms`, curvas `cubic-bezier` e keyframes.

---

## 5. Responsividade

- **Desktop:** Comportamento e layout padrão em viewports amplos (`> 980px`).
- **Tablet:** Ajustes em larguras intermediárias (`721px–980px`).
- **Mobile:** Comportamento em telas estreitas (`<= 720px`) e dispositivos touch (`pointer: coarse`).
- **Alterações de estrutura:** Mudanças de grid, empilhamento, largura total ou ocultação progressiva.
- **Comportamentos em telas menores:** Como hover, arraste, menus ou áreas de rolagem se adaptam sem corte horizontal (`overflow-x`).

---

## 6. Acessibilidade

- **Semântica:** Tags nativas utilizadas (`<button>`, `<nav>`, `<dialog>`, `<form>`, `<details>`, etc.) e por quê.
- **ARIA:** Atributos obrigatórios (`role`, `aria-expanded`, `aria-pressed`, `aria-selected`, `aria-current`, `aria-controls`, `aria-live`, `aria-modal`).
- **Teclado:** Mapa completo de teclas suportadas (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, `Arrow*`, `Home`, `End`).
- **Foco:** Visibilidade de `:focus-visible`, ordem lógica de tabulação, armadilha de foco (quando aplicável) e devolução de foco ao fechar.
- **Leitores de tela:** O que é anunciado em cada mudança de estado e qual elemento atua como região viva (`role="status"` / `aria-live="polite"`).
- **Reduced motion:** O que CSS (`@media (prefers-reduced-motion: reduce)`) e JS (`window.matchMedia`) fazem quando a preferência está ativa.

---

## 7. Extração

- **Arquivos:** Lista exata de arquivos a copiar (CSS e JS do componente; nunca incluir `00-base.css` nem `00-shell.js`).
- **Dependências:** Confirmar zero dependência externa, zero bundler, zero `fetch()` e compatibilidade 100% `file://`.
- **Variáveis personalizáveis:** Tabela de CSS custom properties expostas no escopo `[data-pattern="<id>"]` com valor padrão e efeito.
- **Instalação:** Passos mínimos para colar o HTML, incluir o `<link rel="stylesheet">` e o `<script defer>` em outra página.
- **Adaptação visual:** Como ajustar paleta, raio e tipografia apenas sobrescrevendo variáveis locais sem editar a lógica.
- **O que não remover:** Atributos `data-*`, `aria-*`, wrappers de medição ou elementos estruturais indispensáveis ao script.
- **O que substituir:** Textos de exemplo, rótulos, dados fictícios ou ícones de demonstração que o produto destino deve trocar.

---

## 8. Cuidados

- **Erros comuns:** Armadilhas frequentes ao reimplementar ou adaptar o componente.
- **Implementações incorretas:** Antipadrões que quebram o gesto, o layout ou a acessibilidade.
- **Comportamentos a preservar:** Detalhes sutis de física, tempo, foco ou feedback que definem a qualidade da referência.
- **Limitações:** Restrições conhecidas (ex.: requer suporte a `startViewTransition` para o efeito completo com fallback instantâneo, ou escopo limitado a um único `[data-pattern]` por página).

---

## 9. REPRODUCTION CONTRACT

Um agente que implementar este componente a partir deste documento deve ser capaz de responder objetivamente às 10 perguntas abaixo antes de considerar a entrega pronta:

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
