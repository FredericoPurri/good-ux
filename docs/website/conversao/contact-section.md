# Contact Section

## 1. Identificação
- **ID:** `contact-section`
- **Número:** `W3-03`
- **Segmento / Categoria:** `website` / `conversao` (Conversão e Comunicação)
- **Demo:** `website/conversao.html#contact-section`
- **Arquivos:** `website/styles/w3-conversao.css` · `website/scripts/w3-conversao.js`
- **Variações:** Completo 2 colunas (`ct-full`), Canais rápidos (`ct-quick`)

## 2. Estrutura
- Raiz `[data-pattern="contact-section"]` com abas `[data-variant-tabs]`.
- Painel `ct-full`: grade 2 colunas `.ct-layout` com painel de canais + mapa ilustrativo SVG inline 100% offline à esquerda e formulário `[data-ct-form]` (nome, assunto, mensagem com `maxlength="280"` e contador `[data-ct-counter]`, status `[data-ct-status]`) à direita.
- Painel `ct-quick`: 3 cartões de canal com botões `[data-ct-copy]` e região viva `[data-ct-copy-status]`.

## 3. Comportamento
- Evento `input` em `[data-ct-message]` atualiza `[data-ct-counter]` (`N / 280`) em tempo real e limpa `aria-invalid` quando atinge o mínimo de 10 caracteres.
- `submit` valida nome (`>= 2`), assunto e mensagem (`>= 10`), atualiza `aria-invalid` e `data-state="ok"|"err"`, sem reload.
- Clique em `[data-ct-copy]` anuncia o canal selecionado em `[data-ct-copy-status]`.

## 4. Contrato Visual
- Tokens locais `--ct-bg`, `--ct-surface`, `--ct-ink`, `--ct-ink-2`, `--ct-line`, `--ct-accent`, `--ct-ok`, `--ct-err` com suporte a `html.is-dark`.
- Contador usa `font-variant-numeric: tabular-nums` para não oscilar largura durante a digitação.

## 5. Responsividade
- Em `<= 720px`, `.ct-layout` e `.ct-quick-grid` viram `1fr` e padding cai para `16px 14px`; SVG do mapa usa `width: 100%; height: auto`.

## 6. Acessibilidade
- Mapa SVG com `role="img"` e `aria-label` descritivo; labels explícitos em todos os campos; `aria-invalid`; foco levado ao primeiro campo inválido no erro; anúncios em `role="status" aria-live="polite"`.

## 7. Extração
- Extrair `.ct-layout` (ou `.ct-quick-grid`), bloco `[data-pattern="contact-section"]` de `website/styles/w3-conversao.css` e IIFE `03. Contact Section` de `website/scripts/w3-conversao.js`.

## 8. Cuidados
- Nunca substituir o mapa SVG inline por `<iframe>` externo em páginas offline `file://`; manter `maxlength` sincronizado com `maxLen = 280` no JS.

## 9. REPRODUCTION CONTRACT
1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Raiz `[data-pattern="contact-section"]`; atributos `[data-ct-form]`, `[data-ct-name]`, `[data-ct-subject]`, `[data-ct-message]`, `[data-ct-counter]`, `[data-ct-status]`, além de `[data-ct-copy]` e `[data-ct-copy-status]` na variação rápida.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Campos alternam `aria-invalid="false"|"true"`; `[data-ct-status]` alterna `data-state="idle"|"ok"|"err"`; `[data-ct-counter]` reflete `len / 280`; abas alternam `aria-selected` e `hidden`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   Digitar no textarea dispara `input` e atualiza o contador e a validação; enviar o formulário dispara `submit` com `preventDefault()`, valida os 3 campos, foca o primeiro inválido ou confirma envio e zera o contador; clicar em `[data-ct-copy]` anuncia o canal.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Sem animações de deslocamento; `tabular-nums` no contador e altura fixa mínima dos controles impedem trepidação horizontal ou vertical durante a digitação.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Não possui animações contínuas nem transições espaciais, permanecendo integralmente estável sob `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--ct-bg`, `--ct-surface`, `--ct-ink`, `--ct-ink-2`, `--ct-line`, `--ct-accent`, `--ct-ok` e `--ct-err` têm fallback claro e override escuro em `html.is-dark`; linhas do mapa SVG herdam `currentColor`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<form novalidate>`, `<label for>`, `aria-invalid`, mapa `<svg role="img" aria-label>`, `:focus-visible` de 2px e `role="status" aria-live="polite"` nos retornos.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   As grades 2 e 3 colunas colapsam para `1fr`, inputs têm `min-height: 40px`, botão de envio `min-height: 42px` e `box-sizing: border-box` com 0px de overflow.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Colar texto acima de 280 chars é limitado por `maxlength="280"`; após `form.reset()` o script chama `updateCounter()` para voltar o contador a `0 / 280`.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="contact-section"]` de `website/styles/w3-conversao.css`, IIFE `03. Contact Section` de `website/scripts/w3-conversao.js` e o HTML de `.ct-layout`; deixar de fora `00-base.css`, `00-shell.js` e `.pattern`.
