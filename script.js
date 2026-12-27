async function getWeather() {

    const city = document.getElementById("city").value;
    const message = document.getElementById("message");
    const result = document.getElementById("result");

    if (!city.trim()) {
        message.innerText = "Please enter a city name!";
        result.innerHTML = "";
        return;
    }

    message.innerText = "Loading weather...";
    result.innerHTML = "";

    try {
        // Get city coordinates
        const geoURL =
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

        const geoResponse = await fetch(geoURL);
        if (!geoResponse.ok) throw new Error("Network error");

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const location = geoData.results[0];
        const { latitude, longitude, name, country } = location;

        // Get weather details
        const weatherURL =
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`;

        const weatherResponse = await fetch(weatherURL);
        if (!weatherResponse.ok) throw new Error("Weather unavailable");

        const weatherData = await weatherResponse.json();
        const weather = weatherData.current;

        message.innerText = "Weather Details";

        result.innerHTML = `
            <h2>${name}, ${country}</h2>
            <p>Temperature: ${weather.temperature_2m} °C</p>
            <p>Humidity: ${weather.relative_humidity_2m}%</p>
            <p>Wind Speed: ${weather.wind_speed_10m} km/h</p>
        `;

    } catch (error) {
        message.innerText = error.message === "City not found!"
            ? "City not found! Try another city."
            : "Unable to get weather. Please try again.";
    }
}