/*
 * The hero of the home page: walks the code through its five fixes. The states come ready from the build (the real
 * audit ran on each of them); this script only shows and hides lines, notes and the count. It plays once when the
 * code is in view, can be paused, replayed and stepped by hand, and never plays by itself when the visitor asks for
 * reduced motion or turned animations off in the accessibility panel.
 */
(function () {
  var box = document.querySelector("[data-hero]");
  if (!box) return;
  var root = document.documentElement;
  var rows = Array.prototype.slice.call(box.querySelectorAll(".rd-row"));
  var notes = Array.prototype.slice.call(box.querySelectorAll(".rd-note"));
  var count = box.querySelector(".rd-count");
  var counts = JSON.parse(box.getAttribute("data-counts"));
  var controls = box.querySelector(".rd-controls");
  var back = box.querySelector("[data-back]");
  var play = box.querySelector("[data-play]");
  var next = box.querySelector("[data-next]");
  var label = play.querySelector("span");
  var icons = play.querySelectorAll("svg");
  var last = notes.length - 1;
  var fixes = last - 1;
  var view = 0;
  var playing = false;
  var timers = [];
  var query = window.matchMedia("(prefers-reduced-motion: reduce)");

  function still() {
    return query.matches || root.classList.contains("a11yp-motion");
  }
  function num(row, name) {
    var v = row.getAttribute(name);
    return v === null ? null : Number(v);
  }
  function later(fn, ms) {
    timers.push(window.setTimeout(fn, ms));
  }
  function clear() {
    timers.forEach(window.clearTimeout);
    timers = [];
  }

  /* The code after `step` fixes; the lines the last fix wrote stay green while its note is on screen. */
  function code(step, fresh) {
    rows.forEach(function (row) {
      var into = num(row, "data-into");
      var out = num(row, "data-out");
      row.hidden = !((into === null || into <= step) && (out === null || out > step));
      row.classList.remove("is-out");
      row.classList.toggle("is-new", Boolean(fresh) && into === step);
    });
    count.textContent = counts[step];
    box.toggleAttribute("data-clean", step === fixes);
  }
  function note(i) {
    notes.forEach(function (n, k) {
      n.classList.toggle("is-on", k === i);
    });
    back.setAttribute("aria-disabled", String(i === 0));
    next.setAttribute("aria-disabled", String(i === last));
  }
  function strike(step) {
    rows.forEach(function (row) {
      if (num(row, "data-out") === step) row.classList.add("is-out");
    });
  }

  function show(i, moving) {
    clear();
    view = i;
    note(i);
    if (i === 0) code(0);
    else if (i === last) code(fixes);
    else if (!moving || still()) code(i, true);
    else {
      code(i - 1);
      later(function () {
        strike(i);
      }, playing ? 900 : 150);
      later(function () {
        code(i, true);
      }, playing ? 1500 : 600);
    }
    if (!playing) return;
    if (i === last) stop();
    else
      later(function () {
        show(i + 1, true);
      }, i === 0 ? 1600 : 3400);
  }

  function state() {
    label.textContent = play.getAttribute(playing ? "data-pause-label" : view === last ? "data-again-label" : "data-play-label");
    icons[0].style.display = playing ? "none" : "";
    icons[1].style.display = playing ? "" : "none";
  }
  function start() {
    playing = true;
    box.setAttribute("data-moving", "");
    show(view === last ? 0 : view, false);
    state();
  }
  function stop() {
    playing = false;
    if (view > 0 && view < last) {
      clear();
      code(view, true);
    } else clear();
    state();
  }
  function step(to) {
    if (to < 0 || to > last) return;
    if (playing) stop();
    box.setAttribute("data-moving", "");
    box.querySelector(".rd-notes").setAttribute("aria-live", "polite");
    show(to, to > view);
    state();
  }

  controls.hidden = false;
  state();
  note(0);
  back.addEventListener("click", function () {
    step(view - 1);
  });
  next.addEventListener("click", function () {
    step(view + 1);
  });
  play.addEventListener("click", function () {
    box.querySelector(".rd-notes").removeAttribute("aria-live");
    if (playing) stop();
    else start();
  });

  if ("IntersectionObserver" in window && !still()) {
    var seen = new IntersectionObserver(
      function (entries) {
        if (!entries[0].isIntersecting) return;
        seen.disconnect();
        if (view === 0 && !playing && !still()) start();
      },
      { threshold: 0.45 }
    );
    seen.observe(box.querySelector(".rd-code"));
  }
  new MutationObserver(function () {
    if (playing && still()) stop();
  }).observe(root, { attributes: true, attributeFilter: ["class"] });
})();
