const apiMelding = document.getElementById("api-melding");
const apiResultaat = document.getElementById("api-resultaat");
const hondSjabloon = document.getElementById("hond-sjabloon");

fetch("https://dog.ceo/api/breed/hound/images/random")
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP-fout: " + response.status);
        }

        return response.json();
    })
    .then(data => {
        if (data.status !== "success" || !data.message) {
            apiMelding.textContent = "Er is momenteel geen foto beschikbaar.";
            return;
        }

        const kaartje = hondSjabloon.content.cloneNode(true);

        const foto = kaartje.querySelector('[data-veld="foto"]');
        foto.src = data.message;
        foto.alt = "Foto van een hond van het ras hound";

        kaartje.querySelector('[data-veld="bijschrift"]').textContent =
            "Een foto opgehaald via de Dog API.";

        apiResultaat.append(kaartje);
        apiMelding.textContent = "";
    })
    .catch(fout => {
        apiMelding.textContent =
            "De foto kon niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen van de hondenfoto:", fout);
    });