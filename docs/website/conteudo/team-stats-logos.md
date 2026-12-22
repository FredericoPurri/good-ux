# Team, Statistics, Logo Wall & Client Showcases (`W2-07`)

- **ID:** `team-stats-logos`
- **Segmento:** Website (`website`)
- **Categoria:** Apresentação de Conteúdo (`conteudo`)
- **Demonstração ao vivo:** `website/conteudo.html#team-stats-logos`
- **Arquivos:** `website/styles/w2-conteudo.css` · `website/scripts/w2-conteudo.js`
- **Runtime:** 100% `file://` offline (sem requisições de rede, sem módulos ES, sem mídia externa)

---

## 1. Visão geral

- **O que é:** Blocos de prova institucional: faixa de estatísticas, grade de equipe com avatares SVG inline, parede de logos (estática e marquee pausável) e vitrine de clientes.
- **Quando usar:** Páginas institucionais, seções Sobre Nós e áreas de credibilidade comercial.
- **Quando evitar:** Não deixar o marquee rodando sem botão visível de pausa nem duplicar nomes de marcas para leitores de tela.

---

## 2. Anatomia e marcação

- **Hierarquia:** `[data-pattern="team-stats-logos"]` → `.ts-stage` → painéis `ts-team` (`dl.ts-stats` + `.ts-team-grid`), `ts-logos` (`.ts-logo-controls`, `[data-ts-logo-static]`, `[data-ts-logo-marquee]` → `[data-ts-marquee-track]`) e `ts-clients`.
- **Obrigatórios:** `data-ts-logo-mode`, `data-ts-logo-static`, `data-ts-logo-marquee`, `data-ts-marquee-track`, `data-ts-marquee-pause`, `data-ts-status`.
- **HTML mínimo:**

```html
<div data-pattern="team-stats-logos">
  <button type="button" data-ts-logo-mode="marquee" aria-pressed="false">Marquee contínuo</button>
  <button type="button" data-ts-marquee-pause aria-pressed="false" hidden>Pausar marquee</button>
  <div class="ts-marquee" data-ts-logo-marquee hidden><div class="ts-marquee-track" data-ts-marquee-track>...</div></div>
</div>
```

---

## 3. Comportamento

- **Funcionamento:** A IIFE alterna entre parede estática e marquee contínuo; no modo marquee exibe o botão de pausa que alterna `.is-paused` em `[data-ts-marquee-track]` e atualiza `[data-ts-status]`.
- **Estados:** Modo estático vs marquee (`hidden` nos contêineres); marquee em movimento vs pausado (`.is-paused` e `aria-pressed="true"`).
- **Eventos:** `click` em `[data-ts-logo-mode]` e `[data-ts-marquee-pause]`.

---

## 4. Aparência e tokens

- **Escopo CSS:** `[data-pattern="team-stats-logos"]` (variáveis locais com fallback; funciona sem `00-base.css`).
- **Tema claro:** `--ts-bg: #fffdf9`, `--ts-surface: #f7f3ec`, `--ts-ink: #1c1714`, `--ts-muted: #6e6258`, `--ts-accent: #c85236`.
- **Tema escuro (`html.is-dark`):** `html.is-dark` usa `--ts-bg: #1d1a17`, `--ts-surface: #26221e`, `--ts-ink: #f4efe8`, `--ts-accent: #e06a4f`; logos em `currentColor` adaptam-se automaticamente.

---

## 5. Movimento e performance

- **Animações:** `@keyframes ts-scroll` translada `translateX(0)` até `translateX(-50%)` em `18s linear infinite` dentro de contêiner `overflow: hidden` (0px de overflow na página).
- **Reduced motion:** CSS aplica `animation: none` em `.ts-marquee-track`; JS inicia `paused = true` quando `prefers-reduced-motion: reduce` está ativo.

---

## 6. Acessibilidade

- **Contrato ARIA e teclado:** `<dl>` para estatísticas, segunda metade dos itens do marquee marcada com `aria-hidden="true"` para evitar leitura duplicada, botão de pausa explícito (WCAG 2.2.2) e `[data-ts-status]`.

---

## 7. Responsividade

- **Mobile (`<= 720px` e `390px`):** Em `<= 720px`, métricas e parede de logos ajustam para 2 colunas e equipe/clientes para 1 coluna; marquee permanece confinado em `max-width: 100%; overflow: hidden`.

---

## 8. Casos de borda e extração

- **Casos de borda:** Trocar para modo estático oculta o botão de pausa; voltar ao marquee preserva o estado de pausa escolhido pelo usuário.
- **Extração mínima:** Extrair bloco `07. TEAM, STATISTICS, LOGO WALL & CLIENTS` de `website/styles/w2-conteudo.css` e IIFE `07. Team, Stats & Logo Wall` de `website/scripts/w2-conteudo.js`.

---

## 9. REPRODUCTION CONTRACT

1. **Qual é o seletor raiz de escopo e quais atributos `data-*` são obrigatórios no HTML para o script inicializar sem erro?**
   Seletor raiz `[data-pattern="team-stats-logos"]`; atributos obrigatórios: `data-ts-logo-mode`, `data-ts-logo-static`, `data-ts-logo-marquee`, `data-ts-marquee-track`, `data-ts-marquee-pause`, `data-ts-status`.
2. **Quais são todos os estados possíveis do componente e exatamente quais classes ou atributos (`.is-*`, `aria-*`, `hidden`) representam cada transição?**
   Modo estático vs marquee (`hidden` nos contêineres); marquee em movimento vs pausado (`.is-paused` e `aria-pressed="true"`).
3. **Qual é a sequência exata de eventos de entrada (ponteiro e teclado) e como cada um altera o estado atual?**
   `click` em `[data-ts-logo-mode]` e `[data-ts-marquee-pause]`.
4. **Quais propriedades visuais são animadas, com quais durações/curvas, e qual propriedade física ou de layout NÃO pode mudar (ex.: sem salto de layout / CLS)?**
   `@keyframes ts-scroll` translada `translateX(0)` até `translateX(-50%)` em `18s linear infinite` dentro de contêiner `overflow: hidden` (0px de overflow na página).
5. **O que o componente faz quando `prefers-reduced-motion: reduce` está ativo, tanto no CSS quanto no JavaScript?**
   CSS aplica `animation: none` em `.ts-marquee-track`; JS inicia `paused = true` quando `prefers-reduced-motion: reduce` está ativo.
6. **Como o componente se comporta nos temas claro e escuro (`html.is-dark`) e quais tokens locais com fallback controlam suas cores?**
   Claro: `--ts-bg: #fffdf9`, `--ts-surface: #f7f3ec`, `--ts-ink: #1c1714`, `--ts-muted: #6e6258`, `--ts-accent: #c85236`. Escuro: `html.is-dark` usa `--ts-bg: #1d1a17`, `--ts-surface: #26221e`, `--ts-ink: #f4efe8`, `--ts-accent: #e06a4f`; logos em `currentColor` adaptam-se automaticamente.
7. **Qual é o contrato completo de acessibilidade (semântica HTML, atributos ARIA atualizados dinamicamente, navegação por teclado, foco e anúncios para leitor de tela)?**
   `<dl>` para estatísticas, segunda metade dos itens do marquee marcada com `aria-hidden="true"` para evitar leitura duplicada, botão de pausa explícito (WCAG 2.2.2) e `[data-ts-status]`.
8. **Como o layout e a interação se adaptam em viewports mobile (`<= 720px`) e entrada touch sem gerar overflow horizontal ou perda de área clicável?**
   Em `<= 720px`, métricas e parede de logos ajustam para 2 colunas e equipe/clientes para 1 coluna; marquee permanece confinado em `max-width: 100%; overflow: hidden`.
9. **Quais casos de borda e interrupções (clique duplo, saída do ponteiro, Escape, clique fora, lista vazia ou redimensionamento) precisam ser tratados para não deixar estado órfão?**
   Trocar para modo estático oculta o botão de pausa; voltar ao marquee preserva o estado de pausa escolhido pelo usuário.
10. **Quais arquivos e trechos mínimos devem ser extraídos para reproduzir o componente em outra página 100% `file://`, e o que deve ser deixado de fora (capa/demo)?**
    Extrair bloco `07. TEAM, STATISTICS, LOGO WALL & CLIENTS` de `website/styles/w2-conteudo.css` e IIFE `07. Team, Stats & Logo Wall` de `website/scripts/w2-conteudo.js`.
