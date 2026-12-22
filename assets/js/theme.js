// Runs in <head> so the right theme is set before first paint.
(function () {
  var root = document.documentElement;
  var system = window.matchMedia("(prefers-color-scheme: dark)");
  function saved() { try { return localStorage.getItem("theme"); } catch (e) { return null; } }
  function apply() { root.dataset.theme = saved() || (system.matches ? "dark" : "light"); }
  apply();
  system.addEventListener("change", apply);
  window.toggleTheme = function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (e) {}
    root.dataset.theme = next;
  };
})();
