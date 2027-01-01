/*
 * On the home page, in the Studio and in the library the round support and accessibility buttons float over the controls of the
 * first screen. This moves them beside the heading, or beside the command on the home page, where nothing lies under them.
 */
window.addEventListener("load", function () {
  var head = document.querySelector(".tool-head, .hero-start");
  document.querySelectorAll(".supb, .a11yp").forEach(function (button) {
    head.appendChild(button);
  });
});
