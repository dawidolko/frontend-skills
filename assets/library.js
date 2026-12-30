/*
 * The galleries of the design library: the filter over the cards, and the copy buttons, whose text is either in the
 * button or, for a colour system, made here as CSS custom properties for the light and the dark theme.
 */
(function () {
  var live = document.getElementById("live-status");
  var data = document.getElementById("library-data");
  var library = data ? JSON.parse(data.textContent) : null;

  function css(id) {
    var p = library.palettes[id];
    var block = function (theme, pad) {
      return library.roles
        .map(function (role, i) {
          return pad + "--" + role + ": " + p[theme][i] + ";";
        })
        .join("\n");
    };
    return (
      "/* " + p.name + ", palette/" + id + " of frontend-skills */\n:root {\n  color-scheme: light dark;\n" + block("light", "  ") +
      "\n}\n\n@media (prefers-color-scheme: dark) {\n  :root {\n" + block("dark", "    ") + "\n  }\n}\n"
    );
  }
  function el(name, content, scope) {
    var node = document.createElement(name);
    if (content) node.textContent = content;
    if (scope) node.scope = scope;
    return node;
  }
  document.querySelectorAll("[data-roles]").forEach(function (box) {
    box.hidden = false;
    box.addEventListener("toggle", function () {
      if (!box.open || box.querySelector("table")) return;
      var p = library.palettes[box.getAttribute("data-roles")];
      var table = el("table");
      var head = table.createTHead().insertRow();
      library.heads.forEach(function (label) {
        head.appendChild(el("th", label, "col"));
      });
      var body = table.createTBody();
      library.roles.forEach(function (role, i) {
        var row = body.insertRow();
        row.appendChild(el("th", "", "row")).appendChild(el("code", role));
        ["light", "dark"].forEach(function (theme) {
          var cell = row.insertCell();
          cell.appendChild(el("i")).style.background = p[theme][i];
          cell.appendChild(el("code", p[theme][i]));
        });
      });
      box.appendChild(table);
    });
  });
  document.querySelectorAll("[data-copy-value], [data-copy-palette]").forEach(function (button) {
    button.hidden = false;
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-copy-palette");
      navigator.clipboard.writeText(id ? css(id) : button.getAttribute("data-copy-value")).then(
        function () {
          var label = button.querySelector("span");
          var before = button.getAttribute("data-label") || label.textContent;
          button.setAttribute("data-label", before);
          button.setAttribute("data-state", "done");
          label.textContent = button.getAttribute("data-done");
          if (live) live.textContent = button.getAttribute("data-done");
          window.setTimeout(function () {
            label.textContent = before;
            button.removeAttribute("data-state");
          }, 2000);
        },
        function () {
          if (live) live.textContent = button.getAttribute("data-fail");
        }
      );
    });
  });

  document.querySelectorAll("[data-filter]").forEach(function (box) {
    var input = box.querySelector("input");
    var note = box.querySelector("[data-shown]");
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-words]"));
    box.hidden = false;
    input.addEventListener("input", function () {
      var wanted = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      var shown = 0;
      items.forEach(function (item) {
        var words = item.getAttribute("data-words");
        item.hidden = !wanted.every(function (w) {
          return words.indexOf(w) !== -1;
        });
        if (!item.hidden) shown++;
      });
      document.querySelectorAll('main section[aria-labelledby^="lib-"]').forEach(function (section) {
        section.hidden = !section.querySelector("[data-words]:not([hidden])");
      });
      note.textContent = wanted.length ? note.getAttribute("data-shown").replace("{n}", shown).replace("{all}", items.length) : "";
    });
  });
})();
