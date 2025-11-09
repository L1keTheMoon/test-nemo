import { useState } from "react";
import Weather from "./components/Weather";
import { type ActiveWeatherParameters, WeatherParams } from "./types/types";
import { WeatherParamsNames } from "./helpers/WeatherParamsNames";
import "./App.css";

const DEFAULT_PARAMS = { rain_sum: true, snowfall_sum: true };

function App() {
  const [variables, setVariables] =
    useState<ActiveWeatherParameters>(DEFAULT_PARAMS);

  return (
    <div className="main">
      <div>
        <select
          name="weather-parameters"
          onChange={(e) =>
            setVariables({ ...variables, [e.target.value]: true })
          }
          defaultValue=""
        >
          <option disabled value="">
            Choose weather parameters
          </option>
          {Object.values(WeatherParams).map((el) => (
            <option value={el} key={el} disabled={el in variables}>
              {WeatherParamsNames[el]}
            </option>
          ))}
        </select>
      </div>
      <Weather
        lat={55.751244}
        long={37.618423}
        variables={Object.keys(variables) as WeatherParams[]}
        setVariables={setVariables}
      />
    </div>
  );
}

export default App;
