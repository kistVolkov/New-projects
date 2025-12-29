const API_KEY = "4d68a5dad8d6971bcc431bb24397a32c";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const loading = document.getElementById("loading");
const errorMsg = document.getElementById("error");
const currentWeather = document.getElementById("currentWeather");
const forecast = document.getElementById("forecast");
const forecastTitle = document.getElementById("forecastTitle");

/* ---------------------------
  Fetch Current Weather
---------------------------- */
async function getWeather(city) {
    showLoading();

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found");

        const data = await response.json();
        displayWeather(data);

        // Fetch forecast after current weather loads
        getForecast(city);

    } catch (error) {
        showError();
    } finally {
        hideLoading();
    }
}

/* ---------------------------
  Fetch 5-Day Forecast
---------------------------- */
async function getForecast(city) {
    const url =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        displayForecast(data.list);

    } catch (error) {
        showError();
    }
}

/* ---------------------------
  Display Current Weather
---------------------------- */
function displayWeather(data) {
    errorMsg.classList.add("hidden");
    currentWeather.classList.remove("hidden");

    const { name, main, weather, wind } = data;

    currentWeather.innerHTML = `
        <h2>${name}</h2>
        <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png">
        <p><strong>${Math.round(main.temp)}°C</strong> - ${weather[0].description}</p>
        <p>Humidity: ${main.humidity}%</p>
        <p>Wind: ${wind.speed} m/s</p>
    `;
}

/* ---------------------------
  Display Forecast (5 cards)
---------------------------- */
function displayForecast(list) {
    forecast.innerHTML = "";
    forecastTitle.classList.remove("hidden");

    // Filter midday forecasts (12:00:00)
    const daily = list.filter(item => item.dt_txt.includes("12:00:00"));

    daily.slice(0, 5).forEach(day => {
        const date = new Date(day.dt_txt).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric"
        });

        forecast.innerHTML += `
            <div class="forecast-card">
                <h4>${date}</h4>
                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
                <p>${Math.round(day.main.temp)}°C</p>
                <p>${day.weather[0].description}</p>
            </div>
        `;
    });
}

/* ---------------------------
  UI Helpers
---------------------------- */
function showLoading() {
    loading.classList.remove("hidden");
}

function hideLoading() {
    loading.classList.add("hidden");
}

function showError() {
    errorMsg.classList.remove("hidden");
    currentWeather.classList.add("hidden");
    forecastTitle.classList.add("hidden");
    forecast.innerHTML = "";
}

/* ---------------------------
  Search Button
---------------------------- */
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
});
