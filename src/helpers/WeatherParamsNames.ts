import { WeatherParams } from '../types/types';

export const WeatherParamsNames: Record<WeatherParams, string> = {
  weathercode: "Weather Code",
  temperature_2m_max: "Maximum Temperature",
  temperature_2m_min: "Minimum Temperature",
  apparent_temperature_max: "Maximum Apparent Temperature",
  apparent_temperature_min: "Minimum Apparent Temperature",
  sunrise: "Sunrise",
  sunset: "Sunset",
  precipitation_sum: "Total Precipitation",
  rain_sum: "Total Rain",
  showers_sum: "Total Showers",
  snowfall_sum: "Total Snowfall",
  precipitation_hours: "Precipitation Hours",
  windspeed_10m_max: "Maximum Wind Speed",
  windgusts_10m_max: "Maximum Wind Gusts",
  winddirection_10m_dominant: "Dominant Wind Direction",
  shortwave_radiation_sum: "Solar Radiation",
  et0_fao_evapotranspiration: "Evapotranspiration",
};