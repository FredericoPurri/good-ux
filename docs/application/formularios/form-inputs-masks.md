# A2-03 · Text Inputs, Textarea, Masks & Validation States

> Contrato canônico de reprodução do Ateliê (`docs/application/formularios/form-inputs-masks.md`).
> Fonte de verdade: `application/styles/a2-controles-forms.css`, `application/scripts/a2-controles-forms.js` e `<section id="form-inputs-masks">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Text Inputs, Textarea, Masks & Validation States (`A2-03`)
- **ID / Escopo:** `form-inputs-masks` (`[data-pattern="form-inputs-masks"]`)
- **Categoria:** `formularios` (Formulários)
- **Segmento:** `application`
- **Descrição:** Campos de texto com máscaras reais ao digitar (CPF, telefone e moeda BRL), textarea com contador de caracteres e estados de validação (neutro, foco, erro e sucesso).
- **Objetivo:** Formatar entradas brasileiras comuns em tempo real sem bibliotecas externas e comunicar estados de erro/sucesso de forma acessível.
- **Casos de utilização:**
  - Formulários de cadastro de cliente, cobrança e observações de pedidos.
  - Validação inline imediata com `aria-invalid` e mensagem associada por `aria-describedby`.
  - **Quando não usar:** Exibir erro somente pela cor da borda sem texto explicativo ou bloquear colagem de números já formatados.
- **Relacionados:**
- `index.html#input-shake` — **18 · Input shake** (`docs/application/formularios/input-shake.md`)
- `index.html#search-expand` — **08 · Search expand** (`docs/application/formularios/search-expand.md`)
- `#multi-step-form` — **A2-04 · Multi-step Form Wizard** (`docs/application/formularios/multi-step-form.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Seletor de demonstração de estados `[data-fm-demo-state="neutral|focus|error|success"]`.
  - Campos `.fm-field` com `<label>`, `<input>` (`[data-fm-cpf]`, `[data-fm-phone]`, `[data-fm-money]`) e `<p class="fm-help">` ligada por `aria-describedby`.
  - Textarea `[data-fm-notes]` com `maxlength="160"` e contador vivo `[data-fm-counter]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="form-inputs-masks"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="form-inputs-masks"`, `data-fm-cpf`, `data-fm-cpf-help`, `data-fm-phone`, `data-fm-money`, `data-fm-notes`, `data-fm-counter`, `data-fm-demo-state`, `data-fm-cue`, `aria-invalid`, `aria-describedby`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="form-inputs-masks"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-controles-forms.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="form-inputs-masks">
  <div class="fm-field">
    <label class="fm-label" for="fm-cpf">CPF</label>
    <input id="fm-cpf" class="fm-input" type="text" inputmode="numeric" data-fm-cpf aria-describedby="fm-cpf-help">
    <p id="fm-cpf-help" class="fm-help" data-fm-cpf-help>Formato esperado: 000.000.000-00.</p>
  </div>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--fm-surface`, `--fm-surface-2`, `--fm-ink`, `--fm-muted`, `--fm-line`, `--fm-accent`, `--fm-err`, `--fm-ok`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="form-inputs-masks"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="form-inputs-masks"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Neutro (sem classe extra, sem `aria-invalid`).
- Foco (`.is-focus` ou `:focus`, anel de destaque `--fm-accent`).
- Erro (`.is-error`, `aria-invalid="true"`, borda e mensagem em `--fm-err`).
- Sucesso (`.is-success`, borda e mensagem em `--fm-ok`).

---

## 5. Comportamento e Eventos

- `input` em `[data-fm-cpf]` limpa não-dígitos, formata `000.000.000-00` e atualiza estado (vazio=neutro, <11=erro, 11=sucesso).
- `input` em `[data-fm-phone]` formata `(00) 00000-0000`.
- `input` em `[data-fm-money]` formata `R$ 0,00` com separador de milhar.
- `input` em `[data-fm-notes]` atualiza `[data-fm-counter]` (`N/160`).
- `click` em `[data-fm-demo-state]` alterna a demonstração de estado e `aria-pressed`.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Transição de 150ms em `border-color` e `box-shadow`; altura da `.fm-help` reservada com `min-height: 1.1em` para zero CLS.
- **Movimento reduzido:** CSS remove `transition` em `.fm-input` e `.fm-textarea`.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** `<label for>` em todos os campos, `inputmode="numeric"`, `aria-invalid="true"` no erro e `aria-describedby` apontando para a ajuda/erro.
- **Responsividade (mobile `<= 720px`):** `.fm-grid` passa de 2 colunas para 1 coluna abaixo de 720px; inputs com `width: 100%; box-sizing: border-box`.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Colar caracteres não numéricos ou exceder 11 dígitos é sanitizado com `replace(/\D/g, '').slice(0, 11)` sem quebrar a formatação.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="form-inputs-masks">` em `application/componentes.html` e o bloco `A2-03` de `application/styles/a2-controles-forms.css` + `application/scripts/a2-controles-forms.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="form-inputs-masks"]` com os ganchos `data-pattern="form-inputs-masks"`, `data-fm-cpf`, `data-fm-cpf-help`, `data-fm-phone`, `data-fm-money`, `data-fm-notes`, `data-fm-counter`, `data-fm-demo-state`, `data-fm-cue`, `aria-invalid`, `aria-describedby`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Neutro (sem classe extra, sem `aria-invalid`). Foco (`.is-focus` ou `:focus`, anel de destaque `--fm-accent`). Erro (`.is-error`, `aria-invalid="true"`, borda e mensagem em `--fm-err`). Sucesso (`.is-success`, borda e mensagem em `--fm-ok`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `input` em `[data-fm-cpf]` limpa não-dígitos, formata `000.000.000-00` e atualiza estado (vazio=neutro, <11=erro, 11=sucesso). `input` em `[data-fm-phone]` formata `(00) 00000-0000`. `input` em `[data-fm-money]` formata `R$ 0,00` com separador de milhar. `input` em `[data-fm-notes]` atualiza `[data-fm-counter]` (`N/160`). `click` em `[data-fm-demo-state]` alterna a demonstração de estado e `aria-pressed`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Transição de 150ms em `border-color` e `box-shadow`; altura da `.fm-help` reservada com `min-height: 1.1em` para zero CLS. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS remove `transition` em `.fm-input` e `.fm-textarea`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--fm-surface`, `--fm-surface-2`, `--fm-ink`, `--fm-muted`, `--fm-line`, `--fm-accent`, `--fm-err`, `--fm-ok`), sobrescritos no seletor `html.is-dark [data-pattern="form-inputs-masks"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<label for>` em todos os campos, `inputmode="numeric"`, `aria-invalid="true"` no erro e `aria-describedby` apontando para a ajuda/erro.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.fm-grid` passa de 2 colunas para 1 coluna abaixo de 720px; inputs com `width: 100%; box-sizing: border-box`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Colar caracteres não numéricos ou exceder 11 dígitos é sanitizado com `replace(/\D/g, '').slice(0, 11)` sem quebrar a formatação.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-03` de `application/styles/a2-controles-forms.css`, o bloco `A2-03` de `application/scripts/a2-controles-forms.js` e o miolo do `.pattern__stage` em `application/componentes.html#form-inputs-masks`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
