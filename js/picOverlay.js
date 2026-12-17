/*
    Toggles expanded picture on main page by adding/removing a class
    Mouse: click the picture to open it, click it again to close.
    Keyboard: Enter or Space on the picture opens it; Enter, Space or Escape closes it.
    Author: Samuel Herman
    Date: 1 June 2025
*/
let picContainer = document.querySelector(".pic-container");
let picOverlayContainer = document.querySelector(".pic-overlay-container");

function openPic() {
    picOverlayContainer.classList.add("show");
    picContainer.setAttribute("aria-expanded", "true");
}

function closePic() {
    picOverlayContainer.classList.remove("show");
    picContainer.setAttribute("aria-expanded", "false");
    picContainer.focus();
}

picContainer.setAttribute("aria-expanded", "false");
picContainer.onclick = openPic;
picOverlayContainer.onclick = closePic;

// The picture keeps keyboard focus while it is enlarged, so the same keys open and close it
picContainer.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (picOverlayContainer.classList.contains("show")) {
            closePic();
        } else {
            openPic();
        }
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && picOverlayContainer.classList.contains("show")) {
        closePic();
    }
});
