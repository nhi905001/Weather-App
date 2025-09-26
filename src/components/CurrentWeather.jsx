import React from "react";
import "./CurrentWeather.css";
import { format } from "date-fns";
import { vi } from "date-fns/locale";

function CurrentWeather({ data }) {
  if (!data) return null;

  const { name, main, weather, wind, dt } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
  const date = new Date(dt * 1000); // API trả về timestamp tính bằng giây
  const formattedDate = format(date, "EEEE, dd/MM/yyyy HH:mm", { locale: vi });

  return (
    <div className="current-weather-card">
      <div className="card-header">
        <h2>{name}</h2>
        <p className="date-time">{formattedDate}</p>
      </div>
      <div className="weather-main">
        <img
          src={iconUrl}
          alt={weather[0].description}
          className="weather-icon"
        />
        <div className="temperature-info">
          <p className="temperature">{Math.round(main.temp)}°C</p>
          <p className="description">{weather[0].description}</p>
        </div>
      </div>
      <div className="weather-details">
        <div className="detail-item">
          <span>Cảm giác như:</span>
          <span>{Math.round(main.feels_like)}°C</span>
        </div>
        <div className="detail-item">
          <span>Độ ẩm:</span>
          <span>{main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span>Tốc độ gió:</span>
          <span>{wind.speed} m/s</span>
        </div>
        <div className="detail-item">
          <span>Áp suất:</span>
          <span>{main.pressure} hPa</span>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;
