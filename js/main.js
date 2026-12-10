
import { renderWeatherCards } from "./render.js";
import { loadWeatherData, saveWeatherData } from "./storage.js";

// Load saved weather data
let weatherData = loadWeatherData();

// HTML elements
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const cityForm = document.querySelector("#city-form");
const formMessage = document.querySelector("#form-message");

// Current search and filter values
let searchQuery = "";
let selectedCategory = "All";

// Weather icons
const weatherIcons = {
    Sunny: "☀️",
    Cloudy: "☁️",
    Rainy: "🌧️"
};

// Update weather cards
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

// Add new city
cityForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const cityName = document
        .querySelector("#city-name")
        .value.trim();

    const temperature = Number(
        document.querySelector("#city-temperature").value
    );

    const category = document.querySelector("#city-category").value;

    const humidity = Number(
        document.querySelector("#city-humidity").value
    );

    const windSpeed = Number(
        document.querySelector("#city-wind").value
    );

    // Validate city name
    if (!cityName || !/^[a-zA-Z\s-]+$/.test(cityName)) {
        formMessage.textContent =
            "Please enter a valid city name using English letters.";
        formMessage.style.color = "red";
        return;
    }

    // Check for duplicate city
    const cityExists = weatherData.some(city =>
        city.city.toLowerCase() === cityName.toLowerCase()
    );

    if (cityExists) {
        formMessage.textContent = "This city already exists!";
        formMessage.style.color = "red";
        return;
    }

    // Validate temperature
    if (!Number.isFinite(temperature) ||
        temperature < -50 || temperature > 60) {
        formMessage.textContent =
            "Temperature must be between -50 and 60°C.";
        formMessage.style.color = "red";
        return;
    }

    // Validate category
    if (!weatherIcons[category]) {
        formMessage.textContent =
            "Please select a valid weather category.";
        formMessage.style.color = "red";
        return;
    }

    // Validate humidity
    if (!Number.isInteger(humidity) ||
        humidity < 0 || humidity > 100) {
        formMessage.textContent =
            "Humidity must be between 0 and 100%.";
        formMessage.style.color = "red";
        return;
    }

    // Validate wind speed
    if (!Number.isInteger(windSpeed) ||
        windSpeed < 0 || windSpeed > 300) {
        formMessage.textContent =
            "Wind speed must be between 0 and 300 km/h.";
        formMessage.style.color = "red";
        return;
    }

    // Create new city
    const newCity = {
        id: Math.max(0, ...weatherData.map(city => city.id)) + 1,
        city: cityName,
        temperature,
        condition: category,
        category,
        icon: weatherIcons[category],
        humidity,
        windSpeed
    };

    // Add city to array
    weatherData.push(newCity);

    // Save updated data
    const saved = saveWeatherData(weatherData);

    // Reset search and filter
    searchQuery = "";
    selectedCategory = "All";

    searchInput.value = "";
    categoryFilter.value = "All";

    // Update page
    updateWeatherCards();

    // Show message
    if (saved) {
        formMessage.textContent =
            `${cityName} was added and saved successfully!`;
        formMessage.style.color = "green";
    } else {
        formMessage.textContent =
            "City added, but could not be saved.";
        formMessage.style.color = "red";
    }

    cityForm.reset();
});

// Initial rendering
updateWeatherCards();
