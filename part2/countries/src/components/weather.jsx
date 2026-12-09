import { useState, useEffect } from "react";
import axios from "axios";

const Weather = ({ capital }) => {
  const [weather, setWeather] = useState(null);
  const apiKey = import.meta.env.VITE_SOME_KEY;

  useEffect(() => {
    if (!capital || !apiKey) return;

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          capital,
        )}&units=metric&appid=${apiKey}`,
      )
      .then((response) => {
        setWeather(response.data);
      })
      .catch((error) => {
        console.error("Failed to fetch weather:", error);
      });
  }, [capital, apiKey]);

  if (!weather) {
    return null;
  }

  const iconCode = weather.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  return (
    <div>
      <h2>Weather in {capital}</h2>
      <div>Temperature {weather.main.temp} Celsius</div>
      <img src={iconUrl} alt={weather.weather[0].description} />
      <div>Wind {weather.wind.speed} m/s</div>
    </div>
  );
};

export default Weather;
