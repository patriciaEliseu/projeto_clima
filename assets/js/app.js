async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) return alert("Por favor, digite uma cidade.");

  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

  try {
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      document.getElementById("weatherResult").innerHTML = "Cidade não encontrada.";
      return;
    }

    const { latitude, longitude } = geoData.results[0];
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();

    const weather = weatherData.current_weather;
    document.getElementById("weatherResult").innerHTML = `
      <h2>${city}</h2>
      <p>Temperatura: ${weather.temperature}°C</p>
      <p>Vento: ${weather.windspeed} km/h</p>
      <p>Condição: ${weather.weathercode}</p>
    `;
  } catch (error) {
    console.error(error);
    document.getElementById("weatherResult").innerHTML = "Erro ao buscar dados.";
  }
}
