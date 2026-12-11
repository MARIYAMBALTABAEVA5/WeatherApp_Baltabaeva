# Weather App

A weather application built with HTML, CSS, JavaScript, and TypeScript. The application uses the Open-Meteo API to retrieve real-time weather information for cities around the world.

## Features

- Display weather information for multiple cities.
- Retrieve real-time weather data using Open-Meteo API.
- Search for cities using the Geocoding API.
- Search with a 500ms debounce delay.
- Filter cities by weather category.
- Add new cities with form validation.
- Save city data using localStorage.
- Light and dark themes with saved preferences.
- Loading, error, and empty states.
- Retry failed API requests.

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- TypeScript
- Open-Meteo API
- localStorage

## Project Structure

- `src/` — TypeScript source files.
- `dist/` — compiled JavaScript files.
- `index.html` — main HTML page.
- `style.css` — application styles.
- `tsconfig.json` — TypeScript configuration.

## Installation and Running

1. Clone the repository:

   ```bash
   git clone https://github.com/MARIYAMBALTABAEVA5/WeatherApp_Baltabaeva.git
   ```

2. Open the project folder:

   ```bash
   cd WeatherApp_Baltabaeva
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Check TypeScript:

   ```bash
   npm run typecheck
   ```

5. Build the project:

   ```bash
   npm run build
   ```

6. Open `index.html` using VS Code Live Server.

## API

This project uses the free Open-Meteo API:

- Geocoding API: https://open-meteo.com/en/docs/geocoding-api
- Weather Forecast API: https://open-meteo.com/en/docs

No API key is required.

## Author

Mariyam Baltabaeva

GitHub: https://github.com/MARIYAMBALTABAEVA5
