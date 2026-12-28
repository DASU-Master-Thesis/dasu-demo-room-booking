export interface Booking {
  readonly id: number;
  readonly roomId: string;
  /** Local calendar day as `YYYY-MM-DD`. */
  readonly day: string;
  /** Minutes since midnight. */
  readonly start: number;
  /** Minutes since midnight. */
  readonly end: number;
  readonly bookedBy: string;
}

/** A booking that is still being filled in, so its times can be missing. */
export interface BookingDraft {
  readonly roomId: string;
  readonly day: string;
  readonly start: number | null;
  readonly end: number | null;
  readonly bookedBy: string;
}
