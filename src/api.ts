import type { Weather, WeatherCategory } from "./data.js";
// Open-Meteo API URLs
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// Interface for city search response
export interface GeocodingResult {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country: string;
    country_code: string;
}

// Interface for geocoding API response
interface GeocodingResponse {
    results?: GeocodingResult[];
}

// Interface for current weather data
export interface WeatherResponse {
    current: {
        temperature_2m: number;
        relative_humidity_2m: number;
        apparent_temperature: number;
        is_day: number;
        precipitation: number;
        weather_code: number;
        wind_speed_10m: number;
    };
    current_units: {
        temperature_2m: string;
        wind_speed_10m: string;
    };
}

// Search city by name
export async function searchCity(
    cityName: string
): Promise<GeocodingResult[]> {

    const url = new URL(GEOCODING_URL);

    url.searchParams.set("name", cityName);
    url.searchParams.set("count", "5");
    url.searchParams.set("language", "en");
    url.searchParams.set("format", "json");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to search for the city.");
    }

    const data: GeocodingResponse = await response.json();

    return data.results ?? [];
}

// Get current weather by coordinates
export async function getWeather(
    latitude: number,
    longitude: number
): Promise<WeatherResponse> {

    const url = new URL(WEATHER_URL);

    url.searchParams.set("latitude", String(latitude));
    url.searchParams.set("longitude", String(longitude));

    url.searchParams.set(
        "current",
        "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m"
    );

    url.searchParams.set("timezone", "auto");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to get weather information.");
    }

    return await response.json() as WeatherResponse;
}

export function getWeatherDescription(
    weatherCode: number
): { condition: string; icon: string } {

    if (weatherCode === 0) {
        return { condition: "Clear sky", icon: "☀️" };
    }

    if (weatherCode === 1 || weatherCode === 2) {
        return { condition: "Partly cloudy", icon: "🌤️" };
    }

    if (weatherCode === 3) {
        return { condition: "Overcast", icon: "☁️" };
    }

    if ([45, 48].includes(weatherCode)) {
        return { condition: "Fog", icon: "🌫️" };
    }

    if ([51, 53, 55, 56, 57].includes(weatherCode)) {
        return { condition: "Drizzle", icon: "🌦️" };
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)) {
        return { condition: "Rain", icon: "🌧️" };
    }

    if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
        return { condition: "Snow", icon: "❄️" };
    }

    if ([95, 96, 99].includes(weatherCode)) {
        return { condition: "Thunderstorm", icon: "⛈️" };
    }

    return { condition: "Unknown", icon: "🌡️" };
}
// Get complete weather information for a city
export async function getCityWeather(
    cityName: string
): Promise<Weather> {

    // Search for the city
    const cities = await searchCity(cityName);

    if (cities.length === 0) {
        throw new Error(`City "${cityName}" was not found.`);
    }

    // Prefer a city in Kazakhstan if available
    const city = cities.find(
        item => item.country_code === "KZ"
    ) ?? cities[0];

    // Get weather using city coordinates
    const weatherData = await getWeather(
        city.latitude,
        city.longitude
    );

    // Get readable weather description
    const description = getWeatherDescription(
        weatherData.current.weather_code
    );

    // Determine weather category
    const code = weatherData.current.weather_code;

    let category: WeatherCategory;

    if ([0, 1, 2].includes(code)) {
        category = "Sunny";
    } else if ([3, 45, 48].includes(code)) {
        category = "Cloudy";
    } else {
        category = "Rainy";
    }

    // Return data in our application's format
    return {
        id: city.id,
        city: city.name,
        temperature: weatherData.current.temperature_2m,
        condition: description.condition,
        category,
        icon: description.icon,
        humidity: weatherData.current.relative_humidity_2m,
        windSpeed: weatherData.current.wind_speed_10m
    };
}