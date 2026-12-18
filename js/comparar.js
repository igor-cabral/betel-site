/* Comparativo da home: o visitante escolhe quais características quer ver. */
(function () {
  var box = document.querySelector("#comparar .compare");
  if (!box) return;
  var rows = Array.prototype.slice.call(box.querySelectorAll("tbody tr"));
  var names = rows.map(function (r) { return r.querySelector("th").textContent.trim(); });
  var start = { "Bairro": 1, "Dormitórios": 1, "Metragem": 1, "Previsão de entrega": 1 };
  var on = names.map(function (n) { return !!start[n]; });

  var bar = document.createElement("div");
  bar.className = "cmp-pick";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Escolha o que comparar");
  var lab = document.createElement("p");
  lab.className = "cmp-lab"; lab.textContent = "O que você quer comparar?";
  var chips = document.createElement("div"); chips.className = "cmp-chips";
  var btns = names.map(function (n, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "cmp-chip"; b.textContent = n;
    b.addEventListener("click", function () { on[i] = !on[i]; render(); });
    chips.appendChild(b); return b;
  });
  function act(txt, fn) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "cmp-act"; b.textContent = txt;
    b.addEventListener("click", fn); return b;
  }
  var tools = document.createElement("div"); tools.className = "cmp-tools";
  tools.appendChild(act("Selecionar tudo", function () { on = on.map(function () { return true; }); render(); }));
  tools.appendChild(act("Limpar", function () { on = on.map(function () { return false; }); render(); }));
  var empty = document.createElement("p");
  empty.className = "cmp-empty"; empty.textContent = "Escolha ao menos uma característica acima para comparar os projetos.";
  var head = document.createElement("div"); head.className = "cmp-head"; head.appendChild(lab); head.appendChild(tools);
  bar.appendChild(head); bar.appendChild(chips);
  box.parentNode.insertBefore(bar, box);
  box.parentNode.insertBefore(empty, box);

  function render() {
    var n = 0;
    rows.forEach(function (r, i) { r.hidden = !on[i]; if (on[i]) n++; });
    btns.forEach(function (b, i) { b.setAttribute("aria-pressed", on[i] ? "true" : "false"); });
    box.hidden = n === 0; empty.hidden = n !== 0;
  }
  render();
})();
