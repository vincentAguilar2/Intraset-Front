import { COMPILER_OPTIONS, computed, Service, signal } from "@angular/core";

@Service()
export class DateService {
  private now = signal(new Date());

  time = computed(() => this.now().toLocaleTimeString('es-Es', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Madrid'
  }));

  date = computed(() => this.now().toLocaleDateString('es-Es', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Madrid'
  }))

  constructor() {
    setInterval(() => this.now.set(new Date()), 1000)
  }
}
