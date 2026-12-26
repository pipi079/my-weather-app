let now = new Date();

let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

let currentDay = days[now.getDay()];
let currentHour = now.getHours();
let currentMinutes = now.getMinutes();

if (currentMinutes < 10) {
  currentMinutes = `0${currentMinutes}`;
}

let currentDate = `${currentDay} ${currentHour}:${currentMinutes}`;

let timeElement = document.querySelector("#time");
timeElement.innerHTML = currentDate;


// API KEY

let apiKey = "a00ba857cd1c4b1ta40e8eb184dd3fo0";


// FORMAT FORECAST DAYS

function friendlyFormatDay(timestamp) {
  let date = new Date(timestamp * 1000);

  let days = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];

  return days[date.getDay()];
}


// DISPLAY FORECAST

function displayForecast(response) {
  let forecastHtml = "";

  response.data.daily.forEach(function (day) {
    forecastHtml =
      forecastHtml +
      `
      <div class="weather-forecast-day">

        <div class="weather-forecast-date">
          ${friendlyFormatDay(day.time)}
        </div>

        <img
          src="${day.condition.icon_url}"
          class="weather-forecast-icon"
          alt="Weather condition"
        />

        <div class="weather-forecast-temperatures">

          <div class="weather-forecast-temperature">
            <strong>${Math.round(day.temperature.maximum)}°</strong>
          </div>

          <div class="weather-forecast-temperature">
            ${Math.round(day.temperature.minimum)}°
          </div>

        </div>

      </div>
      `;
  });

  let forecastElement = document.querySelector("#forecast");
  forecastElement.innerHTML = forecastHtml;
}


// GET FORECAST

function getForecast(coordinates) {
  let apiUrl = `https://api.shecodes.io/weather/v1/forecast?lon=${coordinates.longitude}&lat=${coordinates.latitude}&key=${apiKey}&units=metric`;

  axios
    .get(apiUrl)
    .then(displayForecast)
    .catch(function (error) {
      console.log("Forecast error:", error);
    });
}


// SEARCH FOR A CITY

function handleSearchSubmit(event) {
  event.preventDefault();

  let cityInput = document.querySelector("#search-input");

  searchCity(cityInput.value);
}


// GET CURRENT WEATHER

function searchCity(city) {
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${encodeURIComponent(city)}&key=${apiKey}&units=metric`;

  let errorElement = document.querySelector("#error-message");

  errorElement.innerHTML = "";
  errorElement.classList.remove("show");

  axios
    .get(apiUrl)
    .then(function (response) {

      // CHECK THAT THE CITY NAME EXISTS

      if (
        !response.data.city ||
        typeof response.data.city !== "string" ||
        response.data.city.trim() === "" ||
        response.data.city.toLowerCase() === "undefined"
      ) {
        throw new Error("Invalid city name");
      }

      refreshWeather(response);

    })
    .catch(function (error) {

      console.log("Search error:", error);

      errorElement.innerHTML =
        "⚠️ City not found. Please check the spelling and try again.";

      errorElement.classList.add("show");

    });
}


// DISPLAY CURRENT WEATHER

function refreshWeather(response) {

  let errorElement = document.querySelector("#error-message");

  errorElement.innerHTML = "";
  errorElement.classList.remove("show");

  // CITY NAME

  let cityName = document.querySelector("#current-city");

  if (response.data.city) {
    cityName.innerHTML = response.data.city;
  }

  // TEMPERATURE

  let temperature = Math.round(response.data.temperature.current);

  let temperatureElement = document.querySelector("#temperature");
  temperatureElement.innerHTML = temperature;

  // WEATHER DESCRIPTION

  let descriptionElement = document.querySelector("#description");
  descriptionElement.innerHTML = response.data.condition.description;

  // HUMIDITY

  let humidityElement = document.querySelector("#humidity");
  humidityElement.innerHTML = `${response.data.temperature.humidity}%`;

  // WIND SPEED

  let windSpeedElement = document.querySelector("#wind-speed");
  windSpeedElement.innerHTML = `${response.data.wind.speed} km/h`;

  // WEATHER ICON

  let iconElement = document.querySelector("#icon");

  iconElement.src = response.data.condition.icon_url;
  iconElement.style.display = "block";

  // GET FORECAST

  getForecast(response.data.coordinates);
}


// SEARCH BUTTON EVENT LISTENER

let searchForm = document.querySelector("#search-form");

searchForm.addEventListener("submit", handleSearchSubmit);


// DEFAULT CITY

searchCity("Paris");