
import { renderWeatherCards } from "./render.js";
import { loadWeatherData, saveWeatherData } from "./storage.js";
import type { Weather, WeatherCategory } from "./data";

// Load saved weather data
let weatherData: Weather[] = loadWeatherData();

// HTML elements
const searchInput = document.querySelector<HTMLInputElement>("#search-input");
const categoryFilter = document.querySelector<HTMLSelectElement>("#category-filter");
const cityForm = document.querySelector<HTMLFormElement>("#city-form");
const formMessage = document.querySelector<HTMLParagraphElement>("#form-message");

// Current search and filter values
let searchQuery = "";
let selectedCategory: WeatherCategory | "All" = "All";

// Weather icons
const weatherIcons: Record<WeatherCategory, string> = {
    Sunny: "☀️",
    Cloudy: "☁️",
    Rainy: "🌧️"
};

// Update weather cards
function updateWeatherCards(): void {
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

// Check that HTML elements exist
if (searchInput && categoryFilter && cityForm && formMessage) {

    // Search event
    searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        updateWeatherCards();
    });

    // Filter event
    categoryFilter.addEventListener("change", () => {
        const value = categoryFilter.value;

        if (
            value === "All" ||
            value === "Sunny" ||
            value === "Cloudy" ||
            value === "Rainy"
        ) {
            selectedCategory = value;
            updateWeatherCards();
        }
    });

    // Add new city
    cityForm.addEventListener("submit", (event: SubmitEvent) => {
        event.preventDefault();

        const cityNameInput = document.querySelector<HTMLInputElement>("#city-name");
        const temperatureInput = document.querySelector<HTMLInputElement>("#city-temperature");
        const categoryInput = document.querySelector<HTMLSelectElement>("#city-category");
        const humidityInput = document.querySelector<HTMLInputElement>("#city-humidity");
        const windInput = document.querySelector<HTMLInputElement>("#city-wind");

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
        if (
            category !== "Sunny" &&
            category !== "Cloudy" &&
            category !== "Rainy"
        ) {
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
        const newCity: Weather = {
            id: Math.max(0, ...weatherData.map(city => city.id)) + 1,
            city: cityName,
            temperature,
            condition: category,
            category: category as WeatherCategory,
            icon: weatherIcons[category as WeatherCategory],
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
}

// Initial rendering
updateWeatherCards();
