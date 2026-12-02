// Simple line icons drawn with SVG, one for each kind of weather.

const PATHS = {
  sun: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  "cloud-sun": (
    <>
      <path d="M8 4.5V3M3.8 6.3 2.8 5.3M3 10.5H1.5M12.6 6.3l1-1" />
      <path d="M5 11a3.5 3.5 0 0 1 6.8-1.2" />
      <path d="M17.5 20H8a4 4 0 1 1 .8-7.9A5.5 5.5 0 0 1 19 13.5a3.3 3.3 0 0 1-1.5 6.5Z" />
    </>
  ),
  cloud: <path d="M17.5 19H8a5 5 0 1 1 1-9.9A6 6 0 0 1 20 11a4 4 0 0 1-2.5 8Z" />,
  rain: (
    <>
      <path d="M17.5 15H8a5 5 0 1 1 1-9.9A6 6 0 0 1 20 7a4 4 0 0 1-2.5 8Z" />
      <path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3" />
    </>
  ),
  snow: (
    <>
      <path d="M17.5 14H8a5 5 0 1 1 1-9.9A6 6 0 0 1 20 6a4 4 0 0 1-2.5 8Z" />
      <path d="M8 18h.01M12 18h.01M16 18h.01M10 21h.01M14 21h.01" />
    </>
  ),
  storm: (
    <>
      <path d="M17.5 14H8a5 5 0 1 1 1-9.9A6 6 0 0 1 20 6a4 4 0 0 1-2.5 8Z" />
      <path d="m13 14-3 4h4l-3 4" />
    </>
  ),
  fog: (
    <>
      <path d="M17.5 12H8a5 5 0 1 1 1-9.9A6 6 0 0 1 20 4a4 4 0 0 1-2.5 8Z" />
      <path d="M4 16h16M6 20h12" />
    </>
  ),
};

function WeatherIcon({ type }) {
  return (
    <svg
      className="weather-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[type] || PATHS.cloud}
    </svg>
  );
}

export default WeatherIcon;
