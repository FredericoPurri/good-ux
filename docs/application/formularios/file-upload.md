# A2-05 · File Upload (Drag & Drop)

> Contrato canônico de reprodução do Ateliê (`docs/application/formularios/file-upload.md`).
> Fonte de verdade: `application/styles/a2-controles-forms.css`, `application/scripts/a2-controles-forms.js` e `<section id="file-upload">` em `application/componentes.html`.

---

## 1. Identificação

- **Nome:** File Upload (Drag & Drop) (`A2-05`)
- **ID / Escopo:** `file-upload` (`[data-pattern="file-upload"]`)
- **Categoria:** `formularios` (Formulários)
- **Segmento:** `application`
- **Descrição:** Zona de arraste e seletor local de arquivos com simulação offline (válido e inválido), validação de extensão e limite de 5 MB, progresso e remoção individual.
- **Objetivo:** Permitir envio múltiplo com feedback imediato de validação e progresso, testável 100% offline em file://.
- **Casos de utilização:**
  - Anexo de PDFs, laudos, imagens e planilhas CSV em pedidos ou chamados.
  - **Quando não usar:** Aceitar qualquer extensão sem feedback ou esconder o motivo da rejeição de um arquivo inválido.
- **Relacionados:**
- `index.html#drag-lift` — **22 · Drag lift** (`docs/application/interacoes/drag-lift.md`)
- `index.html#button-to-progress` — **06 · Button to progress** (`docs/application/controles/button-to-progress.md`)
- `index.html#delete-collapse` — **26 · Delete collapse** (`docs/application/interacoes/delete-collapse.md`)

---

## 2. Estrutura

- **Anatomia:**
  - Zona de arraste `.fu-drop[data-fu-drop]` com `<input type="file" multiple data-fu-input>` visualmente oculto dentro de `<label>`.
  - Botões de simulação offline `[data-fu-sim-valid]` e `[data-fu-sim-invalid]`.
  - Lista `<ul class="fu-list" data-fu-list>` com itens `.fu-item`, barra `role="progressbar"` e botão `.fu-remove`.
- **Hierarquia:** Tudo vive encapsulado dentro do container raiz `[data-pattern="file-upload"]`, garantindo isolamento total de seletores CSS e consultas DOM (`root.querySelector`).
- **Relação:** Atributos `data-*` e ARIA (`data-pattern="file-upload"`, `data-fu-drop`, `data-fu-input`, `data-fu-sim-valid`, `data-fu-sim-invalid`, `data-fu-list`, `data-fu-item`, `data-fu-cue`, `role="progressbar"`, `aria-valuenow`) conectam o script aos nós sem acoplar lógica a classes puramente estéticas.
- **Obrigatórios:** Container `[data-pattern="file-upload"]` e os ganchos `data-*` consultados pelo módulo em `application/scripts/a2-controles-forms.js`.
- **Opcionais:** Legenda viva `.cue` (o script verifica existência antes de atualizar `textContent`).

```html
<div data-pattern="file-upload">
  <div class="fu-drop" data-fu-drop>
    <label class="fu-btn fu-btn--primary">Escolher arquivos<input type="file" class="fu-input-hidden" multiple data-fu-input></label>
    <button type="button" class="fu-btn" data-fu-sim-valid>Simular PDF válido</button>
    <button type="button" class="fu-btn" data-fu-sim-invalid>Simular .exe inválido</button>
  </div>
  <ul class="fu-list" data-fu-list></ul>
</div>
```

---

## 3. Tokens e Estilo

- **Tokens locais com fallback:** `--fu-surface`, `--fu-surface-2`, `--fu-ink`, `--fu-muted`, `--fu-line`, `--fu-accent`, `--fu-err`, `--fu-ok`
- **Tema claro e escuro:** Suporte nativo via bloco `html.is-dark [data-pattern="file-upload"]` redefinindo os tokens locais com contraste AA.
- **Isolamento:** 100% dos seletores CSS começam com `[data-pattern="file-upload"]`, funcionando mesmo sem `styles/00-base.css`.

---

## 4. Estados e Transições

- Arraste ativo: `.fu-drop.is-over`.
- Item enviando: `.fu-item` com barra avançando de 0% a 100%.
- Item concluído: `.fu-item.is-done` com barra verde `--fu-ok`.
- Item rejeitado: `.fu-item.is-error` com motivo explícito (extensão ou > 5 MB) e sem barra de progresso.

---

## 5. Comportamento e Eventos

- `dragenter`/`dragover` previnem padrão e aplicam `.is-over`; `dragleave`/`drop` removem `.is-over`.
- `drop` e `change` no `<input type="file">` enviam `FileList` para `handleFiles`.
- `click` nos simuladores injeta arquivo válido (`.pdf`, 428 KB) ou inválido (`.exe`, 7 MB).
- `click` em `.fu-remove` remove o `<li>` e anuncia no `[data-fu-cue]`.

---

## 6. Movimento e `prefers-reduced-motion`

- **Movimento padrão:** Barra `.fu-bar__fill` transita `width` em 160ms linear em passos de 25% a cada 120ms.
- **Movimento reduzido:** JS detecta `window.matchMedia('(prefers-reduced-motion: reduce)').matches` e conclui imediatamente em 100% sem `setInterval`; CSS desliga transições.

---

## 7. Acessibilidade e Responsividade

- **Acessibilidade:** `role="progressbar"` com `aria-valuemin`, `aria-valuemax` e `aria-valuenow` atualizados; botão remover com `aria-label="Remover <nome>"`; anúncios via `role="status"`.
- **Responsividade (mobile `<= 720px`):** Controles em `.fu-controls` usam `flex-wrap: wrap` e nomes longos quebram com `word-break: break-word`.

---

## 8. Casos de Borda e Extração

- **Casos de borda:** Re-selecionar o mesmo arquivo local funciona porque `fileInput.value = ''` é limpo após o `change`; remover um item durante o upload não causa erro.
- **Extração mínima (100% `file://`):** Copie o miolo do `.pattern__stage` de `<section id="file-upload">` em `application/componentes.html` e o bloco `A2-05` de `application/styles/a2-controles-forms.css` + `application/scripts/a2-controles-forms.js`. Deixe de fora a capa (`00-base.css`, `00-shell.js`, trilho e ficha lateral).

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="file-upload"]` com os ganchos `data-pattern="file-upload"`, `data-fu-drop`, `data-fu-input`, `data-fu-sim-valid`, `data-fu-sim-invalid`, `data-fu-list`, `data-fu-item`, `data-fu-cue`, `role="progressbar"`, `aria-valuenow`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Arraste ativo: `.fu-drop.is-over`. Item enviando: `.fu-item` com barra avançando de 0% a 100%. Item concluído: `.fu-item.is-done` com barra verde `--fu-ok`. Item rejeitado: `.fu-item.is-error` com motivo explícito (extensão ou > 5 MB) e sem barra de progresso.
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `dragenter`/`dragover` previnem padrão e aplicam `.is-over`; `dragleave`/`drop` removem `.is-over`. `drop` e `change` no `<input type="file">` enviam `FileList` para `handleFiles`. `click` nos simuladores injeta arquivo válido (`.pdf`, 428 KB) ou inválido (`.exe`, 7 MB). `click` em `.fu-remove` remove o `<li>` e anuncia no `[data-fu-cue]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Barra `.fu-bar__fill` transita `width` em 160ms linear em passos de 25% a cada 120ms. Nenhuma transição pode alterar o fluxo externo da seção ou causar salto de layout (CLS).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   JS detecta `window.matchMedia('(prefers-reduced-motion: reduce)').matches` e conclui imediatamente em 100% sem `setInterval`; CSS desliga transições.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Todos os valores vêm de tokens locais com fallback (`--fu-surface`, `--fu-surface-2`, `--fu-ink`, `--fu-muted`, `--fu-line`, `--fu-accent`, `--fu-err`, `--fu-ok`), sobrescritos no seletor `html.is-dark [data-pattern="file-upload"]`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `role="progressbar"` com `aria-valuemin`, `aria-valuemax` e `aria-valuenow` atualizados; botão remover com `aria-label="Remover <nome>"`; anúncios via `role="status"`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Controles em `.fu-controls` usam `flex-wrap: wrap` e nomes longos quebram com `word-break: break-word`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Re-selecionar o mesmo arquivo local funciona porque `fileInput.value = ''` é limpo após o `change`; remover um item durante o upload não causa erro.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair apenas o bloco `A2-05` de `application/styles/a2-controles-forms.css`, o bloco `A2-05` de `application/scripts/a2-controles-forms.js` e o miolo do `.pattern__stage` em `application/componentes.html#file-upload`; deixar de fora `00-base.css`, `00-shell.js`, trilho, barra de segmentos e `<aside class="notes">`.
