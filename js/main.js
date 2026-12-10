
import { weatherData } from "./data.js";
import { renderWeatherCards } from "./render.js";

// Get HTML elements
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");

// Store current search and filter values
let searchQuery = "";
let selectedCategory = "All";

// Filter and display cities
function updateWeatherCards() {

    const filteredCities = weatherData.filter(city => {

        const matchesSearch = city.city
            .toLowerCase()
            .includes(searchQuery.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            city.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    renderWeatherCards(filteredCities);
}

// Search event
searchInput.addEventListener("input", (event) => {

    searchQuery = event.target.value;

    updateWeatherCards();

});

// Filter event
categoryFilter.addEventListener("change", (event) => {

    selectedCategory = event.target.value;

    updateWeatherCards();

});

// Initial rendering
updateWeatherCards();
