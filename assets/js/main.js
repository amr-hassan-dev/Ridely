const citySelect = document.getElementById("city-select");
const startButton = document.querySelector("#start-button");
const alexandriaCards = document.querySelector(".alexandria-cards");
const cairoCards = document.querySelector(".cairo-cards");

startButton.addEventListener("click", () => {
    const city = citySelect.value;
    if (city === "alexandria") {
        alexandriaCards.style.display = "block";
        cairoCards.style.display = "none";

    } else if (city === "cairo") {
        cairoCards.style.display = "block";
        alexandriaCards.style.display = "none";
    }
});