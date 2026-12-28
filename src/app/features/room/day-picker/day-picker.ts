import { Component, computed, input, model } from '@angular/core';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerInputEvent,
  MatDatepickerToggle,
} from '@angular/material/datepicker';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { toDate, toDay } from '../../../shared/utils/time.utils';

const DAY_FORMATS = {
  parse: { dateInput: null, timeInput: null },
  display: {
    dateInput: { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' },
    timeInput: { hour: '2-digit', minute: '2-digit' },
    monthYearLabel: { month: 'short', year: 'numeric' },
    dateA11yLabel: { day: 'numeric', month: 'long', year: 'numeric' },
    monthYearA11yLabel: { month: 'long', year: 'numeric' },
    timeOptionLabel: { hour: '2-digit', minute: '2-digit' },
  },
};

@Component({
  selector: 'app-day-picker',
  imports: [
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatFormField,
    MatInput,
    MatLabel,
    MatSuffix,
  ],
  providers: [
    provideNativeDateAdapter(DAY_FORMATS),
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' },
  ],
  templateUrl: './day-picker.html',
  styleUrl: './day-picker.scss',
})
export class DayPicker {
  /** The selected day, as `YYYY-MM-DD`. */
  readonly day = model.required<string>();
  /** The first day that can be selected, as `YYYY-MM-DD`. */
  readonly min = input.required<string>();

  protected readonly date = computed(() => toDate(this.day()));
  protected readonly minDate = computed(() => toDate(this.min()));

  protected selectDate({ value }: MatDatepickerInputEvent<Date>): void {
    if (value) {
      this.day.set(toDay(value));
    }
  }
}
