
   import React, { useState } from "react";
import "./App.css";
 const App = ()=> {
  const [input, setInput] = useState("");
  const [isloading, setIsloading] = useState(false);
   const [error, setError] = useState("");
   const [weatherdata, setWeatherdata] = useState(null)
 const handleWeather = async (input) => {
  if (!input.trim()) {
    setError("Please enter a city name");
    return;
  }

  setIsloading(true);     // Loading start
  setError("");           // Old error clear
  setWeatherdata(null);   // Old data clear

  const API_KEY = "f6b7e386980a6737728039c2b5f609c6"
    const apiLink = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${API_KEY}`;

  const response = await fetch(apiLink);
  const data = await response.json();

  if (data.cod === "404") {
    setError("City not found");
    setIsloading(false);
    return;
  }

  setWeatherdata(data);
  setIsloading(false);
};

  return (
    <div>
      <input
        type="text"
        placeholder="Search city..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={() => handleWeather(input)}>Cheak</button>
      <div>
    
        {error && <p className="error">{error}</p>}
        {isloading && <p>Loading...</p>}
        {weatherdata && (
          <div className="weather-card fade-in">

            <h1>
              {weatherdata.name}, {weatherdata.sys.country}
            </h1>

            <img
              src={`https://openweathermap.org/img/wn/${weatherdata.weather[0].icon}@4x.png`}
              alt="weather"
            />

            <h2>{Math.round(weatherdata.main.temp - 273.15)}°C</h2>
            <h3 className="condition">{weatherdata.weather[0].main}</h3>

            <div className="details">
              <h3>Humidity: {weatherdata.main.humidity}%</h3>
              <h3>Wind: {weatherdata.wind.speed} km/h</h3>
              <h3>Feels Like: {Math.round(weatherdata.main.feels_like - 273.15)}°C</h3>
            </div>
          </div>
        )}
        </div>
    </div>
  );
};
export default App;
