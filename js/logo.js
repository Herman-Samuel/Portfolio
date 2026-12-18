/*
    This combined with the CSS animates the logo coming in one piece at a time,
    then spins it off screen. This only happens on initial site load.
    It does not animate on reload, back/forward, or navigating within site
    (if you want to see the animation play again, click the url, then press enter)

    theme.js (in the <head>) decides whether the intro plays and adds the "logo-intro"
    class to <html>, so the intro covers the page from the first frame. This file starts
    it once the page has loaded and the tab is visible, then clears it when it ends.
    Author: Samuel Herman
    Date: 1 June 2025
*/

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const links = document.querySelectorAll(".link");
    const logoWrapper = document.querySelector(".logo-wrapper");

    // Function to set the flag for internal link
    const setInternalLinkFlag = () => {
        try {
            sessionStorage.setItem('internalLink', 'true');
        } catch (e) {
            // Storage blocked: the intro may replay on the next page, which is harmless
        }
    }

    links.forEach(link => {
        if (link) {
            link.addEventListener('click', setInternalLinkFlag);
        }
    });

    if (root.classList.contains('logo-intro') && logoWrapper) {
        let pageReady = document.readyState === 'complete';
        let started = false;

        // Hold the animation (paused, pieces off screen) until the page has finished
        // loading and the tab is visible. Otherwise a cached load or a background tab
        // burns through the animation before anyone sees it.
        const tryStart = () => {
            if (started || !pageReady || document.visibilityState !== 'visible') return;
            started = true;
            // Two frames so the first frame is drawn before the clock starts
            requestAnimationFrame(() => requestAnimationFrame(() => {
                root.classList.add('logo-go');
            }));
        };

        // When the intro ends, take the cover away completely so it cannot block clicks.
        // Browsers differ on whether an animation that ends with display:none reports
        // "end" or "cancel", so a timer (the animation lasts 2.2s) backs both up.
        const finishIntro = () => root.classList.remove('logo-intro', 'logo-go');
        logoWrapper.addEventListener('animationend', (event) => {
            if (event.target === logoWrapper) finishIntro();
        });
        logoWrapper.addEventListener('animationcancel', (event) => {
            if (event.target === logoWrapper) finishIntro();
        });
        const startObserver = new MutationObserver(() => {
            if (root.classList.contains('logo-go')) {
                startObserver.disconnect();
                setTimeout(finishIntro, 2500);
            }
        });
        startObserver.observe(root, { attributes: true, attributeFilter: ['class'] });

        if (!pageReady) {
            window.addEventListener('load', () => { pageReady = true; tryStart(); });
            // Do not keep a blank cover up for long on a slow connection
            setTimeout(() => { pageReady = true; tryStart(); }, 1200);
        }
        document.addEventListener('visibilitychange', tryStart);
        tryStart();
    }

    try {
        sessionStorage.removeItem('internalLink');
    } catch (e) {
        // Storage blocked: nothing to clear
    }
});
