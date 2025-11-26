global.fetch = jest.fn();

// Função de lógica simulada para teste (não altera app.js)
async function getWeatherData(city) {
  if (!city || city.trim() === "") {
    throw new Error("Digite o nome de uma cidade.");
  }

  try {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("Cidade não encontrada.");
    }

    const { latitude, longitude, name, country } = geoData.results[0];
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weatherData = await weatherRes.json();

    if (!weatherData.current_weather) {
      throw new Error("Erro ao buscar dados.");
    }

    return { name, country, ...weatherData.current_weather, daily: weatherData.daily };

  } catch (error) {
    // só lança erro genérico se for realmente uma falha inesperada
    if (error.message === "Cidade não encontrada." || error.message === "Digite o nome de uma cidade.") {
      throw error;
    }
    throw new Error("Erro ao buscar dados.");
  }
}

describe("getWeatherData - casos de sucesso e falha", () => {
  beforeEach(() => {
    fetch.mockReset();
  });

  it(" Cidade válida retorna dados meteorológicos", async () => {
    const mockGeoResponse = {
      results: [{ latitude: -22.3, longitude: -47.4, name: "Araras", country: "Brasil" }]
    };
    const mockWeatherResponse = {
      current_weather: { temperature: 27, windspeed: 12.8, weathercode: 2 },
      daily: {
        time: [
          "2025-11-26",
          "2025-11-27",
          "2025-11-28",
          "2025-11-29",
          "2025-11-30",
          "2025-12-01"
        ],
        temperature_2m_max: [29.2, 30, 32.9, 35.1, 36.6, 31],
        temperature_2m_min: [12.9, 14.5, 16.8, 17, 17.6, 22.3],
        weathercode: [3, 3, 1, 3, 3, 96]
      }
    };

    fetch
      .mockResolvedValueOnce({ json: async () => mockGeoResponse })
      .mockResolvedValueOnce({ json: async () => mockWeatherResponse });

    const result = await getWeatherData("Araras");

    expect(result).toEqual({
  name: "Araras",
  country: "Brasil",
  temperature: 27,
  windspeed: 12.8,
  weathercode: 2,
  daily: {
    time: [
      "2025-11-26",
      "2025-11-27",
      "2025-11-28",
      "2025-11-29",
      "2025-11-30",
      "2025-12-01"
    ],
    temperature_2m_max: [29.2, 30, 32.9, 35.1, 36.6, 31],
    temperature_2m_min: [12.9, 14.5, 16.8, 17, 17.6, 22.3],
    weathercode: [3, 3, 1, 3, 3, 96]
  }
});


    expect(mockWeatherResponse.daily.time.length).toBeGreaterThan(0);
  });

  it(" Nome de cidade inexistente lança exceção tratada", async () => {
    const mockGeoResponse = { results: [] };
    fetch.mockResolvedValueOnce({ json: async () => mockGeoResponse });

    await expect(getWeatherData("CidadeFake")).rejects.toThrow("Cidade não encontrada.");
  });

  it(" Entrada vazia retorna erro de validação", async () => {
    await expect(getWeatherData("")).rejects.toThrow("Digite o nome de uma cidade.");
  });

  it(" Falha da API gera resposta adequada", async () => {
    fetch.mockRejectedValueOnce(new Error("Timeout"));

    await expect(getWeatherData("Araras")).rejects.toThrow("Erro ao buscar dados.");
  });
 
});

 describe("getWeatherData - cenários adicionais", () => {
  beforeEach(() => {
    fetch.mockReset();
  });

  it(" Limite de requisições da API excedido", async () => {
    // Simula erro 429 (Too Many Requests)
    fetch.mockRejectedValueOnce(new Error("429 Too Many Requests"));

    await expect(getWeatherData("Araras")).rejects.toThrow("Erro ao buscar dados.");
  });

  it(" Conexão de rede lenta/instável", async () => {
    // Simula timeout ou falha de rede
    fetch.mockRejectedValueOnce(new Error("Network timeout"));

    await expect(getWeatherData("Araras")).rejects.toThrow("Erro ao buscar dados.");
  });

  it(" Mudança inesperada no formato da resposta JSON", async () => {
    const mockGeoResponse = {
      // resposta inesperada: sem 'results'
      wrongField: [{ lat: -22.3, lon: -47.4 }]
    };

    fetch.mockResolvedValueOnce({ json: async () => mockGeoResponse });

    await expect(getWeatherData("Araras")).rejects.toThrow("Cidade não encontrada.");
    });
  });
