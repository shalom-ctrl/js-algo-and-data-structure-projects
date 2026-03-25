const button = document.getElementById("get-weather-btn");
const select = document.getElementById("city-select");

const locationEl = document.getElementById("location");
const iconEl = document.getElementById("weather-icon");
const mainEl = document.getElementById("weather-main");
const tempEl = document.getElementById("main-temperature");
const feelsEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const gustEl = document.getElementById("wind-gust");

async function getWeather(city) {
  try {
    const res = await fetch(`https://weather-proxy.freecodecamp.rocks/api/city/${city}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    return undefined;
  }
}

async function showWeather(city) {
  const data = await getWeather(city);

  if (!data) {
    alert("Something went wrong, please try again later.");
    return;
  }

  const safe = (val) => val ?? "N/A";

  locationEl.textContent = safe(data.name);
  mainEl.textContent = safe(data.weather?.[0]?.main);
  tempEl.textContent = safe(data.main?.temp);
  feelsEl.textContent = safe(data.main?.feels_like);
  humidityEl.textContent = safe(data.main?.humidity);
  windEl.textContent = safe(data.wind?.speed);
  gustEl.textContent = safe(data.wind?.gust);

  iconEl.src = data.weather?.[0]?.icon || "";
}

button.addEventListener("click", () => {
  const city = select.value;

  if (!city) return;

  showWeather(city);
});