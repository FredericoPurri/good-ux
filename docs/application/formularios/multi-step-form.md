# A2-04 · Multi-step Form Wizard

> Contrato canônico de reprodução do Ateliê (`docs/application/formularios/multi-step-form.md`).
> Fonte de verdade: `application/styles/a2-controles-forms.css`, `application/scripts/a2-controles-forms.js` e `<section id="multi-step-form">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Multi-step Form Wizard (`A2-04`)
- **ID / Escopo:** `multi-step-form` (`[data-pattern="multi-step-form"]`)
- **Categoria:** `formularios` (Formulários)
- **Segmento:** `application`
- **Descrição:** Formulário assistido em 3 etapas com barra de progresso, validação obrigatória por passo, preservação de dados ao voltar e resumo final com confirmação e reinício.
- **Objetivo:** Dividir cadastros extensos em etapas curtas, impedindo avanço com dados incompletos e oferecendo revisão clara antes do envio.
- **Casos de utilização:**
  - Onboarding de usuários, abertura de pedidos complexos e assistentes de configuração.
  - **Quando não usar:** Usar wizard para formulários com menos de 4 campos simples ou perder valores preenchidos ao clicar em Voltar.
- **Relacionados:**
- `#form-inputs-masks` — **A2-03 · Inputs, Masks & Validation** (`docs/application/formularios/form-inputs-masks.md`)
- `index.html#checkmark-draw` — **24 · Checkmark draw** (`docs/application/feedback/checkmark-draw.md`)
- `index.html#input-shake` — **18 · Input shake** (`docs/application/formularios/input-shake.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Lista ordenada `.ms-steps` com indicadores `[data-ms-ind="1..3"]` e barra `.ms-progress` (`[data-ms-bar]`).
  - Painéis `[data-ms-pane="1..3"]` (Identificação, Equipe e Revisão `<dl class="ms-summary">`).
  - Mensagem de erro `[data-ms-err][role="alert"]`, barra de ações `[data-ms-actions]` (`[data-ms-prev]`, `[data-ms-next]`, `[data-ms-submit]`) e cartão concluído `[data-ms-done]` com `[data-ms-reset]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="multi-step-form"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="multi-step-form"`, `data-ms-ind`, `data-ms-bar`, `data-ms-pane`, `data-ms-name`, `data-ms-email`, `data-ms-team`, `data-ms-role`, `data-ms-out`, `data-ms-err`, `data-ms-prev`, `data-ms-next`, `data-ms-submit`, `data-ms-done`, `data-ms-reset`, `data-ms-cue`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="multi-step-form"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-controles-forms.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="multi-step-form">
  <div class="ms-wizard">
    <ol class="ms-steps"><li class="ms-step-ind is-active" data-ms-ind="1">1. Identificação</li></ol>
    <div class="ms-progress"><div class="ms-progress__bar" data-ms-bar></div></div>
    <div class="ms-pane" data-ms-pane="1"><input data-ms-name><input data-ms-email></div>
    <p class="ms-err" data-ms-err role="alert"></p>
    <div class="ms-actions" data-ms-actions><button data-ms-prev>Voltar</button><button data-ms-next>Avançar</button></div>
  </div>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--ms-surface`, `--ms-surface-2`, `--ms-ink`, `--ms-muted`, `--ms-line`, `--ms-accent`, `--ms-err`, `--ms-ok`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="multi-step-form"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="multi-step-form"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Etapa ativa: `.is-active` + `aria-current="step"`; concluídas: `.is-done`; painel atual visível e demais com `hidden`.
- Erro de validação: `aria-invalid="true"` no primeiro campo inválido + texto em `[data-ms-err]`.
- Concluído: painéis e `[data-ms-actions]` recebem `hidden`, `[data-ms-done]` fica visível e barra vai a `100%`.

---

## 5. Comportamento e Eventos

- `click` em `[data-ms-next]` executa `validateStep(step)` e avança se válido.
- `click` em `[data-ms-prev]` limpa erro e retorna preservando todos os valores nos inputs.
- `click` em `[data-ms-submit]` atualiza o resumo e exibe `[data-ms-done]`.
- `click` em `[data-ms-reset]` limpa os campos e retorna à etapa 1.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Barra `.ms-progress__bar` anima `width` em 220ms ease; alternância de painéis é imediata sem deslocar o cabeçalho.
- **Movimento reduzido:** CSS desliga `transition` em `.ms-progress__bar`.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** `aria-current="step"` no indicador atual, `role="alert"` na mensagem de erro, foco movido automaticamente para o campo inválido e `role="status"` no painel concluído.
- **Responsividade (mobile `<= 720px`):** Abaixo de 720px, `.ms-steps` empilha em 1 coluna; botões de ação quebram linha via `flex-wrap: wrap`.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Voltar da etapa 3 para 1 mantém todos os dados intactos; clicar em «Voltar» na etapa 1 é bloqueado por `disabled`.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="multi-step-form">` em `application/componentes.html` e o bloco `A2-04` de `application/styles/a2-controles-forms.css` + `application/scripts/a2-controles-forms.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="multi-step-form"]` com os ganchos `data-pattern="multi-step-form"`, `data-ms-ind`, `data-ms-bar`, `data-ms-pane`, `data-ms-name`, `data-ms-email`, `data-ms-team`, `data-ms-role`, `data-ms-out`, `data-ms-err`, `data-ms-prev`, `data-ms-next`, `data-ms-submit`, `data-ms-done`, `data-ms-reset`, `data-ms-cue`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Etapa ativa: `.is-active` + `aria-current="step"`; concluídas: `.is-done`; painel atual visível e demais com `hidden`. Erro de validação: `aria-invalid="true"` no primeiro campo inválido + texto em `[data-ms-err]`. Concluído: painéis e `[data-ms-actions]` recebem `hidden`, `[data-ms-done]` fica visível e barra vai a `100%`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-ms-next]` executa `validateStep(step)` e avança se válido. `click` em `[data-ms-prev]` limpa erro e retorna preservando todos os valores nos inputs. `click` em `[data-ms-submit]` atualiza o resumo e exibe `[data-ms-done]`. `click` em `[data-ms-reset]` limpa os campos e retorna à etapa 1.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Barra `.ms-progress__bar` anima `width` em 220ms ease; alternância de painéis é imediata sem deslocar o cabeçalho. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS desliga `transition` em `.ms-progress__bar`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--ms-surface`, `--ms-surface-2`, `--ms-ink`, `--ms-muted`, `--ms-line`, `--ms-accent`, `--ms-err`, `--ms-ok`), sobrescritos no seletor `html.is-dark [data-pattern="multi-step-form"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `aria-current="step"` no indicador atual, `role="alert"` na mensagem de erro, foco movido automaticamente para o campo inválido e `role="status"` no painel concluído.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Abaixo de 720px, `.ms-steps` empilha em 1 coluna; botões de ação quebram linha via `flex-wrap: wrap`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Voltar da etapa 3 para 1 mantém todos os dados intactos; clicar em «Voltar» na etapa 1 é bloqueado por `disabled`.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-04` de `application/styles/a2-controles-forms.css`, o bloco `A2-04` de `application/scripts/a2-controles-forms.js` e o miolo do `.pattern__stage` em `application/componentes.html#multi-step-form`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
