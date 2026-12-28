import { inject, Service, signal } from '@angular/core';
import { createMockBookings } from '../data/mock-bookings';
import { MOCK_ROOMS } from '../data/mock-rooms';
import { Booking, BookingDraft } from '../models/booking';
import { Room } from '../models/room';
import { checkBooking, hasErrors } from '../utils/booking-rules';
import { ClockService } from './clock.service';

/** Holds the rooms and bookings in memory. Bookings are lost when the page is refreshed. */
@Service()
export class BookingService {
  private readonly clock = inject(ClockService);
  private readonly allBookings = signal(createMockBookings(this.clock.now()));

  readonly rooms = signal<readonly Room[]>(MOCK_ROOMS).asReadonly();
  readonly bookings = this.allBookings.asReadonly();

  /** Adds the booking and returns it, or returns `null` if it breaks a booking rule. */
  add(draft: BookingDraft): Booking | null {
    this.clock.refresh();
    const { roomId, day, start, end, bookedBy } = draft;
    const errors = checkBooking(draft, this.bookings(), this.clock.now());
    if (start === null || end === null || hasErrors(errors)) {
      return null;
    }

    const id = Math.max(0, ...this.bookings().map((booking) => booking.id)) + 1;
    const booking: Booking = { id, roomId, day, start, end, bookedBy: bookedBy.trim() };
    this.allBookings.update((bookings) => [...bookings, booking]);
    return booking;
  }
}
