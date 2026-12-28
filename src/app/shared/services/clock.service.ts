import { DestroyRef, inject, Service, signal } from '@angular/core';

const REFRESH_INTERVAL = 30_000;

/** Provides the current time as a signal, so the UI follows the clock. */
@Service()
export class ClockService {
  private readonly currentTime = signal(new Date());

  readonly now = this.currentTime.asReadonly();

  constructor() {
    const interval = setInterval(() => this.refresh(), REFRESH_INTERVAL);
    inject(DestroyRef).onDestroy(() => clearInterval(interval));
  }

  refresh(): void {
    this.currentTime.set(new Date());
  }
}
