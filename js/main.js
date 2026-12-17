/* 
    Code that is on every page
    Navigation toggle menu (for mobile), and dark/light mode toggle
    Author: Samuel Herman
    Date: 1 June 2025
*/

// BURGER MENU TOGGLE
let headerArea = document.querySelector(".header-area");
let burgerBtn = document.querySelector(".toggle-container");
let burgerBtnOpen = document.querySelector(".burger-open");
let burgerBtnClose = document.querySelector(".burger-close");
let burgerMenu = document.querySelector("#burger-menu");
let burgerMenuLi = document.querySelector(".menu-ul");
let headerBackground = document.querySelector(".header-background");
let header = document.querySelector("header");

let isBurgerOpen = false;

burgerBtn.onclick = function () {
    if (!isBurgerOpen) {
        // Makes the nav class='buger-menu' transition to be open
        burgerMenu.classList.add("open");

        // Makes the nav ul class='menu-ul' to fade in
        burgerMenuLi.classList.add("open");

        // Makes burger btn change to x picture
        burgerBtnOpen.classList.add("open");
        burgerBtnClose.classList.add("open");

        // Changes the height of the menu area background, and sets the menu as open
        header.classList.add("open");


        burgerBtn.setAttribute("aria-expanded", "true");
        isBurgerOpen = true;
    } else if (isBurgerOpen) {
        // Makes the nav class='buger-menu' transition to be closed
        burgerMenu.classList.remove("open");

        // Makes the nav ul class='menu-ul' to fade out
        burgerMenuLi.classList.remove("open");

        // Makes burger btn change to burger picture
        burgerBtnOpen.classList.remove("open");
        burgerBtnClose.classList.remove("open");

        // Changes the height of the menu area background, and sets the menu as closed
        header.classList.remove("open");

        burgerBtn.setAttribute("aria-expanded", "false");
        isBurgerOpen = false;
    }
}

// LIGHT/DARK MODE TOGGLE
let lightDarkToggle = document.querySelector(".light-dark-toggle");
let html = document.querySelector("html");

// On load: apply theme from localStorage
document.addEventListener("DOMContentLoaded", function () {
    let theme = "dark";
    try {
        theme = localStorage.getItem("theme") || "dark";
    } catch (e) {
        // Storage can be blocked by the browser; the site then stays in dark mode
    }
    applyTheme(theme);
});

lightDarkToggle.addEventListener("click", function () {
    // Read the current theme from the page, so the switch works even if storage is blocked
    let currentTheme = html.classList.contains("light-mode") ? "light" : "dark";
    let newTheme = currentTheme === "dark" ? "light" : "dark";
    try {
        localStorage.setItem("theme", newTheme);
    } catch (e) {
        // Not saved for the next visit, but the theme still changes now
    }
    applyTheme(newTheme);
});

function applyTheme(theme) {
    if (theme === "light") {
        html.classList.add("light-mode");
    } else {
        html.classList.remove("light-mode");
    }
    // Tells screen readers whether light mode is on
    lightDarkToggle.setAttribute("aria-checked", theme === "light" ? "true" : "false");
}