export interface WetherQueryParams {
  lat: number;
  long: number;
  variables: WeatherParams[];
}

export enum WeatherParams {
  WEATHER_CODE = 'weathercode',
  TEMPERATURE_2M_MAX = 'temperature_2m_max',
  TEMPERATURE_2M_MIN = 'temperature_2m_min',
  APPARENT_TEMPERATURE_MAX = 'apparent_temperature_max',
  APPARENT_TEMPERATURE_MIN = 'apparent_temperature_min',
  SUNRISE = 'sunrise',
  SUNSET = 'sunset',
  PRECIPITATION_SUM = 'precipitation_sum',
  RAIN_SUM = 'rain_sum',
  SHOWERS_SUM = 'showers_sum',
  SNOWFALL_SUM = 'snowfall_sum',
  PRECIPITATION_HOURS = 'precipitation_hours',
  WINDSPEED_10M_MAX = 'windspeed_10m_max',
  WINDGUSTS_10M_MAX = 'windgusts_10m_max',
  WINDDIRECTION_10M_DOMINANT = 'winddirection_10m_dominant',
  SHORTWAVE_RADIATION_SUM = 'shortwave_radiation_sum',
  ET0_FAO_EVAPOTRANSPIRATION = 'et0_fao_evapotranspiration'
}

export type ActiveWeatherParameters = Partial<Record<WeatherParams, boolean>>;

export interface ApiResponse {
  daily: Daily;
  daily_units: DailyUnits;
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
}

type Daily = Partial<Record<WeatherParams | "time", string[] | number[]>>;

type DailyUnits = Partial<Record<WeatherParams | "time", string>>;
