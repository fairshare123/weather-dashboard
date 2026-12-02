import { useState } from "react";
import LocationForm from "./components/LocationForm";
import WeatherCard from "./components/WeatherCard";
import useWeather from "./hooks/useWeather";
import "./App.css";

// Starts on Seoul. Changing the place changes the coordinates,
// and useWeather's useEffect fetches the new weather.
const START = { name: "Seoul, South Korea", latitude: 37.5665, longitude: 126.978 };

function App() {
  const [place, setPlace] = useState(START);
  const { weather, loading, error } = useWeather(place.latitude, place.longitude);

  return (
    <div className="app">
      <header className="app-header">
        <span className="tag">Week 12 · React effects</span>
        <h1>
          Weather <em>Dashboard</em>
        </h1>
        <p>Live weather from Open-Meteo, by Dipika Aryal</p>
      </header>

      <main className="layout">
        <LocationForm onLocation={setPlace} />

        <div className="weather-area">
          <WeatherCard place={place.name} weather={weather} loading={loading} error={error} />
          <p className="coords">
            Latitude {place.latitude} · Longitude {place.longitude}
          </p>
        </div>
      </main>

      <footer className="app-footer">
        <p>Dipika Aryal · Web Programming © 2026</p>
        <p className="credit">
          Weather data by <a href="https://open-meteo.com/">Open-Meteo.com</a>
        </p>
      </footer>
    </div>
  );
}

export default App;
