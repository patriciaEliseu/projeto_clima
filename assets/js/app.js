const weatherDescriptions = {
  0: { text: "Céu limpo", icon: "wi-day-sunny" },
  1: { text: "Principalmente claro", icon: "wi-day-sunny-overcast" },
  2: { text: "Parcialmente nublado", icon: "wi-day-cloudy" },
  3: { text: "Nublado", icon: "wi-cloudy" },
  45: { text: "Neblina", icon: "wi-fog" },
  48: { text: "Neblina com gelo", icon: "wi-fog" },
  51: { text: "Chuvisco leve", icon: "wi-sprinkle" },
  53: { text: "Chuvisco moderado", icon: "wi-showers" },
  55: { text: "Chuvisco intenso", icon: "wi-rain" },
  61: { text: "Chuva leve", icon: "wi-rain-mix" },
  63: { text: "Chuva moderada", icon: "wi-rain" },
  65: { text: "Chuva forte", icon: "wi-rain-wind" },
  71: { text: "Neve leve", icon: "wi-snow" },
  73: { text: "Neve moderada", icon: "wi-snow" },
  75: { text: "Neve forte", icon: "wi-snowflake-cold" },
  80: { text: "Aguaceiro leve", icon: "wi-showers" },
  81: { text: "Aguaceiro moderado", icon: "wi-rain" },
  82: { text: "Aguaceiro forte", icon: "wi-rain-wind" },
  95: { text: "Trovoada", icon: "wi-thunderstorm" },
  96: { text: "Trovoada com granizo leve", icon: "wi-storm-showers" },
  99: { text: "Trovoada com granizo forte", icon: "wi-hail" }
};

function showHome() {
  document.getElementById("homeView").style.display = "block";
  document.getElementById("weatherView").style.display = "none";
}

 window.addEventListener("DOMContentLoaded", () => {
    const hour = new Date().getHours();
    document.body.className = hour >= 6 && hour < 18 ? "day" : "night";
  });


async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultDiv = document.getElementById("weatherResult");

  if (!city) {
    alert("Digite o nome de uma cidade.");
    return;
  }

  try {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      resultDiv.innerHTML = "Cidade não encontrada.";
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`);

    const weatherData = await weatherRes.json();

    const weather = weatherData.current_weather;
    const condition = weatherDescriptions[weather.weathercode] || { text: "Condição desconhecida", icon: "wi-na" };

    const now = new Date();
    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    const formattedDate = now.toLocaleDateString("pt-BR", options);

    const hour = now.getHours();
    document.body.className = hour >= 6 && hour < 18 ? "day" : "night";

   resultDiv.innerHTML = `
  <div>
    <div style="font-size: 24px; font-weight: bold;">${name}, ${country}</div>
    <i class="wi ${condition.icon}"></i>
    <div style="margin-bottom: 10px;">${condition.text}</div>
    <div style="font-size: 48px;">${weather.temperature}°</div>
    <div>${formattedDate}</div>
  </div>
`;

// Previsão dos próximos dias
const daily = weatherData.daily;
let forecastHTML = "<h3>Próximos Dias</h3>";

for (let i = 1; i < daily.time.length; i++) {
  const date = new Date(daily.time[i]);
  const day = date.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  const max = daily.temperature_2m_max[i];
  const min = daily.temperature_2m_min[i];
  const code = daily.weathercode[i];
  const icon = weatherDescriptions[code]?.icon || "wi-na";
  const text = weatherDescriptions[code]?.text || "Desconhecido";

  forecastHTML += `
    <div class="forecast-day">
      <strong>${day}</strong><br/>
      <i class="wi ${icon}"></i> ${text}<br/>
      ${max}° / ${min}°
    </div>
  `;
}

resultDiv.innerHTML += `<div>${forecastHTML}</div>`;

    document.getElementById("homeView").style.display = "none";
    document.getElementById("weatherView").style.display = "block";

  } catch (error) {
    console.error(error);
    resultDiv.innerHTML = "Erro ao buscar dados.";
  }

 

}
