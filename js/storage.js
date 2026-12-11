
import { weatherData } from "./data.js";

const STORAGE_KEY = "weatherData";

// Load weather data from localStorage
export function loadWeatherData() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData) {
            const parsedData = JSON.parse(savedData);

            if (Array.isArray(parsedData)) {
                return parsedData;
            }
        }

        return [...weatherData];

    } catch (error) {
        console.error("Error loading weather data:", error);
        return [...weatherData];
    }
}

// Save weather data to localStorage
export function saveWeatherData(data) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(data)
        );

        return true;

    } catch (error) {
        console.error("Error saving weather data:", error);
        return false;
    }
}
