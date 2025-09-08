import React, { useState } from 'react';

export default function Weather() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);


  
  const showData = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    try {
      setError("");
      setLoading(true);
    setWeather(null);
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=4c71d9d0da5dcf3b33ce2c631c33f61f&units=metric`;
      const res = await fetch(url);
      const result = await res.json();
    if (result.cod !== 200) {
        setLoading(false);
        setWeather(null);
        setError(result.message || "City not found");
        return
    }
      setWeather(result)
      setLoading(false)
    }
    catch(err){
        setWeather(null)
        setLoading(false);
        setError("failed to fetch the city",err);


    }
    }

  return (
    <>
<div className="App">
  <h1>Weather App</h1>

  <input
    type="text"
    value={city}
    onChange={(e) => setCity(e.target.value)}
    placeholder="Enter a city name"
  />
  <button onClick={showData}>Fetch</button>

  {loading && <p>Loading ....</p>}
  {error && <p className="error">{error}</p>}

  {weather && (
    <div className="weather-card">
      <h2>{weather.name}</h2>
      <p>Temperature: {weather.main.temp} °C</p>
      <p>Weather: {weather.weather[0].description}</p>
    </div>
  )}
</div>

    </>
  );
}