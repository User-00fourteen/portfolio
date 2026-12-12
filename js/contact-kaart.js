const locatie = [51.227, 4.452];

const kaart = L.map("kaart", {
    maxZoom: 12,
}).setView(locatie, 12);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 12,
    attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">' +
        'OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const mijnLogo = L.icon({
    iconUrl: "images/logo.png",
    iconSize: [48, 43],
    iconAnchor: [24, 21.5],
    popupAnchor: [0, -23]
});

L.marker(locatie, {
    icon: mijnLogo,
    alt: "EJA-logo op de kaart",
    title: "Deurne-Noord, Antwerpen"
})
    .addTo(kaart)
    .bindPopup("Omgeving Deurne-Noord, Antwerpen");