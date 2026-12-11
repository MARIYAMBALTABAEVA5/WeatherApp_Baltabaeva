
import type { Weather } from "./data";

// Calculate average temperature
export function calculateAverageTemperature(
    cities: Weather[]
): number {
    if (cities.length === 0) {
        return 0;
    }

    const total = cities.reduce(
        (sum, city) => sum + city.temperature,
        0
    );

    return total / cities.length;
}

// Find a city by its name
export function findCity(
    cities: Weather[],
    cityName: string
): Weather | undefined {
    return cities.find(
        city => city.city.toLowerCase() === cityName.toLowerCase()
    );
}

// Get the number of cities in each category
export function countCitiesByCategory(
    cities: Weather[]
): Record<string, number> {
    return cities.reduce(
        (counts, city) => {
            counts[city.category] = (counts[city.category] || 0) + 1;
            return counts;
        },
        {} as Record<string, number>
    );
}
