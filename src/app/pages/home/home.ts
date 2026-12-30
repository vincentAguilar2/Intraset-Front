import { Component, inject } from '@angular/core';
import { WeatherService } from './services/weather';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { DateService } from './services/date';
import { HomeClockIn } from './components/home-clock-in/home-clock-in';

@Component({
  selector: 'app-home',
  imports: [ HomeClockIn],
  templateUrl: './home.html',
})
export class Home {
  private weatherService = inject(WeatherService);
  readonly clock = inject(DateService);

  weather = toSignal(
    this.weatherService.getWeather(40.51433, -3.673961)
      .pipe(catchError(() => of(null)))
  )


}
