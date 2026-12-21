# Hierarquia, Ritmo & Troca de Marca

## 1. Identificação

- **Nome:** Hierarquia, Ritmo & Troca de Marca
- **ID / Escopo:** `visual-identity` (`[data-pattern="visual-identity"]`)
- **Categoria:** identidade
- **Segmento:** `foundation`
- **Descrição:** Playground de identidade com três marcas (Editorial, SaaS Frio, Marca Quente) que trocam só por tokens, mantendo a mesma estrutura, e mostra hierarquia, ritmo, consistência, densidade e raio da marca ativa.
- **Objetivo:** Provar que um conjunto de componentes serve a marcas diferentes, ou revisar hierarquia, densidade e ritmo antes de fechar uma identidade.
- **Casos de utilização:**
  - Validar um design system multi-marca.
  - Comparar densidade e raio entre marcas.
  - Mostrar que comportamento não depende da marca.
  - Quando **não** usar: para mudar HTML, classes ou ordem por marca.

---

## 2. Estrutura

- **Anatomia:** grupo de marcas `[data-vi-brand]`; palco `[data-vi-stage]` com cabeçalho (logotipo `[data-vi-logo]`, nome `[data-vi-name]`, navegação), hero (kicker `[data-vi-kicker]`, título, texto, botões `[data-vi-action]`), três cartões, rodapé com selo e campo de e-mail; lista de tokens `[data-vi-tokens]`; status `[data-vi-status]`.
- **Hierarquia:** `.f1` → barra de marcas + `[data-vi-stage]` (header, hero, cards, footer) + `[data-vi-tokens]` + status.
- **Relação:** `data-brand="editorial|saas|quente"` no palco escolhe o bloco de tokens `--vi-*`; `data-structure="intact|changed"` registra se a assinatura da árvore mudou; `aria-pressed` no botão da marca.
- **HTML:** trecho mínimo do miolo de `.pattern__stage`:

```html
<div class="f1">
  <div class="f1-seg" role="group" aria-label="Marca">
    <button type="button" class="f1-seg__btn" data-vi-brand="editorial" aria-pressed="true">Editorial</button>
    <button type="button" class="f1-seg__btn" data-vi-brand="saas" aria-pressed="false">SaaS Frio</button>
    <button type="button" class="f1-seg__btn" data-vi-brand="quente" aria-pressed="false">Marca Quente</button>
  </div>
  <div class="f1-brand__stage" data-vi-stage data-brand="editorial">
    <header>…<span data-vi-logo>E</span> <span data-vi-name>Ateliê Editorial</span> <nav>…</nav></header>
    <div class="f1-brand__hero"><p data-vi-kicker>Edição 07 · Identidade</p><h3>A forma segue o token</h3>…<button data-vi-action>Assinar</button>…</div>
    <div class="f1-brand__cards">…01 Hierarquia · 02 Ritmo · 03 Consistência…</div>
    <footer>…selo · campo de e-mail…</footer>
  </div>
  <dl class="f1-brand__tokens" data-vi-tokens aria-label="Tokens da marca ativa"></dl>
  <p class="f1-status" role="status" aria-live="polite" data-vi-status>Cliques nos botões da marca: 0</p>
</div>
```

- **Obrigatórios:** `[data-pattern="visual-identity"]`, `[data-vi-stage]`, `[data-vi-brand]`, `[data-vi-logo]`, `[data-vi-name]`, `[data-vi-kicker]`, `[data-vi-tokens]`, `[data-vi-action]`.
- **Opcionais:** navegação da marca, selo, campo de e-mail, cartões.

---

## 3. Comportamento

- **Funcionamento:** o script guarda a assinatura inicial (lista de tags dentro do palco). Ao trocar a marca, grava `data-brand`, troca os textos de logotipo, nome e kicker, e em `requestAnimationFrame` lê os tokens calculados (`--vi-bg`, `--vi-surface`, `--vi-ink`, `--vi-accent`, `--vi-radius`, `--vi-radius-btn`, `--vi-pad`, `--vi-gap`) para a lista, compara a assinatura e anuncia.
- **Estados:** `data-brand` no palco; `data-structure="intact"` quando a estrutura continua igual; `aria-pressed` na marca ativa; contador de cliques nos botões da marca.
- **Eventos:** `click` nos botões de marca e nos botões `[data-vi-action]`.
- **Interações:** trocar marca muda só tokens e textos; clicar em «Assinar» ou «Ver índice» soma o contador, que é mantido após trocar de marca.
- **Transições:** cores e raio transitam em 260 ms.
- **Regras:** a estrutura do palco não muda; o texto do logotipo, nome e kicker é atualizado sem trocar elementos.
- **Exceções:** marca desconhecida é ignorada.

---

## 4. Contrato Visual

- **Dimensões:** tokens de raio, padding e gap variam por marca (ex.: `--vi-radius` 4px na Editorial).
- **Proporções:** três cartões lado a lado no desktop.
- **Espaçamentos:** `--vi-pad` e `--vi-gap` da marca.
- **Posicionamento:** fluxo normal; grade interna limitada ao palco (`minmax(0,1fr)`, filhos com `min-width: 0`).
- **Tipografia:** `--vi-display` e `--vi-body` por marca; caixa alta na Marca Quente (`--vi-case`).
- **Cores:** `--vi-bg`, `--vi-surface`, `--vi-ink`, `--vi-ink-soft`, `--vi-accent`, `--vi-accent-ink`, `--vi-line`; cada marca tem versão em `html.is-dark`.
- **Bordas:** `--vi-radius` e `--vi-radius-btn` por marca.
- **Sombras:** `--vi-shadow` por marca.
- **Animações:** cores e raio em 260 ms.
- **Foco:** `.f1 :focus-visible` com `outline: 2px solid var(--f1-accent)` e `outline-offset: 3px`.
- **Tokens locais comuns:** `--f1-ink`, `--f1-ink-soft`, `--f1-muted`, `--f1-surface`, `--f1-line`, `--f1-line-strong`, `--f1-accent`, `--f1-accent-ink`, `--f1-accent-soft`, `--f1-second`, `--f1-ok`, `--f1-bad`, `--f1-serif`, `--f1-sans`, `--f1-mono`, `--f1-r` (14px) e `--f1-ease` (`cubic-bezier(0.2, 0.7, 0.2, 1)`), todos com fallback literal; `html.is-dark` redefine os de cor.

---

## 5. Responsividade

- **Desktop:** cartões em 3 colunas; navegação visível.
- **Tablet:** mantém a estrutura.
- **Mobile:** até 720 px cartões em uma coluna, navegação da marca oculta e campo de e-mail em largura total.
- **Alterações de estrutura:** cartões de 3 para 1 coluna; navegação oculta.
- **Comportamentos em telas menores:** grupos segmentados quebram linha; em `pointer: coarse`, `.f1-seg__btn`, `.f1-btn` e `.f1-preset` recebem `min-height: 44px`. Nenhum palco gera rolagem horizontal da página (QA mobile 390 px: `scrollWidth` = 390).

---

## 6. Acessibilidade

- **Semântica:** `button`, `header`, `nav`, `footer`, `article`, `label` + `input type="email"`, `dl`.
- **ARIA:** `role="group"`; `aria-pressed`; lista de tokens com `aria-label`; `aria-current="page"` no link ativo da navegação da marca.
- **Teclado:** `Tab` percorre marcas, links, botões e campo; `Enter`/`Space` acionam.
- **Foco:** `.f1 :focus-visible` mostra contorno de 2 px com afastamento de 3 px; a ordem de tabulação segue o DOM. Não há armadilha de foco (nenhum diálogo).
- **Leitores de tela:** status anuncia «Marca X aplicada só por tokens. Estrutura intacta · cliques nos botões da marca: N.» e cada clique.
- **Reduced motion:** o CSS (`@media (prefers-reduced-motion: reduce)`) reduz transições e animações de `.f1 *` para 0.01ms e remove o deslocamento de hover; o JS lê `matchMedia("(prefers-reduced-motion: reduce)")`. CSS zera as transições.

---

## 7. Extração

- **Arquivos:** `foundation/styles/f1-foundation.css` e `foundation/scripts/f1-foundation.js` (o CSS é escopado por `[data-pattern]`, então pode ir inteiro) e o miolo `.f1` de `.pattern__stage` desta ficha.
- **Dependências:** zero dependência externa, zero bundler, zero `fetch()`, JS clássico sem módulos; funciona 100% em `file://`. As fontes são pilhas do sistema com fallback (Georgia, Segoe UI, Consolas).
- **Instalação:** colar o `<div class="f1 ...">` dentro de um elemento com `data-pattern="visual-identity"`; incluir `<link rel="stylesheet" href=".../f1-foundation.css">` e `<script defer src=".../f1-foundation.js">`. O script inicializa sozinho ao carregar.
- **Adaptação visual:** sobrescrever os tokens `--f1-*` (e os tokens próprios da ficha) em `[data-pattern="visual-identity"]`, sem editar a lógica.
- **O que não remover:** a cerca `data-pattern="visual-identity"`, os atributos `data-*` citados na seção 2, `aria-pressed` nos grupos segmentados e o `<p class="f1-status" role="status" aria-live="polite">`.
- **Variáveis personalizáveis:** `--vi-*` listadas acima, `--f1-*`.
- **O que substituir:** nomes, logotipos, textos e valores de tokens das marcas.

---

## 8. Cuidados

- **Erros comuns:** trocar classes por marca; deixar a grade interna crescer além do palco.
- **Implementações incorretas:** recriar o HTML ao trocar a marca, perdendo estado (contador, foco).
- **Comportamentos a preservar:** contador mantido entre marcas; verificação de estrutura intacta.
- **Limitações:** os links da navegação da marca são âncoras de demonstração para a própria ficha.

---

## 9. REPRODUCTION CONTRACT

Um agente que implementar este componente a partir deste documento deve ser capaz de responder objetivamente às 10 perguntas abaixo antes de considerar a entrega pronta:

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   `[data-pattern="visual-identity"]`; obrigatórios `[data-vi-stage]`, `[data-vi-brand]`, `[data-vi-logo]`, `[data-vi-name]`, `[data-vi-kicker]`, `[data-vi-tokens]`, `[data-vi-action]`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   `data-brand` no palco; `data-structure="intact|changed"`; `aria-pressed` na marca ativa.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Clique numa marca → `data-brand`, textos e tokens; clique em botão da marca → contador +1.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Animam cores e raio (260 ms). A estrutura e o tamanho dos blocos seguem os tokens sem trocar elementos.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS zera transições.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Cada marca define `--vi-*`, com versões em `html.is-dark`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Botões e campo nativos; `role="group"`, `aria-pressed`, `aria-label`; status `aria-live="polite"`; foco visível com a cor de acento da marca.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Até 720 px cartões em uma coluna, navegação oculta, campo em largura total; touch 44 px.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Marca desconhecida ignorada; trocar marca não zera o contador.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
   Copiar a cerca com o palco da marca, `f1-foundation.css` e `f1-foundation.js`; deixar de fora cabeçalho, `.notes` e shell.
