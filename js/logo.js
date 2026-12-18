/* 
    This combined with the CSS animates the logo coming in one piece at a time,
    then spins it off screen. This only happens on initial site load.
    It does not animate on reload, back/forward, or navigating within site
    (if you want to see the animation play again, click the url, then press enter)
    Author: Samuel Herman
    Date: 1 June 2025
*/

document.addEventListener('DOMContentLoaded', () => {
    let links = document.querySelectorAll(".link");
    let getLogoPiece = document.querySelectorAll(".logo-piece");
    let getLogoWrapper = document.querySelector(".logo-wrapper");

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

    // Get the navigation entry
    const navigationEntries = performance.getEntriesByType("navigation");
    let shouldAnimationPlay = false;

    // Check if there's a navigation entry and its type
    if (navigationEntries.length > 0) {
        const navigationType = navigationEntries[0].type;
        let internalLink = null;
        try {
            internalLink = sessionStorage.getItem('internalLink');
        } catch (e) {
            // Storage blocked: treat it as a first visit
        }

        // Play the animation only if it's an initial navigation
        // (not reload or back/forward or internal site link)
        if (navigationType === 'navigate' && !internalLink) {
            shouldAnimationPlay = true;
        }
    } else {
        // Fallback for old browsers
        shouldAnimationPlay = true;
    }   
    
    if (shouldAnimationPlay) {
        // Cover the page right away, but hold the animation (paused, pieces off screen)
        // until the page has finished loading and the tab is visible. Otherwise a cached
        // load or a background tab burns through the animation before anyone sees it.
        getLogoWrapper.classList.add('logo-waiting');
        getLogoWrapper.style.display = 'flex';
        for (let i = 0; i < getLogoPiece.length; i++) {
            getLogoPiece[i].style.display = 'block';
        }

        let pageReady = document.readyState === 'complete';
        let started = false;

        const tryStart = () => {
            if (started || !pageReady || document.visibilityState !== 'visible') return;
            started = true;
            // Two frames so the first frame is drawn before the clock starts
            requestAnimationFrame(() => requestAnimationFrame(() => {
                getLogoWrapper.classList.remove('logo-waiting');
            }));
        };

        if (!pageReady) {
            window.addEventListener('load', () => { pageReady = true; tryStart(); });
            // Do not hold the page forever on a very slow connection
            setTimeout(() => { pageReady = true; tryStart(); }, 4000);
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