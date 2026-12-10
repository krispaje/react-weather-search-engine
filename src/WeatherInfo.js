import React from "react";
import FormattedDate from "./FormattedDate";
import WeatherTemperature from "./WeatherTemperature";

export default function WeatherInfo(props) {
  return (
    <div className="WeatherInfo">
      <h1>{props.data.city}</h1>
      <ul>
        <li>
          <FormattedDate date={props.data.date} />
        </li>
        <li className="text-capitalize">{props.data.description}</li>
        <li>
          <div className="row mt-3">
            <div className="col-6">
              <div className="clearfix">
                <img
                  src={props.data.iconUrl}
                  alt={props.data.description}
                  alt="Mostly Cloudy"
                  className="float-start"
                />
                <div className="float-start">
                  <WeatherTemperature celsius={props.data.temperature} />
                </div>
              </div>
            </div>
            <div className="col-6 ">
              <ul>
                <li>Humidity: {props.data.humidity}%</li>
                <li>Wind: {Math.round(props.data.wind)} km/h</li>
              </ul>
            </div>
          </div>
        </li>
      </ul>
    </div>
  );
}
