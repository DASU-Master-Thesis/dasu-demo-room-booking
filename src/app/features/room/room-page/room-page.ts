import { Component, computed, inject, input, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { Booking } from '../../../shared/models/booking';
import { Room } from '../../../shared/models/room';
import { BookingService } from '../../../shared/services/booking.service';
import { ClockService } from '../../../shared/services/clock.service';
import { formatDay, formatTimeRange, toDay } from '../../../shared/utils/time.utils';
import { BookingDialog, BookingDialogData } from '../booking-dialog/booking-dialog';
import { DayPicker } from '../day-picker/day-picker';
import { Schedule } from '../schedule/schedule';
import { buildSchedule } from '../schedule/schedule.utils';

@Component({
  selector: 'app-room-page',
  imports: [DayPicker, MatButton, PageHeader, Schedule],
  templateUrl: './room-page.html',
  styleUrl: './room-page.scss',
})
export class RoomPage {
  private readonly bookingService = inject(BookingService);
  private readonly clock = inject(ClockService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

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
  protected readonly hasFreeTime = computed(() =>
    this.schedule().some((block) => block.kind === 'free'),
  );

  protected openBookingDialog(room: Room): void {
    this.dialog
      .open<BookingDialog, BookingDialogData, Booking>(BookingDialog, {
        data: { room, day: this.day() },
        width: '32rem',
      })
      .afterClosed()
      .subscribe((booking) => {
        if (booking) {
          this.confirm(room, booking);
        }
      });
  }

  private confirm(room: Room, { day, start, end }: Booking): void {
    const message = `${room.name} is booked for ${formatDay(day)}, ${formatTimeRange(start, end)}.`;
    this.snackBar.open(message, 'Close', { duration: 6000 });
  }
}
