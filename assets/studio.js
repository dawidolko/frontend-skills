/*
 * The page /studio/. The design engine (design.js) runs here, in the browser; nothing is sent. The brief and the choices
 * live in the part of the address after the #, which a browser does not send either, so a copied link opens the same
 * result. Texts of the engine are written with textContent. The preview goes to a frame with its own policy.
 */
(function () {
  var box = document.querySelector("[data-studio]");
  var engine = window.frontendDesign;
  if (!box || !engine) return;
  var say = JSON.parse(document.getElementById("studio-strings").textContent);
  var one = function (selector) {
    return box.querySelector(selector);
  };
  var KINDS = ["style", "palette", "type"];
  var origin = window.location.origin;
  var brief = one("#studio-brief");
  var picks = one(".studio-picks");
  var frame = one("iframe");
  var names = one(".studio-names");
  var text = one(".studio-text pre code");
  var branded = one("[name=branded]");
  var colour = one("[name=brand]");
  var stack = one("[name=stack]");
  var live = document.getElementById("live-status");
  var state = { brief: "", pick: 0, file: "DESIGN.md", palette: "", type: "", style: "", theme: "light" };
  var ready = false;
  var three = [];
  var made = null;

  function fill(sentence, values) {
    return sentence.replace(/\{(\w+)\}/g, function (m, k) {
      return k in values ? values[k] : m;
    });
  }
  function el(name, cls, content) {
    var node = document.createElement(name);
    if (cls) node.className = cls;
    if (content) node.textContent = content;
    return node;
  }
  function button(cls, content, act) {
    var node = el("button", cls, content);
    node.type = "button";
    node.addEventListener("click", act);
    return node;
  }
  function press(list, chosen) {
    Array.prototype.forEach.call(list, function (b) {
      b.setAttribute("aria-pressed", String(b === chosen));
    });
  }
  function options(pick) {
    var o = {
      stack: stack.value,
      photos: function (id) {
        return window.location.origin + "/assets/studio/photos/" + id + ".avif";
      }
    };
    if (branded.checked) o.brand = colour.value;
    KINDS.forEach(function (k) {
      if (state[k] && !(k === "palette" && o.brand)) o[k] = state[k];
    });
    if (pick) o.pick = pick;
    return o;
  }

  function card(d, i) {
    var system = engine.designFiles(state.brief, options(d)).system;
    var c = system.hex[system.scheme];
    var node = button("pick", "", function () {
      state.pick = i;
      press(picks.children, node);
      show(true);
    });
    node.setAttribute("aria-pressed", String(i === state.pick));
    var strip = el("span", "pick-strip");
    [c.paper, c.surface, c.soft, c.accent, c.band, c.spark, c.ink].forEach(function (hex) {
      strip.appendChild(el("span")).style.background = hex;
    });
    var name = el("span", "pick-name", system.style.name);
    name.style.fontFamily = JSON.stringify(system.type.heading.family) + ", sans-serif";
    name.style.fontWeight = system.type.heading.weight;
    node.append(strip, name, el("span", "pick-text", system.palette.name + ", " + system.type.heading.family));
    return node;
  }

  function send() {
    if (ready && made) frame.contentWindow.postMessage({ html: made.files["preview.html"], theme: state.theme }, origin);
  }
  function theme(next) {
    state.theme = next;
    press(box.querySelectorAll("[data-frame-theme]"), one('[data-frame-theme="' + next + '"]'));
  }
  function command() {
    var words = state.brief.replace(/["`$\\!]+/g, " ").replace(/\s+/g, " ").trim();
    var args = ' "' + words + '" --style ' + made.system.style.id + " --type " + made.system.type.id;
    args += branded.checked ? ' --brand "' + colour.value + '"' : " --palette " + made.system.palette.id;
    return say.run + args + (stack.value === "css" ? "" : " --stack " + stack.value);
  }
  function file(node) {
    state.file = node.textContent;
    press(names.children, node);
    one("[data-name]").textContent = state.file;
    text.textContent = made.files[state.file];
    text.parentNode.scrollTop = 0;
  }
  function files() {
    names.replaceChildren();
    Object.keys(made.files).forEach(function (name) {
      var node = button("", name, function () {
        file(node);
      });
      names.appendChild(node);
      if (name === state.file) file(node);
    });
    if (!names.querySelector('[aria-pressed="true"]')) file(names.firstChild);
  }
  function why() {
    var system = made.system;
    var out = one(".studio-why dl");
    var here = document.documentElement.lang;
    var name = { style: system.style.name, palette: system.palette.name, type: system.type.name };
    var worst = system.checked.reduce(function (a, b) {
      return b.ratio / b.min < a.ratio / a.min ? b : a;
    });
    out.replaceChildren();
    system.reasons
      .map(function (r) {
        return [say.parts[r.part] || r.part, name[r.part], r.text, "en"];
      })
      .concat([[say.parts.contrast, "WCAG " + system.level, fill(say.contrast, { n: system.checked.length, ratio: worst.ratio.toFixed(2), min: worst.min }), here]])
      .forEach(function (row) {
        var group = el("div");
        var dt = el("dt", "", row[0]);
        dt.lang = here;
        var dd = el("dd");
        dd.lang = row[3];
        if (row[1]) dd.appendChild(el("strong", "", row[1]));
        dd.appendChild(document.createTextNode(row[2]));
        group.append(dt, dd);
        out.appendChild(group);
      });
    var said = [];
    if (system.reading.guessed) said.push(say.guessed);
    if (system.reading.unknown.length) said.push(fill(say.unknown, { words: Array.from(new Set(system.reading.unknown)).join(", ") }));
    var notes = one("[data-notes]");
    notes.textContent = said.join(" ");
    notes.hidden = !said.length;
  }
  function address() {
    var parts = ["brief=" + encodeURIComponent(state.brief)];
    if (state.pick) parts.push("pick=" + (state.pick + 1));
    KINDS.forEach(function (k) {
      if (state[k]) parts.push(k + "=" + encodeURIComponent(state[k]));
    });
    if (branded.checked) parts.push("brand=" + encodeURIComponent(colour.value));
    if (stack.value !== "css") parts.push("stack=" + stack.value);
    return "#" + parts.join("&");
  }

  function show(tell) {
    made = engine.designFiles(state.brief, options(three[state.pick]));
    theme(made.system.scheme);
    send();
    files();
    why();
    document.getElementById("studio-command").textContent = command();
    window.history.replaceState(null, "", address());
    if (tell && live) live.textContent = fill(say.shown, { style: made.system.style.name, palette: made.system.palette.name, type: made.system.type.name });
  }
  function free() {
    KINDS.forEach(function (k) {
      state[k] = "";
    });
  }
  function run(pick) {
    state.brief = brief.value.replace(/\s+/g, " ").trim().slice(0, 300) || brief.defaultValue;
    three = engine.directions(state.brief, options());
    state.pick = Math.min(pick || 0, three.length - 1);
    picks.replaceChildren.apply(picks, three.map(card));
    var held = KINDS.filter(function (k) {
      return state[k];
    });
    var fixed = one(".studio-fixed");
    fixed.hidden = !held.length;
    fixed.replaceChildren();
    if (held.length) {
      var told = held.map(function (k) {
        var item = engine.LIBRARY[k].find(function (x) {
          return x.id === state[k];
        });
        return fill(say.fixed[k], { name: item.name });
      });
      fixed.append(
        told.join(" ") + " ",
        button("link-button", say.free, function () {
          free();
          run(0);
          brief.focus();
        })
      );
    }
    show(true);
  }
  function open() {
    var hash = new URLSearchParams(window.location.hash.slice(1));
    if (hash.get("brief")) brief.value = hash.get("brief").slice(0, 300);
    KINDS.forEach(function (k) {
      var known = engine.LIBRARY[k].some(function (x) {
        return x.id === hash.get(k);
      });
      state[k] = known ? hash.get(k) : "";
    });
    branded.checked = /^#[0-9a-f]{6}$/i.test(hash.get("brand") || "");
    colour.disabled = !branded.checked;
    if (branded.checked) colour.value = hash.get("brand");
    stack.value = engine.STACKS.indexOf(hash.get("stack")) > 0 ? hash.get("stack") : "css";
    var n = Number(hash.get("pick"));
    run(n === 2 || n === 3 ? n - 1 : 0);
  }

  function save(name, parts, kind) {
    var link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(parts, { type: kind }));
    link.download = name;
    link.click();
    window.setTimeout(function () {
      URL.revokeObjectURL(link.href);
    }, 10000);
  }
  /* A zip file without compression: a header and the bytes for every file, then the list of them. */
  function zip(folder, all) {
    var table = Array.from({ length: 256 }, function (_, n) {
      for (var k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
      return n >>> 0;
    });
    var encoder = new TextEncoder();
    var out = [];
    var index = [];
    var at = 0;
    var numbers = function (list) {
      var bytes = [];
      list.forEach(function (pair) {
        for (var i = 0; i < pair[1]; i++) bytes.push((pair[0] >>> (8 * i)) & 255);
      });
      return new Uint8Array(bytes);
    };
    var now = new Date();
    var time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    var date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    Object.keys(all).forEach(function (name) {
      var path = encoder.encode(folder + "/" + name);
      var data = encoder.encode(all[name]);
      var crc = 0xffffffff;
      data.forEach(function (b) {
        crc = table[(crc ^ b) & 255] ^ (crc >>> 8);
      });
      crc = (crc ^ 0xffffffff) >>> 0;
      var common = [[20, 2], [0x800, 2], [0, 2], [time, 2], [date, 2], [crc, 4], [data.length, 4], [data.length, 4], [path.length, 2], [0, 2]];
      var head = numbers([[0x04034b50, 4]].concat(common));
      index.push(numbers([[0x02014b50, 4], [20, 2]].concat(common, [[0, 2], [0, 2], [0, 2], [0, 4], [at, 4]])), path);
      out.push(head, path, data);
      at += head.length + path.length + data.length;
    });
    var size = index.reduce(function (sum, part) {
      return sum + part.length;
    }, 0);
    var n = index.length / 2;
    return out.concat(index, [numbers([[0x06054b50, 4], [0, 2], [0, 2], [n, 2], [n, 2], [size, 4], [at, 4], [0, 2]])]);
  }
  function copy(node, value) {
    navigator.clipboard.writeText(value).then(
      function () {
        var label = node.querySelector("span");
        var before = node.getAttribute("data-label") || label.textContent;
        node.setAttribute("data-label", before);
        label.textContent = say.copied;
        if (live) live.textContent = say.copied;
        window.setTimeout(function () {
          label.textContent = before;
        }, 2000);
      },
      function () {
        if (live) live.textContent = say.copyFailed;
      }
    );
  }
  function on(selector, act) {
    box.querySelectorAll(selector).forEach(function (node) {
      node.addEventListener("click", function () {
        act(node);
      });
    });
  }

  one(".studio-form").addEventListener("submit", function (event) {
    event.preventDefault();
    run(0);
  });
  brief.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    run(0);
  });
  on("[data-brief]", function (node) {
    brief.value = node.getAttribute("data-brief");
    free();
    run(0);
  });
  on("[data-width]", function (node) {
    one(".studio-frame").classList.toggle("is-phone", node.getAttribute("data-width") === "phone");
    press(box.querySelectorAll("[data-width]"), node);
  });
  on("[data-frame-theme]", function (node) {
    theme(node.getAttribute("data-frame-theme"));
    if (ready) frame.contentWindow.postMessage({ theme: state.theme }, origin);
  });
  on("[data-copy-file]", function (node) {
    copy(node, made.files[state.file]);
  });
  on("[data-save]", function () {
    save(state.file, [made.files[state.file]], "text/plain");
  });
  on("[data-zip]", function () {
    save("design-system.zip", zip("design-system", made.files), "application/zip");
  });
  on("[data-share]", function (node) {
    copy(node, window.location.href);
  });
  branded.addEventListener("change", function () {
    colour.disabled = !branded.checked;
    run(0);
  });
  colour.addEventListener("change", function () {
    run(state.pick);
  });
  stack.addEventListener("change", function () {
    show(false);
  });
  window.addEventListener("message", function (event) {
    if (event.origin !== origin || event.source !== frame.contentWindow || !event.data.ready) return;
    ready = true;
    send();
  });
  window.addEventListener("hashchange", function () {
    open();
    document.querySelector("main h1").scrollIntoView();
    brief.focus({ preventScroll: true });
  });

  box.hidden = false;
  open();
  frame.src = "/studio/frame.html";
})();
