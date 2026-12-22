# A2-12 · Toast Messages, Notifications & Inline Alerts

> Contrato canônico de reprodução do Ateliê (`docs/application/feedback/toasts-notifications.md`).
> Fonte de verdade: `application/styles/a2-dados-feedback.css`, `application/scripts/a2-dados-feedback.js` e `<section id="toasts-notifications">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** Toast Messages, Notifications & Inline Alerts (`A2-12`)
- **ID / Escopo:** `toasts-notifications` (`[data-pattern="toasts-notifications"]`)
- **Categoria:** `feedback` (Feedback)
- **Segmento:** `application`
- **Descrição:** Pilha de toasts disparáveis (sucesso, aviso, erro, info) com auto-fechamento pausável em hover/foco, botão Desfazer, aria-live adequada e alertas inline dispensáveis.
- **Objetivo:** Entregar feedback transitório não bloqueante com oportunidade de desfazer, combinado com alertas inline persistentes quando a atenção precisa permanecer na tela.
- **Casos de utilização:**
  - Confirmação de salvamento, aviso de fila offline, falha de validação de lote e alertas no topo de formulários.
  - **Quando não usar:** Fechar automaticamente um toast enquanto o usuário está com o mouse ou foco sobre o botão Desfazer.
- **Relacionados:**
- `index.html#checkmark-draw` — **24 · Checkmark draw** (`docs/application/feedback/checkmark-draw.md`)
- `index.html#skeleton-handoff` — **05 · Skeleton handoff** (`docs/application/feedback/skeleton-handoff.md`)
- `index.html#loading-screen` — **15 · Loading screen** (`docs/application/feedback/loading-screen.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Botões disparadores `[data-tn-fire="success|warning|error|info"]`.
  - Pilha `.tn-stack[data-tn-stack]` recebendo `.tn-toast` com `[data-tn-undo]` e botão Fechar.
  - Alertas inline `.tn-alerts` com `.tn-alert` e botão `[data-tn-dismiss]`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="toasts-notifications"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="toasts-notifications"`, `data-tn-fire`, `data-tn-stack`, `data-tn-undo`, `data-tn-dismiss`, `data-tn-cue`, `role="status"`, `role="alert"`, `aria-live`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="toasts-notifications"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-dados-feedback.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="toasts-notifications">
  <button type="button" class="tn-btn" data-tn-fire="success">Toast Sucesso</button>
  <div class="tn-stack" data-tn-stack></div>
  <div class="tn-alert tn-alert--success" role="status"><span>Sincronizado</span><button type="button" data-tn-dismiss>Dispensar</button></div>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--tn-surface`, `--tn-surface-2`, `--tn-ink`, `--tn-muted`, `--tn-line`, `--tn-ok`, `--tn-warn`, `--tn-err`, `--tn-info`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="toasts-notifications"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="toasts-notifications"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Toast ativo empilhado no topo com borda semântica (`--success`, `--warning`, `--error`, `--info`).
- Timer pausado durante `mouseenter`/`focusin` e retomado em `mouseleave`/`focusout`.
- Alerta inline dispensado recebe `hidden`.

---

## 5. Comportamento e Eventos

- `click` em `[data-tn-fire]` cria toast no topo de `[data-tn-stack]` e inicia timer de 5000ms.
- `click` em `[data-tn-undo]` cancela timer, remove toast e anuncia «Ação desfeita».
- `click` em `[data-tn-dismiss]` oculta o alerta inline.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Entrada e saída diretas na pilha sem deslocar o cabeçalho ou travar a leitura.
- **Movimento reduzido:** Sem animações dependentes de movimento.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** Toasts de erro usam `role="alert" aria-live="assertive"`; demais usam `role="status" aria-live="polite"`; pausa em `focusin` protege usuários de teclado.
- **Responsividade (mobile `<= 720px`):** `.tn-triggers` e `.tn-toast` usam `flex-wrap: wrap` para manter botões legíveis em 390px sem overflow.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Disparar vários toasts em sequência empilha todos com timers independentes; clicar em Desfazer/Fechar limpa o `setTimeout` evitando referências órfãs.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="toasts-notifications">` em `application/componentes.html` e o bloco `A2-12` de `application/styles/a2-dados-feedback.css` + `application/scripts/a2-dados-feedback.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="toasts-notifications"]` com os ganchos `data-pattern="toasts-notifications"`, `data-tn-fire`, `data-tn-stack`, `data-tn-undo`, `data-tn-dismiss`, `data-tn-cue`, `role="status"`, `role="alert"`, `aria-live`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Toast ativo empilhado no topo com borda semântica (`--success`, `--warning`, `--error`, `--info`). Timer pausado durante `mouseenter`/`focusin` e retomado em `mouseleave`/`focusout`. Alerta inline dispensado recebe `hidden`.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-tn-fire]` cria toast no topo de `[data-tn-stack]` e inicia timer de 5000ms. `click` em `[data-tn-undo]` cancela timer, remove toast e anuncia «Ação desfeita». `click` em `[data-tn-dismiss]` oculta o alerta inline.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Entrada e saída diretas na pilha sem deslocar o cabeçalho ou travar a leitura. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Sem animações dependentes de movimento.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--tn-surface`, `--tn-surface-2`, `--tn-ink`, `--tn-muted`, `--tn-line`, `--tn-ok`, `--tn-warn`, `--tn-err`, `--tn-info`), sobrescritos no seletor `html.is-dark [data-pattern="toasts-notifications"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   Toasts de erro usam `role="alert" aria-live="assertive"`; demais usam `role="status" aria-live="polite"`; pausa em `focusin` protege usuários de teclado.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   `.tn-triggers` e `.tn-toast` usam `flex-wrap: wrap` para manter botões legíveis em 390px sem overflow.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Disparar vários toasts em sequência empilha todos com timers independentes; clicar em Desfazer/Fechar limpa o `setTimeout` evitando referências órfãs.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-12` de `application/styles/a2-dados-feedback.css`, o bloco `A2-12` de `application/scripts/a2-dados-feedback.js` e o miolo do `.pattern__stage` em `application/componentes.html#toasts-notifications`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
