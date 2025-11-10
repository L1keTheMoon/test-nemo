import { useState, useEffect } from 'react'
import type { ApiResponse, WetherQueryParams } from '../types/types';

export default function useGetWeather({ lat, long, variables }: WetherQueryParams) {
  const [weather, setWeather] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setIsError(false);
    const abortController = new AbortController();
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&daily=${variables.join(",")}&timezone=Europe/Moscow&past_days=0`;
    fetch(url, { method: "GET", signal: abortController.signal })
      .then((resp) => {
        if (resp.ok) {
          return resp.json();
        } else {
          throw new Error(resp.statusText);
        }
      })
      .then((data: ApiResponse) => setWeather(data))
      .catch((error) => {
        console.error(error);
        setIsError(true);
      })
      .finally(() => setIsLoading(false));

    return () => abortController.abort();
  }, [variables, lat, long]);

  return { weather, isLoading, isError };
}
