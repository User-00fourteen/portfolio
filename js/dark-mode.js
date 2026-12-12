const themaKnop = document.getElementById("themaknop");
const opgeslagenThema = localStorage.getItem("thema");

let donker = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

if (opgeslagenThema !== null) {
    donker = opgeslagenThema === "donker";
}

document.documentElement.classList.toggle("dark", donker);

if (themaKnop) {
    themaKnop.setAttribute("aria-pressed", String(donker));

    themaKnop.addEventListener("click", () => {
        donker = document.documentElement.classList.toggle("dark");

        localStorage.setItem("thema", donker ? "donker" : "licht");

        themaKnop.setAttribute("aria-pressed", String(donker));
    });
}