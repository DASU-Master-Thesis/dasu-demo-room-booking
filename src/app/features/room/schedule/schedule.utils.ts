import { Booking } from '../../../shared/models/booking';
import { CLOSING_TIME, earliestStart, OPENING_TIME } from '../../../shared/utils/booking-rules';

export type ScheduleBlock =
  | { readonly kind: 'free' | 'past'; readonly start: number; readonly end: number }
  | {
      readonly kind: 'booked';
      readonly start: number;
      readonly end: number;
      readonly bookedBy: string;
    };

/**
 * Splits a day into booked, free and past blocks, from opening to closing time.
 * Expects the bookings of a single room on that day.
 */
export function buildSchedule(
  bookings: readonly Booking[],
  day: string,
  now: Date,
): readonly ScheduleBlock[] {
  const firstFree = earliestStart(day, now);
  const blocks: ScheduleBlock[] = [];
  let time = OPENING_TIME;

  for (const { start, end, bookedBy } of [...bookings].sort((a, b) => a.start - b.start)) {
    blocks.push(...unbookedBlocks(time, start, firstFree));
    blocks.push({ kind: 'booked', start, end, bookedBy });
    time = end;
  }
  blocks.push(...unbookedBlocks(time, CLOSING_TIME, firstFree));
  return blocks;
}

function unbookedBlocks(start: number, end: number, firstFree: number): ScheduleBlock[] {
  const split = Math.min(Math.max(firstFree, start), end);
  const blocks: ScheduleBlock[] = [
    { kind: 'past', start, end: split },
    { kind: 'free', start: split, end },
  ];
  return blocks.filter((block) => block.start < block.end);
}
