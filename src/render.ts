
import type { Weather } from "./data.js";
const citiesGrid = document.querySelector<HTMLDivElement>(
    ".cities__grid"
);

export function renderWeatherCards(cities: Weather[]): void {
    if (!citiesGrid) {
        return;
    }

    if (cities.length === 0) {
        citiesGrid.innerHTML = "<p>No cities found.</p>";
        return;
    }

    citiesGrid.innerHTML = cities.map(city => `
        <article class="weather-card" data-category="${city.category}">
            <div class="weather-card__icon" role="img">
                ${city.icon}
            </div>

            <h3 class="weather-card__title">
                ${city.city}
            </h3>

            <p class="weather-card__temperature">
                ${city.temperature > 0 ? "+" : ""}${city.temperature}°C
            </p>

            <p class="weather-card__condition">
                ${city.condition}
            </p>

            <div class="weather-card__details">
                <span>💧 ${city.humidity}%</span>
                <span>💨 ${city.windSpeed} km/h</span>
            </div>
        </article>
    `).join("");
}
