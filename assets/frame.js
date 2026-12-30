/*
 * The document inside the Studio's preview. It takes the HTML of a preview from the page around it (same origin only),
 * keeps its styles and its body, drops every script and link of it, and wires the few controls itself.
 */
(function () {
  if (window.parent === window) return;
  var root = document.documentElement;
  function show(html) {
    var next = new DOMParser().parseFromString(html, "text/html");
    next.querySelectorAll("script, link, .strip").forEach(function (node) {
      node.remove();
    });
    document.querySelectorAll("head style").forEach(function (node) {
      node.remove();
    });
    next.querySelectorAll("head style").forEach(function (node) {
      var style = document.createElement("style");
      style.textContent = node.textContent;
      document.head.appendChild(style);
    });
    document.title = next.title;
    document.body.replaceWith(document.adoptNode(next.body));
    window.scrollTo(0, 0);
    document.querySelectorAll("[data-open]").forEach(function (button) {
      button.addEventListener("click", function () {
        document.getElementById(button.getAttribute("data-open")).showModal();
      });
    });
    document.querySelectorAll("form:not([method])").forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
      });
    });
  }
  window.addEventListener("message", function (event) {
    if (event.origin !== window.location.origin || event.source !== window.parent) return;
    if (event.data.theme) root.setAttribute("data-theme", event.data.theme);
    if (typeof event.data.html === "string") show(event.data.html);
  });
  window.parent.postMessage({ ready: true }, window.location.origin);
})();
