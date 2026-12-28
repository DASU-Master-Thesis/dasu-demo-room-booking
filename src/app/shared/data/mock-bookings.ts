import { Booking } from '../models/booking';
import { addDays, parseTime, toDay } from '../utils/time.utils';

type MockBooking = readonly [
  roomId: string,
  daysFromToday: number,
  start: string,
  end: string,
  bookedBy: string,
];

const MOCK_BOOKINGS: readonly MockBooking[] = [
  ['aspen', 0, '09:00', '10:00', 'Emma Clarke'],
  ['aspen', 0, '10:00', '11:30', 'Noah Fischer'],
  ['aspen', 0, '15:00', '16:00', 'Sofia Rossi'],
  ['aspen', 1, '08:30', '09:30', 'Liam Novak'],
  ['aspen', 1, '13:00', '14:30', 'Emma Clarke'],
  ['aspen', 3, '10:00', '12:00', 'Mia Laurent'],
  ['birch', 0, '11:00', '12:00', 'Lucas Meyer'],
  ['birch', 0, '16:30', '17:30', 'Olivia Hughes'],
  ['birch', 1, '09:00', '12:00', 'Sofia Rossi'],
  ['birch', 2, '14:00', '15:00', 'Noah Fischer'],
  ['cedar', 0, '08:00', '09:00', 'Mia Laurent'],
  ['cedar', 0, '13:30', '15:00', 'Liam Novak'],
  ['cedar', 1, '08:00', '18:00', 'Olivia Hughes'],
  ['cedar', 4, '11:00', '12:30', 'Emma Clarke'],
  ['elm', 0, '12:00', '13:00', 'Sofia Rossi'],
  ['elm', 1, '15:30', '17:00', 'Lucas Meyer'],
  ['elm', 2, '09:30', '10:30', 'Mia Laurent'],
  ['juniper', 0, '09:30', '11:00', 'Olivia Hughes'],
  ['juniper', 0, '17:00', '18:00', 'Noah Fischer'],
  ['juniper', 1, '10:00', '11:00', 'Liam Novak'],
  ['juniper', 3, '14:00', '16:00', 'Lucas Meyer'],
  ['linden', 0, '14:00', '15:30', 'Emma Clarke'],
  ['linden', 1, '09:00', '10:00', 'Mia Laurent'],
  ['linden', 1, '11:00', '12:00', 'Noah Fischer'],
  ['linden', 1, '16:00', '17:30', 'Sofia Rossi'],
  ['maple', 0, '10:30', '12:00', 'Lucas Meyer'],
  ['maple', 0, '16:00', '17:00', 'Liam Novak'],
  ['maple', 1, '13:00', '14:00', 'Olivia Hughes'],
  ['maple', 2, '08:00', '10:00', 'Emma Clarke'],
  ['oak', 0, '08:30', '10:30', 'Sofia Rossi'],
  ['oak', 1, '12:00', '13:30', 'Noah Fischer'],
  ['oak', 2, '15:00', '17:00', 'Liam Novak'],
  ['rowan', 0, '13:00', '14:00', 'Mia Laurent'],
  ['rowan', 0, '15:30', '17:00', 'Emma Clarke'],
  ['rowan', 1, '09:30', '11:30', 'Lucas Meyer'],
  ['willow', 0, '11:30', '13:30', 'Noah Fischer'],
  ['willow', 1, '14:00', '15:00', 'Mia Laurent'],
  ['willow', 4, '10:00', '11:00', 'Olivia Hughes'],
];

/** Example bookings for the given day and the days after it. */
export function createMockBookings(today: Date): readonly Booking[] {
  return MOCK_BOOKINGS.map(([roomId, daysFromToday, start, end, bookedBy], index) => ({
    id: index + 1,
    roomId,
    day: toDay(addDays(today, daysFromToday)),
    start: parseTime(start),
    end: parseTime(end),
    bookedBy,
  }));
}
