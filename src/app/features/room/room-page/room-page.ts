import { Component, computed, inject, input, signal } from '@angular/core';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { BookingService } from '../../../shared/services/booking.service';
import { ClockService } from '../../../shared/services/clock.service';
import { formatDay, toDay } from '../../../shared/utils/time.utils';
import { DayPicker } from '../day-picker/day-picker';
import { Schedule } from '../schedule/schedule';
import { buildSchedule } from '../schedule/schedule.utils';

@Component({
  selector: 'app-room-page',
  imports: [DayPicker, PageHeader, Schedule],
  templateUrl: './room-page.html',
  styleUrl: './room-page.scss',
})
export class RoomPage {
  private readonly bookingService = inject(BookingService);
  private readonly clock = inject(ClockService);

  /** Bound to the `:roomId` route parameter. */
  readonly roomId = input.required<string>();

  protected readonly room = computed(() =>
    this.bookingService.rooms().find((room) => room.id === this.roomId()),
  );
  protected readonly today = computed(() => toDay(this.clock.now()));
  protected readonly day = signal(this.today());
  protected readonly dayLabel = computed(() => formatDay(this.day()));
  protected readonly schedule = computed(() => {
    const bookings = this.bookingService
      .bookings()
      .filter((booking) => booking.roomId === this.roomId() && booking.day === this.day());
    return buildSchedule(bookings, this.day(), this.clock.now());
  });
}
