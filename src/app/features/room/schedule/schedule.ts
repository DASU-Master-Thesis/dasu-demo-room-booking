import { Component, input } from '@angular/core';
import { MatList } from '@angular/material/list';
import { ScheduleItem } from '../schedule-item/schedule-item';
import { ScheduleBlock } from './schedule.utils';

@Component({
  selector: 'app-schedule',
  imports: [MatList, ScheduleItem],
  templateUrl: './schedule.html',
  styleUrl: './schedule.scss',
})
export class Schedule {
  readonly blocks = input.required<readonly ScheduleBlock[]>();
  readonly label = input.required<string>();
}
