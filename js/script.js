const huidigJaar = new Date().getFullYear();

for (const element of document.querySelectorAll("[data-jaar]")) {
    element.textContent = huidigJaar;
}