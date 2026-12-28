import { TestBed } from '@angular/core/testing';
import { BookingDraft } from '../models/booking';
import { checkBooking } from '../utils/booking-rules';
import { parseTime } from '../utils/time.utils';
import { BookingService } from './booking.service';

const DRAFT: BookingDraft = {
  roomId: 'oak',
  day: '2027-01-20',
  start: parseTime('10:00'),
  end: parseTime('11:00'),
  bookedBy: ' Emma Clarke ',
};

describe('BookingService', () => {
  let service: BookingService;

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2027, 0, 4, 7, 0) });
    service = TestBed.inject(BookingService);
  });

  afterEach(() => vi.useRealTimers());

  it('should provide 10 rooms', () => {
    expect(new Set(service.rooms().map((room) => room.id)).size).toBe(10);
  });

  it('should start with valid example bookings for today and later', () => {
    const roomIds = service.rooms().map((room) => room.id);
    const bookings = service.bookings();

    expect(bookings.some((booking) => booking.day === '2027-01-04')).toBe(true);
    for (const booking of bookings) {
      const others = bookings.filter((other) => other !== booking);
      expect(roomIds).toContain(booking.roomId);
      expect(checkBooking(booking, others, new Date())).toEqual({});
    }
  });

  it('should add a valid booking', () => {
    const booking = service.add(DRAFT);

    expect(booking).toMatchObject({ roomId: 'oak', bookedBy: 'Emma Clarke' });
    expect(service.bookings()).toContain(booking);
  });

  it('should not add an overlapping booking', () => {
    service.add(DRAFT);
    const count = service.bookings().length;

    expect(service.add({ ...DRAFT, start: parseTime('10:30') })).toBeNull();
    expect(service.bookings().length).toBe(count);
  });

  it('should check the past against the current time', () => {
    vi.setSystemTime(new Date(2027, 0, 20, 10, 1));

    expect(service.add(DRAFT)).toBeNull();
  });
});
