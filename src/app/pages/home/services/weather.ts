import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { map } from "rxjs";

export interface Weather {
  temperature: number;
  description: string;
}

interface WeatherResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}

@Service()
export class WeatherService {
  private http = inject(HttpClient);

  getWeather(latitude: number, longitude: number) {
    return this.http
      .get<WeatherResponse>('https://api.open-meteo.com/v1/forecast', {
        params: { latitude, longitude, current: 'temperature_2m,weather_code' }
      })
      .pipe(
        map(({ current }): Weather => ({
          temperature: Math.round(current.temperature_2m),
          description: describe(current.weather_code)
        }))
      )
  }
}

function describe(code: number): string {
  if (code === 0) return 'despejado';
  if (code <= 2) return 'algo nublado';
  if (code === 3) return 'nublado';
  if (code <= 48) return 'niebla';
  if (code <= 67) return 'lluvia';
  if (code <= 77) return 'nieve';
  if (code <= 82) return 'chubascos';
  if (code <= 86) return 'nieve';
  return 'tormenta';
}
