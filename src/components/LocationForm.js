import { useState } from "react";
import { findCity } from "../utils/api";

// Lets you choose a place by city name OR by latitude + longitude,
// or use your own location (bonus: navigator.geolocation).

const QUICK_CITIES = [
  { name: "Seoul, South Korea", latitude: 37.5665, longitude: 126.978 },
  { name: "Seongnam, South Korea", latitude: 37.4386, longitude: 127.1378 },
  { name: "Busan, South Korea", latitude: 35.1796, longitude: 129.0756 },
  { name: "Tokyo, Japan", latitude: 35.6762, longitude: 139.6503 },
];

function LocationForm({ onLocation }) {
  const [mode, setMode] = useState("city");
  const [city, setCity] = useState("");
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleCitySubmit(event) {
    event.preventDefault();
    const name = city.trim();
    if (!name) {
      setMessage("Type a city name first.");
      return;
    }

    setBusy(true);
    setMessage("");
    try {
      onLocation(await findCity(name));
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  function handleCoordsSubmit(event) {
    event.preventDefault();
    const latitude = Number(lat);
    const longitude = Number(lon);

    // Check the numbers before asking the API
    if (lat.trim() === "" || lon.trim() === "" || Number.isNaN(latitude) || Number.isNaN(longitude)) {
      setMessage("Enter both latitude and longitude as numbers.");
      return;
    }
    if (latitude < -90 || latitude > 90) {
      setMessage("Latitude must be between -90 and 90.");
      return;
    }
    if (longitude < -180 || longitude > 180) {
      setMessage("Longitude must be between -180 and 180.");
      return;
    }

    setMessage("");
    onLocation({ name: `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`, latitude, longitude });
  }

  function useMyLocation() {
    if (!("geolocation" in navigator)) {
      setMessage("Your browser can't share its location.");
      return;
    }

    setBusy(true);
    setMessage("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setBusy(false);
        onLocation({
          name: "Your location",
          latitude: Number(position.coords.latitude.toFixed(4)),
          longitude: Number(position.coords.longitude.toFixed(4)),
        });
      },
      () => {
        setBusy(false);
        setMessage("Location access was blocked. Allow it in your browser, or search by city instead.");
      },
      { timeout: 10000 }
    );
  }

  return (
    <section className="location-panel" aria-labelledby="location-title">
      <h2 id="location-title">Choose a place</h2>

      <div className="mode-switch" role="group" aria-label="Search by">
        <button type="button" aria-pressed={mode === "city"} onClick={() => { setMode("city"); setMessage(""); }}>
          City name
        </button>
        <button type="button" aria-pressed={mode === "coords"} onClick={() => { setMode("coords"); setMessage(""); }}>
          Coordinates
        </button>
      </div>

      {mode === "city" ? (
        <form onSubmit={handleCitySubmit} className="search-form" noValidate>
          <label htmlFor="city">City</label>
          <div className="row">
            <input id="city" type="text" value={city} placeholder="Seongnam" onChange={(e) => setCity(e.target.value)} />
            <button type="submit" className="primary" disabled={busy}>
              {busy ? "Searching…" : "Search"}
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleCoordsSubmit} className="search-form" noValidate>
          <div className="row two">
            <div>
              <label htmlFor="lat">Latitude</label>
              <input id="lat" type="text" inputMode="decimal" value={lat} placeholder="37.57" onChange={(e) => setLat(e.target.value)} />
            </div>
            <div>
              <label htmlFor="lon">Longitude</label>
              <input id="lon" type="text" inputMode="decimal" value={lon} placeholder="126.98" onChange={(e) => setLon(e.target.value)} />
            </div>
          </div>
          <button type="submit" className="primary full">Show weather</button>
        </form>
      )}

      {message && <p className="form-message" role="alert">{message}</p>}

      <button type="button" className="locate" onClick={useMyLocation} disabled={busy}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          <circle cx="12" cy="12" r="7" />
        </svg>
        Use my location
      </button>

      <div className="quick">
        <p>Quick picks</p>
        <div className="chips">
          {QUICK_CITIES.map((place) => (
            <button key={place.name} type="button" onClick={() => { setMessage(""); onLocation(place); }}>
              {place.name.split(",")[0]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LocationForm;
