import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs");
});


function interpretWMO(code) {
    const wmo = {
        0: "clear sky", 1: "mainly clear", 2: "partly cloudy", 3: "overcast",
        45: "foggy", 48: "depositing rime fog",
        51: "light drizzle", 53: "drizzle", 55: "dense drizzle",
        61: "slight rain", 63: "rain", 65: "heavy rain",
        71: "slight snow", 73: "snow", 75: "heavy snow",
        80: "slight rain showers", 81: "rain showers", 82: "heavy rain showers",
        85: "slight snow showers", 86: "heavy snow showers",
        95: "thunderstorm", 96: "thunderstorm with hail", 99: "thunderstorm with heavy hail"
    };
    return wmo[code] || "unknown";
}

/** Maps WMO code to a theme slug for CSS background (clear, cloudy, rain, snow, thunderstorm, fog) */
function getWeatherTheme(code) {
    if (code === 0 || code === 1) return "clear";
    if (code === 2) return "partly-cloudy";
    if (code === 3) return "overcast";
    if (code === 45 || code === 48) return "fog";
    if (code >= 51 && code <= 67 || (code >= 80 && code <= 82)) return "rain";
    if (code >= 71 && code <= 77 || (code >= 85 && code <= 86)) return "snow";
    if (code >= 95 && code <= 99) return "thunderstorm";
    return "default";
}

async function getWeather(locationName) {
    // 1. Convert Name to Coordinates
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(locationName)}&count=1`);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) return { content: "Location not found", weatherTheme: "default" };

    const { latitude, longitude, name, admin1 } = geoData.results[0];

    // 2. Fetch Weather Data
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m`);
    const weatherData = await weatherRes.json();

    // 3. Predict Condition using WMO Codes
    const code = weatherData.current.weather_code;
    const condition = interpretWMO(code);
    const region = admin1 ? `, ${admin1}` : "";
    const temp = weatherData.current.temperature_2m;

    return {
        content: `In ${name}${region}: It is currently ${condition} at ${temp}°C.`,
        weatherTheme: getWeatherTheme(code),
        condition,
        temperature: temp,
        locationName: `${name}${region}`
    };
}

app.post("/", async (req, res) => {
    try {
        const location = req.body.location?.trim();
        if (!location) {
            return res.render("index.ejs", { content: "Please enter a location.", weatherTheme: "default" });
        }
        const data = await getWeather(location);
        res.render("index.ejs", {
            content: data.content,
            weatherTheme: data.weatherTheme,
            condition: data.condition,
            temperature: data.temperature,
            locationName: data.locationName
        });
    } catch (err) {
        console.error(err);
        res.render("index.ejs", { content: "Failed to fetch weather. Try again.", weatherTheme: "default" });
    }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
