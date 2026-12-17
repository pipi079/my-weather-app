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

// Feature 2: Search for a city

function handleSearchSubmit(event) {
  event.preventDefault();

  let cityInput = document.querySelector("#search-input");
  let cityName = document.querySelector("#current-city");

  console.log("Searching for:", cityInput.value);

  cityName.innerHTML = cityInput.value;

  searchCity(cityInput.value);
}

function searchCity(city) {
  let apiKey = "a00ba857cd1c4b1ta40e8eb184dd3fo0";
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;

  console.log(apiUrl);
axios.get(apiUrl).then(refreshWeather);
}
function refreshWeather(response) {
  console.log("City:", response.data.city);
  console.log("Temperature:", response.data.temperature.current);

  let temperature = Math.round(response.data.temperature.current);
  let temperatureElement = document.querySelector("#temperature");

  console.log("Temperature element:", temperatureElement);

  temperatureElement.innerHTML = temperature;
  let descriptionElement = document.querySelector("#description");
descriptionElement.innerHTML = response.data.condition.description;
let humidityElement = document.querySelector("#humidity");
humidityElement.innerHTML = `${response.data.temperature.humidity}%`;
let windSpeedElement = document.querySelector("#wind-speed");
windSpeedElement.innerHTML = `${response.data.wind.speed} km/h`;
let iconElement = document.querySelector("#icon");
iconElement.src = response.data.condition.icon_url;
iconElement.style.display = "block";
}let searchForm = document.querySelector("#search-form");

searchForm.addEventListener("submit", handleSearchSubmit);