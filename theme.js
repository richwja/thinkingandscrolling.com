// Theme chosen from the site's menu (2026-12-08): the app's four themes, applied to the
// page and to the phone on the home page. The choice is kept in this browser's storage
// and never sent anywhere. Without the script the site shows its default theme.
(function () {
  var root = document.documentElement, key = "scrolls-theme";
  try {
    var saved = localStorage.getItem(key);
    if (saved) root.dataset.theme = saved;
  } catch (e) {}
  root.classList.add("js");

  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll("[data-set-theme]");
    var colour = document.querySelector('meta[name="theme-color"]');
    function mark() {
      var current = root.dataset.theme || "obsidian";
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.setTheme === current)); });
      if (colour) colour.content = getComputedStyle(root).getPropertyValue("--bg").trim();
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        root.dataset.theme = b.dataset.setTheme;
        try { localStorage.setItem(key, b.dataset.setTheme); } catch (e) {}
        mark();
      });
    });
    mark();
  });
})();
