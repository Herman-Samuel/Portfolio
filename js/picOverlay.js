/*
    Toggles expanded picture on main page by adding/removing a class
    Works with a mouse, or with the keyboard (Enter/Space to open, Enter/Space/Escape to close)
    Author: Samuel Herman
    Date: 1 June 2025
*/
let picContainer = document.querySelector(".pic-container");
let picOverlayContainer = document.querySelector(".pic-overlay-container");

function openPic() {
    picOverlayContainer.classList.add("show");
}

function closePic() {
    picOverlayContainer.classList.remove("show");
    picContainer.focus();
}

picContainer.onclick = openPic;
picOverlayContainer.onclick = closePic;

picContainer.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPic();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && picOverlayContainer.classList.contains("show")) {
        closePic();
    }
});
