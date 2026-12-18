/* Vivendas do Sul: plantas interativas (abas + apartamentos clicáveis). Sem dependências. */
(function () {
  "use strict";
  var root = document.querySelector("[data-vsplan]");
  if (!root) return;

  var img = root.querySelector("#vs-plan-img");
  var cap = root.querySelector(".vs-stage figcaption");
  var card = root.querySelector(".vs-card");
  var tabs = [].slice.call(root.querySelectorAll(".vs-tabs button"));
  var hots = [].slice.call(root.querySelectorAll(".vs-hot"));
  var rows = [].slice.call(root.querySelectorAll(".vs-units button"));

  var TABS = [
    { src: "img/vivendas-planta-terreo.webp", w: 1354, h: 1161, hot: true,
      alt: "Planta baixa do Residencial Vivendas do Sul, com a garagem e os apartamentos 101, 102 e 103",
      cap: "Planta baixa: térreo e garagem, com os apartamentos 101, 102 e 103. Imagem meramente ilustrativa." },
    { src: "img/vivendas-planta-garten.webp", w: 802, h: 622, hot: false,
      alt: "Planta do apartamento Garten do Residencial Vivendas do Sul, com a área externa privativa",
      cap: "Apartamento Garten: unidades térreas 102 e 103, com área externa. Imagem meramente ilustrativa." },
    { src: "img/vivendas-planta-tipo.webp", w: 1536, h: 1024, hot: false,
      alt: "Planta da cobertura do Residencial Vivendas do Sul, com 2 dormitórios, sala e cozinha integradas",
      cap: "Cobertura de 2 dormitórios, com sala e cozinha integradas. Imagem meramente ilustrativa." }
  ];

  var UNITS = {
    "101": { k: "AP 101 · Térreo", a: "28,81", d: "1 dormitório (suíte), sala e cozinha integradas." },
    "102": { k: "AP 102 · Térreo · Garten", a: "36,38", d: "1 dormitório (suíte), sala e cozinha integradas e Garten privativo." },
    "103": { k: "AP 103 · Térreo · Garten", a: "29,35", d: "1 dormitório, sala e cozinha integradas e Garten privativo." },
    "cob": { k: "Cobertura · Último pavimento", a: "60,43", d: "2 dormitórios, sala e cozinha integradas." }
  };
  var GARTEN = { k: "Apartamento Garten · AP 102 e AP 103", a: "29,35 e 36,38", d: "Unidades térreas com área externa privativa: AP 103 com 29,35 m² e AP 102 com 36,38 m²." };

  var tab = 0, unit = "102";

  function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function renderCard(u) {
    card.innerHTML = '<p class="k">' + esc(u.k) + '</p><p class="a">' + esc(u.a) + "<small>m²</small></p><p class=\"d\">" + esc(u.d) + "</p>";
  }

  function render() {
    var t = TABS[tab];
    if (img.getAttribute("src") !== t.src) {
      img.src = t.src; img.width = t.w; img.height = t.h;
    }
    img.alt = t.alt;
    cap.textContent = t.cap;
    tabs.forEach(function (b, i) { b.setAttribute("aria-selected", i === tab ? "true" : "false"); });
    hots.forEach(function (h) {
      h.hidden = !t.hot;
      h.classList.toggle("on", t.hot && h.getAttribute("data-unit") === unit);
      h.setAttribute("aria-pressed", h.classList.contains("on") ? "true" : "false");
    });
    rows.forEach(function (r) {
      var u = r.getAttribute("data-unit");
      var on = (tab === 1) ? (u === "102" || u === "103") : (tab === 2 ? u === "cob" : u === unit);
      r.classList.toggle("on", on);
    });
    renderCard(tab === 1 ? GARTEN : UNITS[tab === 2 ? "cob" : unit]);
  }

  tabs.forEach(function (b, i) {
    b.addEventListener("click", function () { tab = i; if (i === 0 && !UNITS[unit]) unit = "102"; render(); });
  });
  function pick(u) {
    unit = u;
    tab = u === "cob" ? 2 : 0;
    render();
  }
  hots.forEach(function (h) { h.addEventListener("click", function () { pick(h.getAttribute("data-unit")); }); });
  rows.forEach(function (r) { r.addEventListener("click", function () { pick(r.getAttribute("data-unit")); }); });

  render();
})();
