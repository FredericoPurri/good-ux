# Website Footer

> Contrato canônico de reprodução do Ateliê (`docs/website/navegacao/site-footer.md`).

---

## 1. Identificação

- **Nome:** Website Footer
- **ID / Escopo:** `site-footer` (`[data-pattern="site-footer"]`)
- **Categoria:** `navegacao` (Navegação)
- **Segmento:** `website`
- **Descrição:** Rodapé público com duas variações: multi-coluna completo (marca, colunas de links, newsletter offline com validação inline e barra legal) e compacto minimalista.
- **Objetivo:** Encerrar a página com navegação secundária previsível, captura leve de e-mail e informações legais.
- **Casos de utilização:**
  - Rodapé institucional completo com 2–4 colunas de links e formulário de newsletter.
  - Páginas de foco único ou aplicativos leves com rodapé compacto em 1 linha.
  - **Quando não usar:** Não usar como substituto da navegação primária no topo.

---

## 2. Estrutura

- **Anatomia:** `footer.sf-foot`, `.sf-grid`, `.sf-brand`, `.sf-col` (listas de links), `form.sf-form[data-sf-form]`, `input[data-sf-email]`, `button.sf-submit`, `[data-sf-feedback]`, `.sf-bottom`, `.sf-legal` e `.sf-compact`.
- **Hierarquia:** `[data-pattern="site-footer"]` → `.sf-stage` → `[data-variant-panel]` → `footer.sf-foot` → `.sf-grid` + `.sf-bottom` (ou `.sf-compact`).
- **Relação:** `label[for="sf-email-input"]` associa-se a `input#sf-email-input[data-sf-email]`; `[data-sf-form]` escreve validação em `[data-sf-feedback]`.
- **Obrigatórios:** `[data-pattern="site-footer"]`, `<footer>`, `[data-sf-form]`, `[data-sf-email]` e `[data-sf-feedback]` na variação completa.
- **Opcionais:** Colunas extras, links sociais/legais e variação `.sf-compact`.
- **HTML:**

```html
<div data-pattern="site-footer">
  <footer class="sf-foot" aria-label="Rodapé">
    <div class="sf-grid">
      <div><p class="sf-brand">Marca</p><p class="sf-desc">Resumo curto.</p></div>
      <div class="sf-col"><h4>Produto</h4><ul><li><a href="#">Recursos</a></li></ul></div>
      <div class="sf-col">
        <h4>Newsletter</h4>
        <form class="sf-form" data-sf-form novalidate>
          <input class="sf-input" data-sf-email type="email" required placeholder="voce@empresa.com">
          <button type="submit" class="sf-submit">Assinar</button>
        </form>
        <p class="sf-feedback" data-sf-feedback role="status" aria-live="polite"></p>
      </div>
    </div>
  </footer>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** O listener de `submit` intercepta o envio (`preventDefault`), valida o formato do e-mail via regex simples e exibe feedback inline sem reload nem `fetch()`.
- **Estados:** Feedback neutro; sucesso (`.is-ok`, campo limpo); erro de validação (`.is-err`, foco devolvido ao input).
- **Eventos:** `submit` em `[data-sf-form]`; `click` nos links `.sf-foot a`.
- **Interações:** Submeter e-mail inválido destaca erro e foca o campo; e-mail válido confirma inscrição offline e limpa o campo.
- **Transições:** Feedback ocupa `min-height: 1.2em` reservado para não gerar salto vertical ao aparecer.
- **Regras:** Zero recarregamento de página, zero `fetch()`, zero `innerHTML` (apenas `textContent`).
- **Exceções:** Espaços antes/depois do e-mail são removidos com `.trim()`; submissões vazias acionam o estado `.is-err`.

---

## 4. Contrato Visual

- **Dimensões:** Input e botão com `min-height: 38px`; `min-width: 0` no input para não estourar o flex.
- **Proporções:** Grid desktop `1.3fr repeat(2, minmax(0, 1fr)) 1.3fr`.
- **Espaçamentos:** Padding `22px 20px 18px` no rodapé; `gap: 20px` no grid; `6px` no formulário.
- **Posicionamento:** Fluxo normal de bloco.
- **Tipografia:** Marca em `var(--sf-display)` `1.05rem`; títulos de coluna `0.74rem` uppercase; links `0.84rem`.
- **Cores:** Claro: `--sf-bg: #fffdf9`, `--sf-ok: #1f7a4c`. Escuro: `--sf-bg: #1d1a17`, `--sf-ok: #5cd697`.
- **Bordas:** `1px solid var(--sf-line)`, raio `14px` no rodapé e `9px` em input/botão.
- **Sombras:** Nenhuma sombra externa.
- **Animações:** Sem animações pesadas; feedback instantâneo.

---

## 5. Responsividade

- **Desktop:** 4 colunas equilibradas + barra legal horizontal.
- **Tablet:** Mantém colunas proporcionais sem overflow.
- **Mobile:** Em `<= 720px`, `.sf-grid` vira 1 coluna e `.sf-form` empilha input sobre botão em largura total.
- **Alterações de estrutura:** `grid-template-columns: 1fr` e `flex-direction: column` no formulário.
- **Comportamentos em telas menores:** Zero overflow horizontal em `390px`; input e botão mantêm `min-height: 38px`.

---

## 6. Acessibilidade

- **Semântica:** `<footer>`, `<h4>`, `<ul>/<li>/<a>`, `<form>`, `<label>` e `<input type="email">`.
- **ARIA:** `aria-label` nos rodapés, `role="status" aria-live="polite"` em `[data-sf-feedback]`.
- **Teclado:** `Tab` percorre links, input e botão; `Enter` no input submete o formulário.
- **Foco:** Erro de validação devolve foco ao campo `[data-sf-email]`; `:focus-visible` de `2px solid var(--sf-accent)`.
- **Leitores de tela:** Anuncia confirmação ou erro de e-mail automaticamente via `aria-live="polite"`.
- **Reduced motion:** Sem animações contínuas; totalmente compatível com reduced motion.

---

## 7. Extração

- **Arquivos:** `website/styles/w1-navegacao.css` (bloco `[data-pattern="site-footer"]`) e `website/scripts/w1-navegacao.js` (IIFE correspondente). Não copiar `00-base.css` nem `00-shell.js`.
- **Dependências:** Zero dependência externa, zero bundler, zero `fetch()`, 100% compatível com `file://`.
- **Variáveis personalizáveis:**

| Token | Valor padrão (claro / escuro) | Efeito |
| --- | --- | --- |
| `--sf-bg` | `#fffdf9 / #1d1a17` | Fundo do rodapé |
| `--sf-surface` | `#f5efe6 / #26211d` | Fundo do campo de e-mail |
| `--sf-accent` | `#c4452b / #e06a4f` | Botão assinar, hover e erro |
| `--sf-ok` | `#1f7a4c / #5cd697` | Mensagem de sucesso |

- **Instalação:** Incluir o CSS escopado via `<link rel="stylesheet">`, colar o HTML com `[data-pattern="site-footer"]` e carregar o script com `<script defer>`.
- **Adaptação visual:** Sobrescrever os tokens locais dentro de `[data-pattern="site-footer"]` (e `html.is-dark [data-pattern="site-footer"]`) sem alterar a lógica JS.
- **O que não remover:** `[data-pattern="site-footer"]`, `[data-sf-form]`, `[data-sf-email]`, `[data-sf-feedback]` e `<label>`.
- **O que substituir:** Nome da marca, colunas de links, direitos autorais e endpoint real de newsletter (quando houver backend).

---

## 8. Cuidados

- **Erros comuns:** Omitir `<label>` no campo de e-mail; deixar o formulário recarregar a página sem feedback.
- **Implementações incorretas:** Usar `alert()` para confirmar inscrição; criar rodapé sem hierarquia de cabeçalhos.
- **Comportamentos a preservar:** Altura reservada em `.sf-feedback` (`min-height: 1.2em`), foco no campo em caso de erro e empilhamento em `<= 720px`.
- **Limitações:** A inscrição é simulada offline sem envio de rede.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="site-footer"]`; obrigatórios `data-sf-form`, `data-sf-email`, `data-sf-feedback` e `<label>` associado.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Estados: neutro, sucesso (`.is-ok` em `[data-sf-feedback]`) e erro (`.is-err` + foco no input).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `submit` em `[data-sf-form]` valida o e-mail após `.trim()` e atualiza `[data-sf-feedback]` sem reload.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   Nenhuma propriedade de layout é animada; `.sf-feedback` reserva `min-height: 1.2em` para evitar CLS.
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   Componente não depende de animações; comportamento é idêntico e instantâneo em `prefers-reduced-motion: reduce`.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Tokens `--sf-bg`, `--sf-surface`, `--sf-ink`, `--sf-muted`, `--sf-accent` e `--sf-ok` com fallback claro e sobrescrita em `html.is-dark`.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<footer>`, `<form novalidate>`, `<label>`, `<input type="email">`, `role="status" aria-live="polite"` e devolução de foco ao campo inválido.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, `.sf-grid` vira 1 coluna e `.sf-form` passa para `flex-direction: column`, sem overflow em `390px`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Envio vazio ou com espaços cai em `.is-err`; envio válido limpa o input; links de demo não disparam navegação indesejada.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair `[data-pattern="site-footer"]` de `website/styles/w1-navegacao.css` e a IIFE `05. Site Footer` de `website/scripts/w1-navegacao.js`.
