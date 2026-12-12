const weerMelding = document.getElementById("weer-melding");
const weerResultaat = document.getElementById("weer-resultaat");

fetch("https://api.open-meteo.com/v1/forecast?latitude=51.22&longitude=4.40&current=temperature_2m,wind_speed_10m&timezone=Europe%2FBrussels")
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP-fout: " + response.status);
        }

        return response.json();
    })
    .then(data => {
        document.getElementById("temperatuur").textContent =
            data.current.temperature_2m + " " +
            data.current_units.temperature_2m;

        document.getElementById("windsnelheid").textContent =
            data.current.wind_speed_10m + " " +
            data.current_units.wind_speed_10m;

        document.getElementById("weer-tijd").textContent =
            data.current.time.replace("T", " om ");

        weerResultaat.classList.remove("hidden");
        weerMelding.textContent = "";
    })
    .catch(fout => {
        weerMelding.textContent =
            "Het weer kon niet worden geladen. Probeer het later opnieuw.";

        console.error("Fout bij het ophalen van het weer:", fout);
    });