/*
    Applies the saved light/dark theme as early as possible (loaded in the <head>),
    so light-mode visitors do not see a dark flash while the page loads.
    The toggle itself lives in main.js.
    Author: Samuel Herman
*/
(function () {
    try {
        if (localStorage.getItem("theme") === "light") {
            document.documentElement.classList.add("light-mode");
        }
    } catch (e) {
        // Storage can be blocked by the browser; the site then stays in dark mode
    }
})();
