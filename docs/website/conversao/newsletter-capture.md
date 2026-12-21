# Newsletter Capture

## 1. Identificação
- **ID:** `newsletter-capture`
- **Número:** `W3-02`
- **Segmento / Categoria:** `website` / `conversao` (Conversão e Comunicação)
- **Demo:** `website/conversao.html#newsletter-capture`
- **Arquivos:** `website/styles/w3-conversao.css` · `website/scripts/w3-conversao.js`
- **Variações:** Newsletter direta (`nl-simple`), Lead-gen multi-campo (`nl-lead`)

## 2. Estrutura
- Raiz `[data-pattern="newsletter-capture"]` com abas `[data-variant-tabs]` para `nl-simple` e `nl-lead`.
- Formulário `[data-nl-simple]` com `novalidate`, campo `[data-nl-email]`, erro `[data-nl-email-err]`, checkbox opcional `[data-nl-consent]` e retorno `[data-nl-feedback]`.
- Formulário `[data-nl-lead]` com `[data-nl-name]`, `[data-nl-lead-email]`, `[data-nl-topic]`, respectivos erros e retorno `[data-nl-lead-feedback]`.

## 3. Comportamento
- Validação explícita no evento `submit` sem reload (`e.preventDefault()`), usando regex de e-mail e tamanho mínimo.
- Campos marcados como inválidos revalidam em tempo real nos eventos `input`/`change` assim que o usuário corrige.
- Em erro, move o foco ao primeiro campo `[aria-invalid="true"]`; em sucesso, anuncia confirmação em `data-state="ok"` e limpa o formulário.

## 4. Contrato Visual
- Tokens locais `--nl-bg`, `--nl-surface`, `--nl-ink`, `--nl-ink-2`, `--nl-line`, `--nl-accent`, `--nl-ok`, `--nl-ok-bg`, `--nl-err`, `--nl-err-bg` com override completo em `html.is-dark`.
- Mensagens de erro têm `min-height: 1.1em` para evitar salto vertical quando o erro aparece ou some.

## 5. Responsividade
- Em `<= 720px`, `.nl-inline` e `.nl-grid` viram `1fr`, padding do cartão cai para `18px 14px` e `.nl-submit` ocupa `width: 100%`.

## 6. Acessibilidade
- Todo input possui `<label for>` explícito, `aria-invalid="false"|"true"`, `aria-describedby` apontando para o erro correspondente, foco visível de 2px e feedback em `role="status" aria-live="polite"`.

## 7. Extração
- Extrair o `<form>` escolhido (`[data-nl-simple]` ou `[data-nl-lead]`), as regras sob `[data-pattern="newsletter-capture"]` de `website/styles/w3-conversao.css` e a IIFE `02. Newsletter Capture` de `website/scripts/w3-conversao.js`.

## 8. Cuidados
- Nunca depender apenas de cor para indicar erro: manter texto descritivo no elemento `aria-describedby` e na região viva `data-state="err"`.

## 9. REPRODUCTION CONTRACT
1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Raiz `[data-pattern="newsletter-capture"]`; atributos `[data-nl-simple]` (`data-nl-email`, `data-nl-email-err`, `data-nl-consent`, `data-nl-feedback`) e/ou `[data-nl-lead]` (`data-nl-name`, `data-nl-lead-email`, `data-nl-topic`, erros e `data-nl-lead-feedback`).
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Campos alternam `aria-invalid="false"` e `aria-invalid="true"`; caixas de retorno alternam `data-state="idle"|"ok"|"err"`; painéis alternam `hidden`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `submit` (clique no botão ou Enter em campo) previne reload, valida campos e define `aria-invalid` + `data-state`, focando o primeiro inválido em caso de erro; `input`/`change` em campo já inválido limpa o erro imediatamente quando o valor passa.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Trocas de borda e fundo são instantâneas sem animação distrativa; `.nl-error` reserva `min-height: 1.1em` para que a altura do formulário não salte ao exibir/limpar erros.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   O componente não usa transições de movimento nem rolagem animada; permanece 100% estático e funcional em `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro usa `--nl-surface: #ffffff`, `--nl-ok: #1f7a4c`, `--nl-err: #b8332a`; `html.is-dark` ajusta para `--nl-surface: #24201c`, `--nl-ok: #4cc38a`, `--nl-err: #ff857a` mantendo contraste AA.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<form novalidate>`, `<label for>`, `aria-invalid`, `aria-describedby`, gerenciamento de foco no primeiro campo inválido, `:focus-visible` de 2px e `role="status" aria-live="polite"`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.nl-inline` e `.nl-grid` colapsam para 1 coluna, inputs e botão mantêm `min-height: 42px` e `box-sizing: border-box` com `width: 100%` para 0px de overflow horizontal.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Envio com espaços em branco usa `.trim()`; reset após sucesso limpa `aria-invalid="false"` em todos os campos para evitar marcação residual.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="newsletter-capture"]` de `website/styles/w3-conversao.css`, a IIFE `02. Newsletter Capture` de `website/scripts/w3-conversao.js` e o `<form>` desejado; omitir `00-base.css`, `00-shell.js` e `.pattern`.
