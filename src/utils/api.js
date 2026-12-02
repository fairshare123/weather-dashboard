// All the requests to Open-Meteo live here (free, no API key needed).

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

// Turns a failed response into a clear, friendly error message.
async function checkResponse(response) {
  if (response.ok) return response.json();

  if (response.status === 429) {
    throw new Error("Too many requests right now (rate limit). Please wait a minute and try again.");
  }

  let reason = "";
  try {
    const body = await response.json();
    reason = body.reason || "";
  } catch (error) {
    // the error response had no JSON body
  }

  if (response.status === 400) {
    throw new Error(`Those coordinates aren't valid. ${reason}`.trim());
  }

  throw new Error(`The weather service returned an error (${response.status}). Please try again.`);
}

// fetch() itself fails (instead of returning a response) when there's no internet.
function friendlyNetworkError(error) {
  if (error.name === "AbortError") throw error;
  if (error instanceof TypeError) {
    throw new Error("Can't reach the weather service. Check your internet connection.");
  }
  throw error;
}

// Current temperature, wind speed and weather code for a latitude + longitude
export async function fetchCurrentWeather(latitude, longitude, signal) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: "temperature_2m,wind_speed_10m,weather_code",
    timezone: "auto",
  });

  try {
    const response = await fetch(`${FORECAST_URL}?${params}`, { signal });
    const data = await checkResponse(response);
    return {
      temperature: data.current.temperature_2m,
      windSpeed: data.current.wind_speed_10m,
      code: data.current.weather_code,
      time: data.current.time,
    };
  } catch (error) {
    return friendlyNetworkError(error);
  }
}

// Turns a city name into coordinates (the "geocoding" endpoint)
export async function findCity(name) {
  const params = new URLSearchParams({ name, count: 1, language: "en", format: "json" });

  try {
    const response = await fetch(`${GEOCODING_URL}?${params}`);
    const data = await checkResponse(response);

    if (!data.results || data.results.length === 0) {
      throw new Error(`We couldn't find a city called "${name}". Check the spelling and try again.`);
    }

    const city = data.results[0];
    return {
      name: [city.name, city.country].filter(Boolean).join(", "),
      latitude: city.latitude,
      longitude: city.longitude,
    };
  } catch (error) {
    return friendlyNetworkError(error);
  }
}
