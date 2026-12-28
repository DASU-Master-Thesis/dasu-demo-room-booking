import { Component, computed, inject, signal } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  required,
  validate,
  ValidationError,
} from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Booking, BookingDraft } from '../../../shared/models/booking';
import { Room } from '../../../shared/models/room';
import { BookingService } from '../../../shared/services/booking.service';
import { ClockService } from '../../../shared/services/clock.service';
import {
  BookingErrors,
  checkBooking,
  END_TIMES,
  REQUIRED_MESSAGES,
  START_TIMES,
} from '../../../shared/utils/booking-rules';
import { formatDay } from '../../../shared/utils/time.utils';
import { TimeSelect } from '../time-select/time-select';

export interface BookingDialogData {
  readonly room: Room;
  readonly day: string;
}

type BookingFormModel = Pick<BookingDraft, 'start' | 'end' | 'bookedBy'>;

/** Closes with the new booking, or without a result if the user cancels. */
@Component({
  selector: 'app-booking-dialog',
  imports: [
    FormField,
    FormRoot,
    MatButton,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
    MatError,
    MatFormField,
    MatInput,
    MatLabel,
    TimeSelect,
  ],
  templateUrl: './booking-dialog.html',
  styleUrl: './booking-dialog.scss',
})
export class BookingDialog {
  private readonly bookingService = inject(BookingService);
  private readonly clock = inject(ClockService);
  private readonly dialogRef = inject<MatDialogRef<BookingDialog, Booking>>(MatDialogRef);
  private readonly data = inject<BookingDialogData>(MAT_DIALOG_DATA);

  /**
   * The bookings when the dialog opened. Using the live list would report the new booking as
   * overlapping itself while the dialog closes.
   */
  private readonly existingBookings = this.bookingService.bookings();

  protected readonly roomName = this.data.room.name;
  protected readonly dayLabel = formatDay(this.data.day);
  protected readonly startTimes = START_TIMES;
  protected readonly endTimes = END_TIMES;

  private readonly model = signal<BookingFormModel>({ start: null, end: null, bookedBy: '' });
  private readonly draft = computed<BookingDraft>(() => ({
    ...this.model(),
    roomId: this.data.room.id,
    day: this.data.day,
  }));
  private readonly errors = computed(() =>
    checkBooking(this.draft(), this.existingBookings, this.clock.now()),
  );

  protected readonly bookingForm = form(
    this.model,
    (path) => {
      required(path.start, { message: REQUIRED_MESSAGES.start });
      required(path.end, { message: REQUIRED_MESSAGES.end });
      required(path.bookedBy, { message: REQUIRED_MESSAGES.bookedBy });
      validate(path.start, () => this.ruleError('start'));
      validate(path.end, () => this.ruleError('end'));
      validate(path.bookedBy, () => this.ruleError('bookedBy'));
    },
    {
      submission: {
        action: async () => this.save(),
        onInvalid: (field) => field().errorSummary()[0]?.fieldTree().focusBoundControl(),
      },
    },
  );

  private ruleError(field: keyof BookingErrors): ValidationError.WithoutFieldTree | undefined {
    const message = this.errors()[field];
    return message ? { kind: 'bookingRule', message } : undefined;
  }

  private save(): void {
    // The service checks the rules again with the current time. If that fails, the form shows why.
    const booking = this.bookingService.add(this.draft());
    if (booking) {
      this.dialogRef.close(booking);
    }
  }
}
