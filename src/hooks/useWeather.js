import { useEffect, useState } from "react";
import { fetchCurrentWeather } from "../utils/api";

// Fetches the weather with useEffect every time the coordinates change.
// Returns { weather, loading, error } for the components to show.

function useWeather(latitude, longitude) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (latitude === null || longitude === null) return;

    // AbortController lets us cancel this request if the coordinates change
    // again before it finishes, so an old answer never replaces a newer one.
    const controller = new AbortController();

    setLoading(true);
    setError("");

    fetchCurrentWeather(latitude, longitude, controller.signal)
      .then((data) => setWeather(data))
      .catch((err) => {
        if (err.name !== "AbortError") {
          setWeather(null);
          setError(err.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // Cleanup: runs before the next fetch, or when the component disappears
    return () => controller.abort();
  }, [latitude, longitude]);

  return { weather, loading, error };
}

export default useWeather;
