/*
 * The first screen of the home page. The picture of the first example is in the HTML; when the page has loaded and the
 * browser is idle, this fetches the design engine and puts the live page over the picture. A brief sent earlier than that
 * fetches it at once. The page is laid out 1280 pixels wide and made smaller to fit, or as wide as the screen on a phone.
 * Nothing is sent: the engine runs here, and the frame has its own policy.
 */
(function () {
  var box = document.querySelector("[data-ask]");
  var form = document.querySelector(".ask");
  if (!box || !form) return;
  var brief = document.getElementById("ask-brief");
  var stage = box.querySelector(".ask-stage");
  var picks = Array.from(box.querySelectorAll("[data-pick]"));
  var link = form.querySelector("[data-studio-link]");
  var live = document.getElementById("live-status");
  var origin = window.location.origin;
  var first = brief.defaultValue;
  var state = { brief: first, pick: 0 };
  var three = [];
  var made = null;
  var frame = null;
  var ready = false;
  var loading = null;

  function engine() {
    loading = loading || new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = box.getAttribute("data-engine");
      script.onload = function () {
        resolve(window.frontendDesign);
      };
      script.onerror = reject;
      document.head.appendChild(script);
    });
    return loading;
  }
  function fit() {
    if (!frame) return;
    var width = stage.clientWidth;
    var wide = width < 480 ? width : 1280;
    frame.style.width = wide + "px";
    frame.style.height = (stage.clientHeight * wide) / width + "px";
    frame.style.transform = "scale(" + width / wide + ")";
  }
  function send() {
    if (!ready || !made) return;
    frame.contentWindow.postMessage({ html: made.files["preview.html"], theme: made.system.scheme }, origin);
    window.setTimeout(function () {
      stage.classList.add("is-live");
    }, 350);
  }
  function open() {
    if (frame) return;
    frame = document.createElement("iframe");
    frame.title = box.getAttribute("data-frame");
    frame.src = "/studio/frame.html";
    stage.appendChild(frame);
    fit();
    new ResizeObserver(fit).observe(stage);
  }
  function photos(id) {
    return origin + "/assets/studio/photos/" + id + ".avif";
  }
  function paint(d, i) {
    var system = window.frontendDesign.designFiles(state.brief, { stack: "css", pick: d }).system;
    var colours = system.hex[system.scheme];
    picks[i].querySelectorAll("[data-role]").forEach(function (part) {
      part.setAttribute("fill", colours[part.getAttribute("data-role")]);
    });
    picks[i].querySelector("strong").textContent = system.style.name;
    picks[i].querySelector("span").textContent = system.palette.name;
  }
  function show(tell) {
    made = window.frontendDesign.designFiles(state.brief, { stack: "css", pick: three[state.pick], photos: photos });
    picks.forEach(function (node, i) {
      node.setAttribute("aria-pressed", String(i === state.pick));
    });
    link.href = link.pathname + "#brief=" + encodeURIComponent(state.brief) + (state.pick ? "&pick=" + (state.pick + 1) : "");
    open();
    send();
    if (!tell || !live) return;
    var names = { style: made.system.style.name, palette: made.system.palette.name, type: made.system.type.name };
    live.textContent = box.getAttribute("data-shown").replace(/\{(\w+)\}/g, function (m, k) {
      return names[k] || m;
    });
  }
  function run(tell) {
    return engine().then(function (design) {
      three = design.directions(state.brief, { stack: "css" });
      three.forEach(paint);
      show(tell);
    });
  }
  function make() {
    state = { brief: brief.value.replace(/\s+/g, " ").trim().slice(0, 300) || first, pick: 0 };
    run(true).then(
      function () {
        var top = box.getBoundingClientRect().top;
        if (top > window.innerHeight * 0.6) box.scrollIntoView({ block: "start" });
      },
      function () {
        window.location.href = link.pathname + "#brief=" + encodeURIComponent(state.brief);
      }
    );
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    make();
  });
  brief.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    make();
  });
  form.querySelectorAll("[data-brief]").forEach(function (node) {
    node.addEventListener("click", function () {
      brief.value = node.getAttribute("data-brief");
      make();
    });
  });
  picks.forEach(function (node, i) {
    node.addEventListener("click", function () {
      var had = three.length;
      state.pick = i;
      if (had) show(true);
      else run(true);
    });
  });
  window.addEventListener("message", function (event) {
    if (!frame || event.origin !== origin || event.source !== frame.contentWindow || !event.data.ready) return;
    ready = true;
    send();
  });

  function later() {
    var idle = window.requestIdleCallback || function (act) { window.setTimeout(act, 200); };
    var seen = new IntersectionObserver(
      function (list) {
        if (!list.some(function (e) { return e.isIntersecting; })) return;
        seen.disconnect();
        idle(function () {
          if (!loading) run(false).catch(function () {});
        });
      },
      { rootMargin: "200px" }
    );
    seen.observe(stage);
  }
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later);
})();
