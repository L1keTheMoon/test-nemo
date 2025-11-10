/* tslint:disable */
// @ts-nocheck
import { type FC, Dispatch, SetStateAction } from "react";
import useGetWeather from "../api/useGetWeather";
import {
  type WetherQueryParams,
  ActiveWeatherParameters,
} from "../types/types";
import { WeatherParamsNames } from "../helpers/WeatherParamsNames";
import "./styles.css";

interface WeatherProps extends WetherQueryParams {
  setVariables: Dispatch<SetStateAction<ActiveWeatherParameters>>;
}

const Weather: FC<WeatherProps> = ({ lat, long, variables, setVariables }) => {
  const { weather, isLoading, isError } = useGetWeather({
    lat,
    long,
    variables,
  });

  if (isLoading) {
    return <h2>Loading...</h2>;
  } else if (isError) {
    return <h2>An error occurred</h2>;
  } else if (!weather || !weather.daily || !weather.daily.time) {
    return <h2>No data to display</h2>;
  } else {
    return (
      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            <td>Date</td>
            {variables.map((variable) => (
              <td key={variable}>
                {WeatherParamsNames[variable]}
                <button
                  onClick={() => {
                    setVariables((prev) => {
                      const newVariables = { ...prev };
                      delete newVariables[variable];
                      return newVariables;
                    });
                  }}
                >
                  ✖
                </button>
              </td>
            ))}
          </tr>
        </thead>
        <tbody>
          {weather.daily.time.map((time, index) => (
            <tr key={time}>
              <td>
                {new Date(time).toLocaleString("en-US", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </td>
              {variables.map((variable) => {
                if (weather.daily[variable]) {
                  let data = "";
                  if (weather.daily_units[variable]?.includes("iso")) {
                    const date = new Date(weather.daily[variable][index]);
                    if (isNaN(date.valueOf())) {
                      data = String(weather.daily[variable][index]);
                    } else {
                      data = date.toLocaleString("en-US", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        hour: "numeric",
                        minute: "numeric",
                      });
                    }
                  } else {
                    data = `${weather.daily[variable][index]} ${weather.daily_units[variable]}`;
                  }
                  return <td key={variable}>{data}</td>;
                } else {
                  return false;
                }
              })}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
};

export default Weather;
