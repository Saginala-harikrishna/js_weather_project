const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const statusMessage = document.getElementById('statusMessage');
const weatherInfo = document.getElementById('weatherInfo');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const weatherIcon = document.getElementById('weatherIcon');

// OpenWeatherMap API key - replace with your real key!
const API_KEY = '414c55c24e24b630555f6977e914258f';

searchBtn.addEventListener('click', async () => {
  const city = cityInput.value.trim();
  if (city === '') {
    showError("Please enter a city name.");
    return;
  }
  
  // Reset UI
  statusMessage.textContent = "Loading...";
  statusMessage.style.color = "#333";
  weatherInfo.classList.add('hidden');

  try {
    const data = await fetchWeather(city);
    updateWeatherUI(data);
  } catch (error) {
    showError(error.message);
  }
});

// Fetch weather data using async/await
async function fetchWeather(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
  
  const response = await fetch(apiUrl);
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("City not found.");
    } else {
      throw new Error("Unable to fetch weather data.");
    }
  }
  
  const data = await response.json();
  return data;
}

// Update UI with fetched data
function updateWeatherUI(data) {
  statusMessage.textContent = "";
  weatherInfo.classList.remove('hidden');

  cityName.textContent = data.name;
  temperature.textContent = Math.round(data.main.temp);
  description.textContent = data.weather[0].description;

  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  weatherIcon.alt = data.weather[0].description;
}

// Show error messages
function showError(message) {
  statusMessage.textContent = message;
  statusMessage.style.color = "#e63946";
  weatherInfo.classList.add('hidden');
}

