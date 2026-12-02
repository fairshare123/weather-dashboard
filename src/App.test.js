import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";

// These tests replace fetch with fake answers, so they run without the internet.

function weatherResponse(temperature, wind, code) {
  return {
    ok: true,
    status: 200,
    json: async () => ({
      current: { temperature_2m: temperature, wind_speed_10m: wind, weather_code: code, time: "2026-12-02T11:00" },
    }),
  };
}

afterEach(() => jest.restoreAllMocks());

test("shows Seoul's weather after loading", async () => {
  jest.spyOn(global, "fetch").mockResolvedValue(weatherResponse(18.4, 9.2, 2));
  render(<App />);

  expect(screen.getByText(/Loading the weather/)).toBeInTheDocument();
  expect(await screen.findByText("Partly cloudy")).toBeInTheDocument();
  expect(screen.getByText("18.4")).toBeInTheDocument();
  expect(screen.getByText("Wind 9.2 km/h")).toBeInTheDocument();
});

test("searches a city with the geocoding endpoint", async () => {
  jest.spyOn(global, "fetch").mockImplementation(async (url) => {
    if (url.includes("geocoding-api")) {
      return { ok: true, status: 200, json: async () => ({ results: [{ name: "Busan", country: "South Korea", latitude: 35.1, longitude: 129 }] }) };
    }
    return url.includes("latitude=35.1") ? weatherResponse(12, 20, 61) : weatherResponse(18.4, 9.2, 2);
  });
  render(<App />);
  await screen.findByText("Partly cloudy");

  fireEvent.change(screen.getByLabelText("City"), { target: { value: "Busan" } });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(await screen.findByText("Light rain")).toBeInTheDocument();
  expect(screen.getByText("Busan, South Korea")).toBeInTheDocument();
});

test("explains when a city can't be found", async () => {
  jest.spyOn(global, "fetch").mockImplementation(async (url) =>
    url.includes("geocoding-api") ? { ok: true, status: 200, json: async () => ({}) } : weatherResponse(18.4, 9.2, 2)
  );
  render(<App />);
  await screen.findByText("Partly cloudy");

  fireEvent.change(screen.getByLabelText("City"), { target: { value: "Atlantisss" } });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));

  expect(await screen.findByText(/couldn't find a city called "Atlantisss"/)).toBeInTheDocument();
});

test("rejects bad coordinates before asking the API", async () => {
  jest.spyOn(global, "fetch").mockResolvedValue(weatherResponse(18.4, 9.2, 2));
  render(<App />);
  await screen.findByText("Partly cloudy");

  fireEvent.click(screen.getByRole("button", { name: "Coordinates" }));
  fireEvent.change(screen.getByLabelText("Latitude"), { target: { value: "120" } });
  fireEvent.change(screen.getByLabelText("Longitude"), { target: { value: "10" } });
  fireEvent.click(screen.getByRole("button", { name: "Show weather" }));

  expect(screen.getByText("Latitude must be between -90 and 90.")).toBeInTheDocument();
});

test("shows friendly messages for no internet and the rate limit", async () => {
  const fetchMock = jest.spyOn(global, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));
  render(<App />);
  expect(await screen.findByText(/Check your internet connection/)).toBeInTheDocument();

  fetchMock.mockResolvedValue({ ok: false, status: 429, json: async () => ({}) });
  fireEvent.click(screen.getByRole("button", { name: "Busan" }));
  await waitFor(() => expect(screen.getByText(/rate limit/)).toBeInTheDocument());
});
