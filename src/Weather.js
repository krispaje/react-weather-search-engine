import React, { useState } from "react";

import axios from "axios";
import WeatherInfo from "./WeatherInfo";
import "./Weather.css";

export default function Weather(props) {
  const [weatherData, setWeatherData] = useState({ ready: false });
  const [city, setCity] = useState(props.defaultCity);

  function handleResponse(response) {
    setWeatherData({
      ready: true,
      temperature: response.data.temperature.current,
      wind: response.data.wind.speed,

      date: new Date(response.data.time * 1000),
      city: response.data.city,
      description: response.data.condition.description,
      humidity: response.data.temperature.humidity,

      iconUrl:
        "https://www.gstatic.com/weather/conditions/v4/svg/partly_cloudy_light.svg",
    });
  }
  function search() {
    const apiKey = "9c764o4f1faeb3c3bct46f73f94b0e7b";

    let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
    axios.get(apiUrl).then(handleResponse);
  }
  if (weatherData.ready) {
    function handleSubmit(event) {
      event.preventDefault();
      search();
    }
    function handleCityChange(event) {
      setCity(event.target.value);
    }
    return (
      <div className="Weather">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-9">
              <input
                type="search"
                placeholder="Enter a city..."
                className="form-control"
                autoFocus="on"
                onChange={handleCityChange}
              />
            </div>
            <div className="col-3">
              <input
                type="submit"
                value="Search"
                className="btn btn-primary w-100"
              />
            </div>
          </div>
        </form>
        <WeatherInfo data={weatherData} />
      </div>
    );
  } else {
    search();
    return "Loading...";
  }
}
