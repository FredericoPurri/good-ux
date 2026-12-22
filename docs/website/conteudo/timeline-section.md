# Timeline Section (`W2-09`)

- **ID:** `timeline-section`
- **Segmento:** Website (`website`)
- **Categoria:** Apresentação de Conteúdo (`conteudo`)
- **Demonstração ao vivo:** `website/conteudo.html#timeline-section`
- **Arquivos:** `website/styles/w2-conteudo.css` · `website/scripts/w2-conteudo.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Linha do tempo em duas variações: vertical com marcos expansíveis e horizontal compacta com seleção por clique ou setas do teclado.
- **Quando usar:** Histórico institucional, marcos de roadmap, processos sequenciais ou cronogramas de entrega.
- **Quando evitar:** Não usar para itens sem ordem cronológica ou sequencial real.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="timeline-section"]` → `.tl-stage` → painéis `tl-vertical` (`ol.tl-list` → `li.tl-item` → `button[data-tl-toggle]` + `.tl-panel`) e `tl-horizontal` (`[data-tl-steps]` → `button[data-tl-step]` + `[data-tl-detail]`).
- **Obrigatórios:** `data-tl-toggle`, `aria-expanded`, `aria-controls`, `data-tl-steps`, `data-tl-step`, `data-tl-detail`, `data-tl-status`.
- **HTML mínimo:**

```html
<div data-pattern="timeline-section">
  <ol class="tl-list">
    <li class="tl-item">
      <button type="button" data-tl-toggle aria-expanded="true" aria-controls="tl-p1">2023 · Fase 1</button>
      <div class="tl-panel" id="tl-p1">...</div>
    </li>
  </ol>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** Na variação vertical, `[data-tl-toggle]` expande ou recolhe o painel apontado por `aria-controls`; na horizontal, `[data-tl-step]` (clique ou `ArrowLeft`/`ArrowRight`) atualiza `[data-tl-detail]` e anuncia em `[data-tl-status]`.
- **Estados:** Marco vertical expandido (`aria-expanded="true"`, painel visível) vs recolhido (`aria-expanded="false"`, `hidden`); passo horizontal ativo (`.is-active`, `aria-pressed="true"`).
- **Eventos:** `click` em `[data-tl-toggle]` e `[data-tl-step]`; `keydown` (`ArrowLeft`, `ArrowRight`) dentro de `[data-tl-steps]` movendo foco e seleção.

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="timeline-section"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--tl-bg: #fffdf9`, `--tl-surface: #f7f3ec`, `--tl-ink: #1c1714`, `--tl-muted: #6e6258`, `--tl-accent: #c85236`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` usa `--tl-bg: #1d1a17`, `--tl-surface: #26221e`, `--tl-ink: #f4efe8`, `--tl-accent: #e06a4f`.

---

## 5. Movimento e performance

- **Animações:** Rotação do indicador `.tl-chev` em `180ms ease`; eixo vertical estático sem CLS.
- **Reduced motion:** CSS aplica `transition: none` em `.tl-chev`.

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** `<ol>` semântico, `<button aria-expanded aria-controls>`, navegação por setas no modo horizontal com movimentação de foco e região viva `[data-tl-status]`.

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** Em `<= 720px`, `.tl-steps` passa de 4 para 2 colunas mantendo 0px de overflow horizontal.

---

## 8. Casos de borda e extração

- **Casos de borda:** Múltiplos marcos verticais podem ficar abertos ao mesmo tempo; setas nos extremos do modo horizontal fazem wrap modular.
- **Extração mínima:** Extrair bloco `09. TIMELINE SECTION` de `website/styles/w2-conteudo.css` e IIFE `09. Timeline Section` de `website/scripts/w2-conteudo.js`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="timeline-section"]`; atributos obrigatórios: `data-tl-toggle`, `aria-expanded`, `aria-controls`, `data-tl-steps`, `data-tl-step`, `data-tl-detail`, `data-tl-status`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Marco vertical expandido (`aria-expanded="true"`, painel visível) vs recolhido (`aria-expanded="false"`, `hidden`); passo horizontal ativo (`.is-active`, `aria-pressed="true"`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-tl-toggle]` e `[data-tl-step]`; `keydown` (`ArrowLeft`, `ArrowRight`) dentro de `[data-tl-steps]` movendo foco e seleção.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Rotação do indicador `.tl-chev` em `180ms ease`; eixo vertical estático sem CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS aplica `transition: none` em `.tl-chev`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--tl-bg: #fffdf9`, `--tl-surface: #f7f3ec`, `--tl-ink: #1c1714`, `--tl-muted: #6e6258`, `--tl-accent: #c85236`. Escuro: `html.is-dark` usa `--tl-bg: #1d1a17`, `--tl-surface: #26221e`, `--tl-ink: #f4efe8`, `--tl-accent: #e06a4f`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<ol>` semântico, `<button aria-expanded aria-controls>`, navegação por setas no modo horizontal com movimentação de foco e região viva `[data-tl-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, `.tl-steps` passa de 4 para 2 colunas mantendo 0px de overflow horizontal.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Múltiplos marcos verticais podem ficar abertos ao mesmo tempo; setas nos extremos do modo horizontal fazem wrap modular.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `09. TIMELINE SECTION` de `website/styles/w2-conteudo.css` e IIFE `09. Timeline Section` de `website/scripts/w2-conteudo.js`.
