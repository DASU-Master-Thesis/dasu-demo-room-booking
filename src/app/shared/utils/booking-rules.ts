import { Booking, BookingDraft } from '../models/booking';
import { formatTime, formatTimeRange, minutesSinceMidnight, toDay } from './time.utils';

export const OPENING_TIME = 8 * 60;
export const CLOSING_TIME = 18 * 60;
export const TIME_STEP = 30;

const ALL_TIMES: readonly number[] = Array.from(
  { length: (CLOSING_TIME - OPENING_TIME) / TIME_STEP + 1 },
  (_, index) => OPENING_TIME + index * TIME_STEP,
);

export const START_TIMES = ALL_TIMES.slice(0, -1);
export const END_TIMES = ALL_TIMES.slice(1);

export const REQUIRED_MESSAGES = {
  start: 'Choose a start time.',
  end: 'Choose an end time.',
  bookedBy: 'Enter your name.',
} as const;

/** The message of the first broken rule for each field. */
export interface BookingErrors {
  readonly start?: string;
  readonly end?: string;
  readonly bookedBy?: string;
}

/** The first start time on the day that is not in the past. Equals closing time if none is left. */
export function earliestStart(day: string, now: Date): number {
  const today = toDay(now);
  if (day > today) {
    return OPENING_TIME;
  }
  if (day < today) {
    return CLOSING_TIME;
  }
  const nextStep = Math.ceil(minutesSinceMidnight(now) / TIME_STEP) * TIME_STEP;
  return Math.min(Math.max(nextStep, OPENING_TIME), CLOSING_TIME);
}

/** Checks a draft against every booking rule. An empty result means the draft can be booked. */
export function checkBooking(
  draft: BookingDraft,
  bookings: readonly Booking[],
  now: Date,
): BookingErrors {
  const sameDay = bookings.filter(
    (booking) => booking.roomId === draft.roomId && booking.day === draft.day,
  );
  const start = checkStart(draft, sameDay, now);
  const end = checkEnd(draft, sameDay, start === undefined);
  const bookedBy = draft.bookedBy.trim() === '' ? REQUIRED_MESSAGES.bookedBy : undefined;

  return {
    ...(start && { start }),
    ...(end && { end }),
    ...(bookedBy && { bookedBy }),
  };
}

export function hasErrors(errors: BookingErrors): boolean {
  return Object.keys(errors).length > 0;
}

function checkStart(
  { start, day }: BookingDraft,
  sameDay: readonly Booking[],
  now: Date,
): string | undefined {
  if (start === null) {
    return REQUIRED_MESSAGES.start;
  }
  if (!START_TIMES.includes(start)) {
    return `Choose a time between ${formatTime(OPENING_TIME)} and ${formatTime(CLOSING_TIME)}, in ${TIME_STEP}-minute steps.`;
  }
  if (start < earliestStart(day, now)) {
    return 'The start time is in the past.';
  }
  const conflict = sameDay.find((booking) => booking.start <= start && start < booking.end);
  return conflict && overlapMessage(conflict);
}

function checkEnd(
  { start, end }: BookingDraft,
  sameDay: readonly Booking[],
  startIsValid: boolean,
): string | undefined {
  if (end === null) {
    return REQUIRED_MESSAGES.end;
  }
  if (!END_TIMES.includes(end)) {
    return `Choose a time between ${formatTime(OPENING_TIME)} and ${formatTime(CLOSING_TIME)}, in ${TIME_STEP}-minute steps.`;
  }
  if (start === null) {
    return undefined;
  }
  if (end <= start) {
    return 'The end time must be after the start time.';
  }
  // A start inside another booking is already reported on the start time.
  const conflict = startIsValid
    ? sameDay.find((booking) => booking.start < end && start < booking.end)
    : undefined;
  return conflict && overlapMessage(conflict);
}

function overlapMessage({ start, end, bookedBy }: Booking): string {
  return `Overlaps the booking by ${bookedBy}, ${formatTimeRange(start, end)}.`;
}
