/*
    Runs in the <head>, before the page is drawn:
    1. Applies the saved light/dark theme, so light-mode visitors do not see a dark flash.
    2. Decides whether the logo intro will play (first visit to the site in this tab,
       not a reload, back/forward or an internal link) and, if so, marks the page with
       the "logo-intro" class so the intro covers the page from the very first frame.
       logo.js starts and ends the intro.
    The toggle itself lives in main.js.
    Author: Samuel Herman
*/
(function () {
    var root = document.documentElement;

    try {
        if (localStorage.getItem("theme") === "light") {
            root.classList.add("light-mode");
        }
    } catch (e) {
        // Storage can be blocked by the browser; the site then stays in dark mode
    }

    var playIntro = false;
    try {
        var entries = performance.getEntriesByType("navigation");
        if (entries.length > 0) {
            var internalLink = null;
            try {
                internalLink = sessionStorage.getItem("internalLink");
            } catch (e) {
                // Storage blocked: treat it as a first visit
            }
            playIntro = entries[0].type === "navigate" && !internalLink;
        } else {
            // Old browsers without navigation timing: play it
            playIntro = true;
        }
    } catch (e) {
        playIntro = false;
    }

    if (playIntro) {
        root.classList.add("logo-intro");
        // Safety net: never leave the intro covering the page if logo.js fails to load
        setTimeout(function () {
            root.classList.remove("logo-intro", "logo-go");
        }, 10000);
    }
})();
