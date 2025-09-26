import React from "react";
import "./Forecast.css";
import { format } from "date-fns";
import { vi } from "date-fns/locale";

function Forecast({ data }) {
  if (!data || !data.list) return null;

  // Group forecast data by day
  const dailyForecasts = data.list.reduce((acc, item) => {
    const date = format(new Date(item.dt * 1000), "yyyy-MM-dd");
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {});

  // Lấy 5 ngày gần nhất
  const sortedDates = Object.keys(dailyForecasts).sort();
  const nextFiveDays = sortedDates.slice(0, 5);

  return (
    <div className="forecast-container">
      <h3>Dự báo 5 ngày tới</h3>
      <div className="forecast-grid">
        {nextFiveDays.map((dateKey) => {
          const dayData = dailyForecasts[dateKey];
          // Lấy dữ liệu của buổi trưa (khoảng 12h-15h) hoặc dữ liệu đầu tiên trong ngày
          const representativeData =
            dayData.find((item) => {
              const hour = new Date(item.dt * 1000).getHours();
              return hour >= 12 && hour <= 15;
            }) || dayData[0];

          if (!representativeData) return null;

          const forecastDate = new Date(representativeData.dt * 1000);
          const formattedDay = format(forecastDate, "EEEE, dd/MM", {
            locale: vi,
          });
          const iconUrl = `https://openweathermap.org/img/wn/${representativeData.weather[0].icon}@2x.png`;

          return (
            <div key={dateKey} className="forecast-day-card">
              <p className="forecast-date">{formattedDay}</p>
              <img
                src={iconUrl}
                alt={representativeData.weather[0].description}
                className="forecast-icon"
              />
              <p className="forecast-temp">
                {Math.round(representativeData.main.temp)}°C
              </p>
              <p className="forecast-description">
                {representativeData.weather[0].description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Forecast;
