import { Booking } from '../../../shared/models/booking';
import { formatTimeRange, parseTime } from '../../../shared/utils/time.utils';
import { buildSchedule } from './schedule.utils';

const TODAY = '2027-01-04';
const TOMORROW = '2027-01-05';
const NOW = new Date(2027, 0, 4, 10, 10);

function booking(start: string, end: string): Booking {
  return {
    id: 1,
    roomId: 'oak',
    day: TOMORROW,
    start: parseTime(start),
    end: parseTime(end),
    bookedBy: 'Emma Clarke',
  };
}

function describeSchedule(bookings: readonly Booking[], day: string): string[] {
  return buildSchedule(bookings, day, NOW).map(
    (block) => `${formatTimeRange(block.start, block.end)} ${block.kind}`,
  );
}

describe('buildSchedule', () => {
  it('should show an empty day as one free block', () => {
    expect(describeSchedule([], TOMORROW)).toEqual(['08:00 – 18:00 free']);
  });

  it('should order bookings and fill the gaps between them', () => {
    const bookings = [
      booking('14:00', '18:00'),
      booking('09:00', '10:00'),
      booking('10:00', '11:00'),
    ];
    expect(describeSchedule(bookings, TOMORROW)).toEqual([
      '08:00 – 09:00 free',
      '09:00 – 10:00 booked',
      '10:00 – 11:00 booked',
      '11:00 – 14:00 free',
      '14:00 – 18:00 booked',
    ]);
  });

  it('should show unbooked time that has passed today as past', () => {
    expect(describeSchedule([booking('09:00', '09:30')], TODAY)).toEqual([
      '08:00 – 09:00 past',
      '09:00 – 09:30 booked',
      '09:30 – 10:30 past',
      '10:30 – 18:00 free',
    ]);
  });

  it('should have no free time on an earlier day', () => {
    expect(describeSchedule([], '2027-01-03')).toEqual(['08:00 – 18:00 past']);
  });
});
