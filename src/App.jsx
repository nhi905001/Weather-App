import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import CurrentWeather from "./components/CurrentWeather";
import Forecast from "./components/Forecast";
import SearchBar from "./components/SearchBar";
import "./App.css";

const API_KEY =
  import.meta.env.VITE_OPENWEATHER_API_KEY ||
  "4de20bdaf4be3b60b2d46893a296de63";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("");

  const fetchWeatherData = useCallback(async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      // Fetch current weather
      const currentWeatherRes = await axios.get(
        `${BASE_URL}/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=vi`
      );
      setWeatherData(currentWeatherRes.data);

      // Fetch 5-day / 3-hour forecast
      const forecastRes = await axios.get(
        `${BASE_URL}/forecast?q=${cityName}&appid=${API_KEY}&units=metric&lang=vi`
      );
      setForecastData(forecastRes.data);
      console.log(
        `${BASE_URL}/forecast?q=${cityName}&appid=${API_KEY}&units=metric&lang=vi`
      );

      localStorage.setItem("lastCity", cityName); // Lưu thành phố cuối cùng
      setCity(cityName); // Cập nhật state city
    } catch (err) {
      console.error("Error fetching weather data:", err);
      if (err.response && err.response.status === 404) {
        setError("Không tìm thấy thành phố. Vui lòng thử lại.");
      } else {
        setError("Đã xảy ra lỗi khi lấy dữ liệu thời tiết.");
      }
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // HÃY TẠM THỜI COMMENT TOÀN BỘ LOGIC API CALL

    const lastCity = localStorage.getItem("lastCity");
    if (lastCity) {
      fetchWeatherData(lastCity);
    } else {
      fetchWeatherData("Hanoi"); // Lỗi có thể xảy ra ở đây
    }

    console.log("App mounted, API call temporarily disabled.");
  }, [fetchWeatherData]);

  const handleSearch = (searchCity) => {
    fetchWeatherData(searchCity);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Weather App</h1>
      </header>
      <main>
        <SearchBar onSearch={handleSearch} />
        {city && (
          <p className="current-city-status">
            Thời tiết hiện tại cho: <strong>{city}</strong>
          </p>
        )}

        {loading && <p className="message">Đang tải dữ liệu thời tiết...</p>}
        {error && <p className="error-message">{error}</p>}

        {weatherData && !loading && !error && (
          <div className="weather-display">
            <CurrentWeather data={weatherData} />
            <Forecast data={forecastData} />
          </div>
        )}
        {!weatherData && !loading && !error && (
          <p className="message">Nhập tên thành phố để xem thời tiết.</p>
        )}
      </main>
    </div>
  );
}

export default App;
