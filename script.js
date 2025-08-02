const apiKey = "6b262f762b9b2127cb826fb8e5643e08"; // Use your OpenWeatherMap key

// Get weather by city input
async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) return alert("Please enter a city name.");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  fetchWeather(url, city); // Pass the searched city
}

// Get weather using user’s location (GPS)
function getWeatherByLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
      fetchWeather(url); // Don’t pass city — use what API returns
    });
  } else {
    alert("Geolocation not supported by this browser.");
  }
}

// Fetch and display weather
async function fetchWeather(url, manualCity = "") {
  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      showError("City not found. Please check the spelling.");
      return;
    }

    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
    const cityName = manualCity || `${data.name}, ${data.sys.country}`; // Fix: show typed city name if provided

    document.getElementById("weatherCard").innerHTML = `
      <h2>${cityName}</h2>
      <img src="${iconUrl}" alt="Weather Icon" class="weather-icon" />
      <p><strong>${data.weather[0].main}</strong> – ${data.weather[0].description}</p>
      <p>🌡️ Temp: ${data.main.temp}°C (Feels like ${data.main.feels_like}°C)</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>💨 Wind: ${data.wind.speed} m/s</p>
    `;

    document.getElementById("weatherCard").classList.remove("hidden");

    updateBackground(data.weather[0].main.toLowerCase());

  } catch (err) {
    showError("Something went wrong. Please try again.");
    console.error(err);
  }
}

// Error display
function showError(message) {
  const card = document.getElementById("weatherCard");
  card.innerHTML = `<p style="color: red;">${message}</p>`;
  card.classList.remove("hidden");
}

// Change background color based on weather
function updateBackground(condition) {
  const body = document.body;
  switch (condition) {
    case 'clear':
      body.style.background = 'linear-gradient(to top right, #fbc2eb, #a6c1ee)';
      break;
    case 'clouds':
      body.style.background = 'linear-gradient(to top right, #bdc3c7, #2c3e50)';
      break;
    case 'rain':
    case 'drizzle':
      body.style.background = 'linear-gradient(to top right, #314755, #26a0da)';
      break;
    case 'snow':
      body.style.background = 'linear-gradient(to top right, #e6dada, #274046)';
      break;
    case 'thunderstorm':
      body.style.background = 'linear-gradient(to top right, #0f2027, #203a43, #2c5364)';
      break;
    default:
      body.style.background = 'linear-gradient(to right top, #1f4037, #99f2c8)';
  }
}