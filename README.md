# Weather Prediction Project

A simple web app that shows current weather for any city or location. Enter a place name to get the temperature and condition, with a background that changes based on the weather (clear, rain, snow, thunderstorm, fog, etc.).

## Features

- **Location search** – Type a city or place name (e.g. London, New York, Tokyo) to get current weather.
- **Weather details** – Displays temperature (°C) and a short description (e.g. "clear sky", "rain", "snow").
- **Dynamic backgrounds** – Page background updates to match the condition (clear, partly cloudy, overcast, fog, rain, snow, thunderstorm).
- **WMO codes** – Uses Open-Meteo’s weather codes and maps them to readable conditions and theme slugs for styling.

## Tech Stack

- **Backend:** Node.js, Express
- **Templating:** EJS
- **Styling:** CSS (static files in `public/styles`)
- **APIs:** [Open-Meteo](https://open-meteo.com/) (Geocoding + Weather Forecast, no API key)

## Project Structure

```
Whether prediction Project/
├── index.js           # Express app, routes, weather logic
├── package.json
├── README.md
├── public/
│   └── styles/
│       └── main.css   # Layout + weather-themed backgrounds
└── views/
    └── index.ejs      # Search form + weather result view
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended for native `fetch`)

## Installation

1. Clone or download this project and go into its folder:

   ```bash
   cd "Whether prediction Project"
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   node index.js
   ```

   Or with auto-restart during development:

   ```bash
   npx nodemon index.js
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Open the app in the browser.
2. Enter a city or location in the input (e.g. **London**, **New York**, **Mumbai**).
3. Click **Get weather**.
4. The page shows the location, current temperature, and condition, and the background updates to match the weather.

## API Keys

**No API keys are used in this project.**

All data comes from [Open-Meteo](https://open-meteo.com/), which provides free access to its Geocoding and Weather Forecast APIs without registration or API keys. You can run and use this project as-is without creating accounts or adding any environment variables.

## APIs Used

- **Geocoding API** – Converts a place name to coordinates:  
  `https://geocoding-api.open-meteo.com/v1/search?name=...&count=1`
- **Weather Forecast API** – Current weather by latitude/longitude:  
  `https://api.open-meteo.com/v1/forecast?latitude=...&longitude=...&current=...`

No API key is required for these Open-Meteo endpoints.

## License

ISC · Author: Aditya Gavali
