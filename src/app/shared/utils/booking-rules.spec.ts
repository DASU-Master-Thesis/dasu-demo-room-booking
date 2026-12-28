import { Booking, BookingDraft } from '../models/booking';
import {
  checkBooking,
  CLOSING_TIME,
  earliestStart,
  END_TIMES,
  OPENING_TIME,
  START_TIMES,
} from './booking-rules';
import { formatTime, parseTime } from './time.utils';

const NOW = new Date(2027, 0, 4, 10, 10);
const TODAY = '2027-01-04';
const TOMORROW = '2027-01-05';

const EXISTING: Booking = {
  id: 1,
  roomId: 'oak',
  day: TOMORROW,
  start: parseTime('10:00'),
  end: parseTime('12:00'),
  bookedBy: 'Emma Clarke',
};

function draft(start: string, end: string, changes: Partial<BookingDraft> = {}): BookingDraft {
  return {
    roomId: 'oak',
    day: TOMORROW,
    start: parseTime(start),
    end: parseTime(end),
    bookedBy: 'Noah Fischer',
    ...changes,
  };
}

describe('booking rules', () => {
  describe('available times', () => {
    it('should cover 08:00 to 18:00 in 30-minute steps', () => {
      expect(START_TIMES.map(formatTime).slice(0, 3)).toEqual(['08:00', '08:30', '09:00']);
      expect(formatTime(START_TIMES[START_TIMES.length - 1])).toBe('17:30');
      expect(formatTime(END_TIMES[0])).toBe('08:30');
      expect(formatTime(END_TIMES[END_TIMES.length - 1])).toBe('18:00');
    });

    it('should accept a booking for the whole day', () => {
      expect(checkBooking(draft('08:00', '18:00'), [], NOW)).toEqual({});
    });

    it.each([
      ['07:30', '09:00', 'start'],
      ['18:00', '18:30', 'start'],
      ['17:00', '18:30', 'end'],
      ['09:15', '10:00', 'start'],
      ['09:00', '09:45', 'end'],
    ] as const)('should reject %s to %s', (start, end, field) => {
      expect(checkBooking(draft(start, end), [], NOW)[field]).toContain('30-minute steps');
    });
  });

  it('should require every field', () => {
    const empty = draft('08:00', '09:00', { start: null, end: null, bookedBy: '  ' });
    expect(checkBooking(empty, [], NOW)).toEqual({
      start: 'Choose a start time.',
      end: 'Choose an end time.',
      bookedBy: 'Enter your name.',
    });
  });

  it.each([
    ['11:00', '11:00'],
    ['11:00', '10:00'],
  ])('should reject an end time that is not after the start: %s to %s', (start, end) => {
    expect(checkBooking(draft(start, end), [], NOW)).toEqual({
      end: 'The end time must be after the start time.',
    });
  });

  describe('past times', () => {
    it('should reject a start earlier today', () => {
      expect(checkBooking(draft('10:00', '11:00', { day: TODAY }), [], NOW)).toEqual({
        start: 'The start time is in the past.',
      });
    });

    it('should accept a start later today', () => {
      expect(checkBooking(draft('10:30', '11:00', { day: TODAY }), [], NOW)).toEqual({});
    });

    it('should accept a start at the current minute', () => {
      const now = new Date(2027, 0, 4, 10, 30, 20);
      expect(checkBooking(draft('10:30', '11:00', { day: TODAY }), [], now)).toEqual({});
    });

    it('should reject any time on an earlier day', () => {
      const errors = checkBooking(draft('17:00', '18:00', { day: '2027-01-03' }), [], NOW);
      expect(errors.start).toBe('The start time is in the past.');
    });

    it('should find the earliest start of a day', () => {
      expect(formatTime(earliestStart(TODAY, NOW))).toBe('10:30');
      expect(earliestStart(TOMORROW, NOW)).toBe(OPENING_TIME);
      expect(earliestStart('2027-01-03', NOW)).toBe(CLOSING_TIME);
      expect(earliestStart(TODAY, new Date(2027, 0, 4, 6, 0))).toBe(OPENING_TIME);
      expect(earliestStart(TODAY, new Date(2027, 0, 4, 21, 0))).toBe(CLOSING_TIME);
    });
  });

  describe('overlapping bookings', () => {
    const message = 'Overlaps the booking by Emma Clarke, 10:00 – 12:00.';

    it.each([
      ['the same time', '10:00', '12:00', 'start'],
      ['inside the other booking', '10:30', '11:30', 'start'],
      ['overlapping its end', '11:30', '13:00', 'start'],
      ['overlapping its start', '09:00', '10:30', 'end'],
      ['around the other booking', '09:00', '13:00', 'end'],
    ] as const)('should reject %s', (_, start, end, field) => {
      expect(checkBooking(draft(start, end), [EXISTING], NOW)).toEqual({ [field]: message });
    });

    it('should accept a booking that starts when another one ends', () => {
      expect(checkBooking(draft('12:00', '13:00'), [EXISTING], NOW)).toEqual({});
    });

    it('should accept a booking that ends when another one starts', () => {
      expect(checkBooking(draft('09:00', '10:00'), [EXISTING], NOW)).toEqual({});
    });

    it('should ignore other rooms and other days', () => {
      expect(checkBooking(draft('10:00', '12:00', { roomId: 'elm' }), [EXISTING], NOW)).toEqual({});
      expect(checkBooking(draft('10:00', '12:00', { day: '2027-01-06' }), [EXISTING], NOW)).toEqual(
        {},
      );
    });
  });
});
