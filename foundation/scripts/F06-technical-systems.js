/* ============================================================
   F06 · Tokens, Z-index, Motion & Acessibilidade (technical-systems) — etapa 6: Técnico
   Não copiar: durações, camadas e foco iniciais são os do Ateliê; ajuste para o seu projeto.
   HTML: foundation/index.html#technical-systems (trecho INÍCIO/FIM F06)
   CSS:  foundation/styles/F06-technical-systems.css
   Escopo: [data-pattern="technical-systems"] · 100% file:// (sem módulos, sem fetch)
   Comum: foundation/scripts/00-state.js, 00-kit.js, 00-form.js, 00-preview.js

   O QUE FAZ
   - Durações (rápida, padrão, lenta) e curva de movimento; tamanho e traço de ícone.
   - Em "Mais ajustes": camadas z-index, anel de foco e movimento reduzido.
   - Exemplos na própria etapa: botão "Ver movimento" anima com a duração e a curva escolhidas;
     pilha de camadas mostra os z-index; amostra de foco mostra o anel; ícone mostra tamanho e traço.
   ============================================================ */
(function () {
  "use strict";
  var F = window.AtelierFoundation;
  if (!F || !F.form) return;
  var C = F.form, E = C.el;
  var demo = null;

  function renderDemo() {
    if (!demo) return;
    var t = F.data().tech;
    var dot = demo.querySelector("[data-f06-dot]");
    dot.style.transitionDuration = t.durBase + "ms";
    dot.style.transitionTimingFunction = t.ease;
    demo.querySelector("[data-f06-motion-info]").textContent = "rápida " + t.durFast + " ms · padrão " + t.durBase + " ms · lenta " + t.durSlow + " ms";
    var icon = demo.querySelector("[data-f06-icon]");
    icon.style.width = t.iconSize + "px";
    icon.style.height = t.iconSize + "px";
    icon.style.strokeWidth = t.iconStroke;
    demo.querySelector("[data-f06-icon-info]").textContent = t.iconSize + " px · traço " + F.fmt(t.iconStroke, 2);
    var focus = demo.querySelector("[data-f06-focus]");
    focus.style.outline = t.focusWidth + "px solid var(--terracotta)";
    focus.style.outlineOffset = t.focusOffset + "px";
    demo.querySelector("[data-f06-focus-info]").textContent = t.focusWidth + " px, afastado " + t.focusOffset + " px";
    var layers = [["base", t.zBase], ["cabeçalho", t.zSticky], ["menu", t.zDropdown], ["véu", t.zOverlay], ["modal", t.zModal], ["aviso", t.zToast]];
    var ul = demo.querySelector("[data-f06-layers]");
    while (ul.firstChild) ul.removeChild(ul.firstChild);
    layers.forEach(function (l, i) {
      var li = E("li", { class: "f06-layer" });
      li.style.marginLeft = i * 10 + "px";
      li.appendChild(E("span", { text: l[0] }));
      li.appendChild(E("code", { text: String(l[1]) }));
      ul.appendChild(li);
    });
    demo.querySelector("[data-f06-reduce-info]").textContent = t.reducedMotion === "desligar" ? "Movimento sempre desligado." : "Movimento desligado quando o sistema pede.";
  }

  C.register("technical-systems", {
    paths: ["tech"],
    build: function (mount) {
      mount.appendChild(C.grid([
        C.number({ label: "Duração rápida (hover)", path: "tech.durFast", min: 0, max: 600, step: 20, unit: "ms", digits: 0 }),
        C.number({ label: "Duração padrão", path: "tech.durBase", min: 0, max: 1200, step: 20, unit: "ms", digits: 0 }),
        C.number({ label: "Duração lenta", path: "tech.durSlow", min: 0, max: 2000, step: 20, unit: "ms", digits: 0 }),
        C.select({ label: "Curva de movimento", path: "tech.ease", options: F.EASES }),
        C.number({ label: "Tamanho do ícone", path: "tech.iconSize", min: 12, max: 48, step: 2, unit: "px", digits: 0 }),
        C.number({ label: "Traço do ícone", path: "tech.iconStroke", min: 0.5, max: 4, step: 0.25, unit: "px" })
      ]));
      demo = E("div", { class: "f06-demo" });
      var motion = E("div", { class: "f06-demo__block" }, [E("h3", { class: "fdc-subtitle", text: "Movimento" })]);
      var track = E("div", { class: "f06-track" }, [E("span", { class: "f06-dot", "data-f06-dot": "" })]);
      var play = E("button", { type: "button", class: "fdc-btn", text: "Ver movimento" });
      play.addEventListener("click", function () { track.classList.toggle("is-end"); });
      motion.appendChild(track);
      motion.appendChild(play);
      motion.appendChild(E("p", { class: "fdc-hint", "data-f06-motion-info": "" }));
      var iconB = E("div", { class: "f06-demo__block" }, [E("h3", { class: "fdc-subtitle", text: "Ícone" })]);
      var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("data-f06-icon", "");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("class", "f06-icon");
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z");
      svg.appendChild(path);
      iconB.appendChild(svg);
      iconB.appendChild(E("p", { class: "fdc-hint", "data-f06-icon-info": "" }));
      var focusB = E("div", { class: "f06-demo__block" }, [E("h3", { class: "fdc-subtitle", text: "Anel de foco" })]);
      focusB.appendChild(E("span", { class: "f06-focus", "data-f06-focus": "", text: "Botão em foco" }));
      focusB.appendChild(E("p", { class: "fdc-hint", "data-f06-focus-info": "" }));
      focusB.appendChild(E("p", { class: "fdc-hint", "data-f06-reduce-info": "" }));
      var layersB = E("div", { class: "f06-demo__block" }, [E("h3", { class: "fdc-subtitle", text: "Camadas (z-index)" })]);
      layersB.appendChild(E("ul", { class: "f06-layers", "data-f06-layers": "" }));
      [motion, iconB, focusB, layersB].forEach(function (b) { demo.appendChild(b); });
      mount.appendChild(demo);
      mount.appendChild(C.more([
        C.number({ label: "Camada base", path: "tech.zBase", min: 0, max: 10, step: 1, digits: 0 }),
        C.number({ label: "Cabeçalho fixo", path: "tech.zSticky", min: 1, max: 2000, step: 10, digits: 0 }),
        C.number({ label: "Menu suspenso", path: "tech.zDropdown", min: 1, max: 2000, step: 10, digits: 0 }),
        C.number({ label: "Véu", path: "tech.zOverlay", min: 1, max: 2000, step: 10, digits: 0 }),
        C.number({ label: "Modal", path: "tech.zModal", min: 1, max: 2000, step: 10, digits: 0 }),
        C.number({ label: "Aviso flutuante", path: "tech.zToast", min: 1, max: 2000, step: 10, digits: 0 }),
        C.number({ label: "Espessura do anel de foco", path: "tech.focusWidth", min: 1, max: 6, step: 1, unit: "px", digits: 0 }),
        C.number({ label: "Afastamento do anel de foco", path: "tech.focusOffset", min: 0, max: 10, step: 1, unit: "px", digits: 0 }),
        C.segmented({ label: "Movimento reduzido", path: "tech.reducedMotion", options: [{ value: "respeitar", label: "Seguir o sistema" }, { value: "desligar", label: "Sempre sem movimento" }] })
      ], "Mais ajustes: camadas, foco e movimento reduzido"));
    },
    refresh: renderDemo
  });
})();
