import WeatherIcon from "./WeatherIcon";
import { describeWeather } from "../utils/weatherCodes";

// Shows the place, temperature, description and wind speed,
// or a loading / error message instead.

function WeatherCard({ place, weather, loading, error }) {
  if (error) {
    return (
      <div className="weather-card status error" role="alert">
        <p className="status-title">Something went wrong</p>
        <p>{error}</p>
      </div>
    );
  }

  if (loading && !weather) {
    return (
      <div className="weather-card status" role="status">
        <span className="spinner" aria-hidden="true"></span>
        <p>Loading the weather…</p>
      </div>
    );
  }

  if (!weather) return null;

  const { text, icon } = describeWeather(weather.code);

  return (
    <article className={loading ? "weather-card is-updating" : "weather-card"} aria-live="polite" aria-busy={loading}>
      <div className="card-top">
        <div>
          <h2 className="place">{place}</h2>
          <p className="updated">Updated {weather.time.replace("T", " ")} (local time)</p>
        </div>
        <WeatherIcon type={icon} />
      </div>

      <p className="temperature">
        {weather.temperature.toFixed(1)}
        <span> °C</span>
      </p>
      <p className="description">{text}</p>
      <p className="wind">Wind {weather.windSpeed.toFixed(1)} km/h</p>

      {loading && <p className="updating-note">Updating…</p>}
    </article>
  );
}

export default WeatherCard;
