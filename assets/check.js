/*
 * The page /check/: an editor whose ruler gutter marks the lines with findings, and the list of findings. The audit
 * runs in a Web Worker on this device, so typing never waits for it and nothing is sent; a run that takes longer than
 * ten seconds is stopped. Text from the engine is written with textContent, never as HTML.
 */
(function () {
  var box = document.querySelector("[data-check]");
  if (!box || !("Worker" in window)) return;
  var say = JSON.parse(document.getElementById("check-strings").textContent);
  var area = box.querySelector("textarea");
  var kind = box.querySelector("select");
  var lines = box.querySelector(".editor-lines");
  var gutter = box.querySelector(".editor-gutter");
  var sum = box.querySelector(".check-sum");
  var ran = box.querySelector(".check-ran");
  var list = box.querySelector(".findings");
  var copy = box.querySelector("[data-copy-findings]");
  var live = document.getElementById("live-status");
  var worker = null;
  var job = 0;
  var typing = 0;
  var limit = 0;
  var found = [];
  var have = 0;
  var version = "";
  var plural = new Intl.PluralRules(root().lang);
  var LIMIT = 200000;

  function root() {
    return document.documentElement;
  }
  function fill(text, values) {
    return text.replace(/\{(\w+)\}/g, function (m, k) {
      return k in values ? values[k] : m;
    });
  }
  function count(forms, n) {
    var f = plural.select(n);
    return fill(forms[f] || forms.other, { n: n });
  }
  function el(name, cls, text) {
    var node = document.createElement(name);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  /* Rule texts mark code with backticks. */
  function rich(node, text) {
    String(text)
      .split("`")
      .forEach(function (part, i) {
        if (part) node.appendChild(i % 2 ? el("code", "", part) : document.createTextNode(part));
      });
    return node;
  }

  function numbers() {
    var total = Math.min(area.value.split("\n").length, 20000);
    if (total > have) {
      var more = document.createDocumentFragment();
      while (have < total) more.appendChild(el("li", "", String(++have)));
      lines.appendChild(more);
    } else if (total < have) {
      Array.prototype.slice.call(lines.children, total).forEach(function (li) {
        li.remove();
      });
      have = total;
    }
    follow();
  }
  function follow() {
    gutter.scrollTop = area.scrollTop;
  }
  function mark() {
    Array.prototype.forEach.call(lines.children, function (li) {
      li.classList.remove("has-finding");
    });
    found.forEach(function (f) {
      var li = lines.children[f.line - 1];
      if (li) li.classList.add("has-finding");
    });
  }
  function jump(line) {
    var parts = area.value.split("\n");
    var from = parts.slice(0, line - 1).join("\n").length + (line > 1 ? 1 : 0);
    area.focus();
    area.setSelectionRange(from, from + (parts[line - 1] || "").length);
    var height = parseFloat(getComputedStyle(area).lineHeight);
    area.scrollTop = Math.max(0, (line - 4) * height);
    area.scrollLeft = 0;
    follow();
  }

  function message(text) {
    found = [];
    mark();
    sum.textContent = text;
    sum.classList.remove("is-clean");
    ran.textContent = "";
    list.replaceChildren();
    list.hidden = true;
    copy.hidden = true;
  }
  function render(result) {
    found = result.findings;
    mark();
    var text = found.length ? count(say.problems, found.length) : say.clean;
    sum.textContent = text;
    sum.classList.toggle("is-clean", !found.length);
    ran.textContent = fill(say.ran, { ran: result.ran, project: result.needProject });
    list.replaceChildren();
    found.forEach(function (f) {
      var li = el("li");
      var head = el("p", "finding-head");
      var line = el("button", "finding-line", fill(say.line, { n: f.line }));
      line.type = "button";
      line.addEventListener("click", function () {
        jump(f.line);
      });
      var link = el("a", "", f.id);
      link.href = say.rules + f.id + "/";
      head.append(line, el("span", "sev sev-" + f.severity, say.severity[f.severity]), link);
      li.append(head, rich(el("p"), f.message));
      if (f.fix) li.append(rich(el("p", "finding-fix"), say.fix + " " + f.fix));
      list.appendChild(li);
    });
    list.hidden = !found.length;
    copy.hidden = !found.length;
    if (live) live.textContent = text;
  }

  function begin() {
    worker = new Worker(box.getAttribute("data-worker"));
    worker.onmessage = function (event) {
      if (event.data.ready) {
        version = event.data.version;
        return;
      }
      if (event.data.id !== job) return;
      window.clearTimeout(limit);
      render(event.data.result);
    };
    worker.onerror = function () {
      window.clearTimeout(limit);
      worker.terminate();
      worker = null;
      message(say.failed);
    };
  }
  function run() {
    var text = area.value;
    job++;
    if (!text.trim()) return message(say.empty);
    if (text.length > LIMIT) return message(say.large);
    if (!worker) begin();
    window.clearTimeout(limit);
    limit = window.setTimeout(function () {
      if (worker) worker.terminate();
      worker = null;
      message(say.failed);
    }, 10000);
    worker.postMessage({ id: job, text: text, kind: kind.value });
  }
  function changed() {
    numbers();
    window.clearTimeout(typing);
    typing = window.setTimeout(run, 450);
  }

  area.addEventListener("input", changed);
  area.addEventListener("scroll", follow, { passive: true });
  kind.addEventListener("change", run);
  box.querySelectorAll("[data-sample]").forEach(function (button) {
    button.addEventListener("click", function () {
      var sample = say.samples[button.getAttribute("data-sample")];
      kind.value = sample.kind;
      area.value = sample.code;
      area.scrollTop = 0;
      numbers();
      run();
    });
  });
  box.querySelector("[data-clear]").addEventListener("click", function () {
    area.value = "";
    numbers();
    run();
    area.focus();
  });
  copy.addEventListener("click", function () {
    var text =
      "Fix these front-end problems, found by frontend-skills " + version + ":\n" +
      found
        .map(function (f) {
          return "- line " + f.line + ", " + f.id + " (" + f.severity + "): " + f.message + (f.fix ? " Fix: " + f.fix : "");
        })
        .join("\n") +
      "\nThe reason and the source of a rule: npx github:dawidolko/frontend-skills explain <rule id>\n";
    navigator.clipboard.writeText(text).then(
      function () {
        if (live) live.textContent = say.copied;
        copy.querySelector("span").textContent = say.copied;
        window.setTimeout(function () {
          copy.querySelector("span").textContent = say.copy;
        }, 2000);
      },
      function () {
        if (live) live.textContent = say.copyFailed;
      }
    );
  });

  box.hidden = false;
  numbers();
  run();
})();
