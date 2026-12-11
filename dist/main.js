import { getCityWeather } from "./api.js";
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
// Debounce timer
let searchTimeout;
// Prevent outdated search results
let searchRequestId = 0;
// Weather icons
const weatherIcons = {
    Sunny: "☀️",
    Cloudy: "☁️",
    Rainy: "🌧️"
};
// Update weather cards
// Load real weather data from Open-Meteo API
async function loadInitialWeather() {
    const citiesGrid = document.querySelector(".cities__grid");
    if (!citiesGrid) {
        return;
    }
    // Show loading state
    citiesGrid.innerHTML = "<p>Loading weather...</p>";
    const cityNames = weatherData.map(city => city.city);
    // Handle empty data
    if (cityNames.length === 0) {
        citiesGrid.innerHTML = "<p>No cities available.</p>";
        return;
    }
    const updatedCities = [];
    let failedRequests = 0;
    // Request weather for every city
    for (const cityName of cityNames) {
        try {
            const cityWeather = await getCityWeather(cityName);
            updatedCities.push(cityWeather);
        }
        catch (error) {
            console.error(`Could not load ${cityName}:`, error);
            failedRequests++;
        }
    }
    // Handle complete API failure
    if (updatedCities.length === 0) {
        citiesGrid.innerHTML = `
            <div class="weather-error">
                <p>Unable to load weather data.</p>
                <p>Please check your internet connection.</p>
                <button id="retry-button" type="button">
                    Retry
                </button>
            </div>
        `;
        document.querySelector("#retry-button")?.addEventListener("click", loadInitialWeather);
        return;
    }
    // Update application data
    weatherData = updatedCities;
    saveWeatherData(weatherData);
    // Display available weather cards
    updateWeatherCards();
    // Inform user about partial errors
    if (failedRequests > 0 && formMessage) {
        formMessage.textContent =
            `Weather loaded, but ${failedRequests} city request(s) failed.`;
        formMessage.style.color = "orange";
    }
}
function updateWeatherCards() {
    const filteredCities = weatherData.filter(city => {
        const matchesSearch = city.city
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" ||
            city.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    renderWeatherCards(filteredCities);
}
// Search for a city using Open-Meteo API
async function searchWeatherByCity(cityName) {
    const requestId = ++searchRequestId;
    const citiesGrid = document.querySelector(".cities__grid");
    if (!citiesGrid) {
        return;
    }
    citiesGrid.innerHTML = "<p>Searching for city...</p>";
    try {
        const city = await getCityWeather(cityName);
        // Ignore outdated search responses
        if (requestId !== searchRequestId) {
            return;
        }
        if (selectedCategory !== "All" &&
            city.category !== selectedCategory) {
            citiesGrid.innerHTML = "<p>No cities found.</p>";
            return;
        }
        renderWeatherCards([city]);
    }
    catch (error) {
        if (requestId !== searchRequestId) {
            return;
        }
        console.error("City search error:", error);
        citiesGrid.innerHTML = `
            <div class="weather-error">
                <p>City not found or API request failed.</p>
                <button id="retry-search" type="button">
                    Retry
                </button>
            </div>
        `;
        document.querySelector("#retry-search")?.addEventListener("click", () => {
            searchWeatherByCity(cityName);
        });
    }
}
// Check that HTML elements exist
if (searchInput && categoryFilter && cityForm && formMessage) {
    // Search event
    // Search event with debounce
    searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value.trim();
        // Cancel previous timer
        clearTimeout(searchTimeout);
        if (searchQuery === "") {
            // Invalidate previous API requests
            searchRequestId++;
            updateWeatherCards();
            return;
        }
        // Wait 500 milliseconds before sending API request
        searchTimeout = setTimeout(() => {
            searchWeatherByCity(searchQuery);
        }, 500);
    });
    // Filter event
    categoryFilter.addEventListener("change", () => {
        const value = categoryFilter.value;
        if (value === "All" ||
            value === "Sunny" ||
            value === "Cloudy" ||
            value === "Rainy") {
            selectedCategory = value;
            updateWeatherCards();
        }
    });
    // Add new city
    cityForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const cityNameInput = document.querySelector("#city-name");
        const temperatureInput = document.querySelector("#city-temperature");
        const categoryInput = document.querySelector("#city-category");
        const humidityInput = document.querySelector("#city-humidity");
        const windInput = document.querySelector("#city-wind");
        if (!cityNameInput || !temperatureInput || !categoryInput ||
            !humidityInput || !windInput) {
            return;
        }
        const cityName = cityNameInput.value.trim();
        const temperature = Number(temperatureInput.value);
        const category = categoryInput.value;
        const humidity = Number(humidityInput.value);
        const windSpeed = Number(windInput.value);
        // Validate city name
        if (!cityName || !/^[a-zA-Z\s-]+$/.test(cityName)) {
            formMessage.textContent =
                "Please enter a valid city name using English letters.";
            formMessage.style.color = "red";
            return;
        }
        // Check for duplicate city
        const cityExists = weatherData.some(city => city.city.toLowerCase() === cityName.toLowerCase());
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
        if (category !== "Sunny" &&
            category !== "Cloudy" &&
            category !== "Rainy") {
            formMessage.textContent = "Please select a valid weather category.";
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
            category: category,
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
        }
        else {
            formMessage.textContent =
                "City added, but could not be saved.";
            formMessage.style.color = "red";
        }
        cityForm.reset();
    });
}
// Load weather when the application starts
loadInitialWeather();
