(function () {
  var key = "jg-theme";
  function apply(theme) {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    var button = document.querySelector("[data-theme-toggle]");
    if (button) {
      var en = document.documentElement.lang === "en";
      button.textContent = theme === "dark" ? (en ? "Light" : "Hell") : (en ? "Dark" : "Dunkel");
      button.setAttribute("aria-label", theme === "dark" ? "Hellen Modus einschalten" : "Dunklen Modus einschalten");
    }
    try { localStorage.setItem(key, theme); } catch (e) {}
  }
  document.addEventListener("click", function (event) {
    if (!event.target.closest("[data-theme-toggle]")) return;
    apply(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
  var saved = "light";
  try { saved = localStorage.getItem(key) || "light"; } catch (e) {}
  apply(saved === "dark" ? "dark" : "light");
})();
