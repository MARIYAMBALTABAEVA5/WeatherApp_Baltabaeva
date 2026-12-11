
// Weather categories
export type WeatherCategory = "Sunny" | "Cloudy" | "Rainy";

// Weather interface
export interface Weather {
    id: number;
    city: string;
    temperature: number;
    condition: string;
    category: WeatherCategory;
    icon: string;
    humidity: number;
    windSpeed: number;
}

// Weather data for Kazakhstan cities
export const weatherData: Weather[] = [
    {
        id: 1,
        city: "Astana",
        temperature: 18,
        condition: "Partly Cloudy",
        category: "Cloudy",
        icon: "🌤️",
        humidity: 65,
        windSpeed: 12
    },
    {
        id: 2,
        city: "Almaty",
        temperature: 22,
        condition: "Sunny",
        category: "Sunny",
        icon: "☀️",
        humidity: 50,
        windSpeed: 8
    },
    {
        id: 3,
        city: "Shymkent",
        temperature: 25,
        condition: "Cloudy",
        category: "Cloudy",
        icon: "☁️",
        humidity: 45,
        windSpeed: 10
    },
    {
        id: 4,
        city: "Aktau",
        temperature: 20,
        condition: "Sunny",
        category: "Sunny",
        icon: "☀️",
        humidity: 55,
        windSpeed: 15
    },
    {
        id: 5,
        city: "Karaganda",
        temperature: 14,
        condition: "Rainy",
        category: "Rainy",
        icon: "🌧️",
        humidity: 78,
        windSpeed: 18
    },
    {
        id: 6,
        city: "Atyrau",
        temperature: 19,
        condition: "Cloudy",
        category: "Cloudy",
        icon: "☁️",
        humidity: 60,
        windSpeed: 11
    }
];
