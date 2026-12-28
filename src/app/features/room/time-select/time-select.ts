import { Component, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';
import { formatTime } from '../../../shared/utils/time.utils';

@Component({
  selector: 'app-time-select',
  imports: [FormField, MatError, MatFormField, MatLabel, MatOption, MatSelect],
  templateUrl: './time-select.html',
  styleUrl: './time-select.scss',
})
export class TimeSelect {
  readonly label = input.required<string>();
  /** The times to choose from, in minutes since midnight. */
  readonly times = input.required<readonly number[]>();
  readonly field = input.required<FieldTree<number | null>>();

  protected readonly formatTime = formatTime;
}
