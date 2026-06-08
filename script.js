const weatherData = {

    Mumbai: {
        temp: "32°C",
        condition: "Sunny",
        humidity: "60%",
        wind: "12 km/h",
        icon: "☀️"
    },

    Delhi: {
        temp: "30°C",
        condition: "Cloudy",
        humidity: "55%",
        wind: "10 km/h",
        icon: "☁️"
    },

    Kolkata: {
        temp: "29°C",
        condition: "Rainy",
        humidity: "75%",
        wind: "15 km/h",
        icon: "🌧️"
    },

    Bangalore: {
        temp: "25°C",
        condition: "Cloudy",
        humidity: "65%",
        wind: "8 km/h",
        icon: "☁️"
    },

    Chennai: {
        temp: "34°C",
        condition: "Sunny",
        humidity: "70%",
        wind: "14 km/h",
        icon: "☀️"
    }
};

function searchWeather() {

    const city =
        document.getElementById("cityInput").value.trim();

    if (weatherData[city]) {

        document.getElementById("cityName").innerText = city;

        document.getElementById("temperature").innerText =
            weatherData[city].temp;

        document.getElementById("condition").innerText =
            weatherData[city].condition;

        document.getElementById("humidity").innerText =
            weatherData[city].humidity;

        document.getElementById("wind").innerText =
            weatherData[city].wind;

        document.getElementById("weatherIcon").innerText =
            weatherData[city].icon;

    } else {

        alert(
            "City not found!\nTry: Mumbai, Delhi, Kolkata, Bangalore, Chennai"
        );
    }
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}