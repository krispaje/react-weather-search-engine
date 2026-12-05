import React, { useState } from "react";
import FormattedDate from "./FormattedDate";
import axios from "axios";
import "./Weather.css";

export default function Weather(props) {
  const [weatherData, setWeatherData] = useState({ ready: false });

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

  if (weatherData.ready) {
    return (
      <div className="Weather">
        <form>
          <div className="row">
            <div className="col-9">
              <input
                type="search"
                placeholder="Enter a city..."
                className="form-control"
                autoFocus="on"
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
        <h1>{weatherData.city}</h1>
        <ul>
          <li>
            <FormattedDate date={weatherData.date} />
          </li>
          <li className="text-capitalize">{weatherData.description}</li>
          <li>
            <div className="row mt-3">
              <div className="col-6">
                <div className="clearfix">
                  <img
                    src={weatherData.iconUrl}
                    alt={weatherData.description}
                    alt="Mostly Cloudy"
                    className="float-start"
                  />
                  <div className="float-start">
                    <span className="temperature">
                      {Math.round(weatherData.temperature)}
                    </span>
                    <span className="unit">°C</span>
                  </div>
                </div>
              </div>
              <div className="col-6 ">
                <ul>
                  <li>Humidity: {weatherData.humidity}%</li>
                  <li>Wind: {Math.round(weatherData.wind)} km/h</li>
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </div>
    );
  } else {
    const apiKey = "9c764o4f1faeb3c3bct46f73f94b0e7b";

    let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${props.defaultCity}&key=${apiKey}&units=metric`;
    axios.get(apiUrl).then(handleResponse);
    return "Loading...";
  }
}
