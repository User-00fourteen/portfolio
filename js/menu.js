const menuknop = document.getElementById("menuknop");
const hoofdmenu = document.getElementById("hoofdmenu");
const projectknop = document.getElementById("projectknop");
const projectmenu = document.getElementById("projectmenu");

// Open of sluit het hoofdmenu op een smartphone.
menuknop.addEventListener("click", () => {
    if (menuknop.getAttribute("aria-expanded") === "false") {
        hoofdmenu.classList.remove("hidden");
        menuknop.setAttribute("aria-expanded", "true");
    } else {
        hoofdmenu.classList.add("hidden");
        menuknop.setAttribute("aria-expanded", "false");

        projectmenu.classList.add("hidden");
        projectknop.setAttribute("aria-expanded", "false");
    }
});

// Open of sluit de lijst met projecten.
projectknop.addEventListener("click", () => {
    if (projectknop.getAttribute("aria-expanded") === "false") {
        projectmenu.classList.remove("hidden");
        projectknop.setAttribute("aria-expanded", "true");
    } else {
        projectmenu.classList.add("hidden");
        projectknop.setAttribute("aria-expanded", "false");
    }
});

// Sluit beide menu's met Escape.
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hoofdmenu.classList.add("hidden");
        menuknop.setAttribute("aria-expanded", "false");

        projectmenu.classList.add("hidden");
        projectknop.setAttribute("aria-expanded", "false");

        document.activeElement.blur();
    }
});