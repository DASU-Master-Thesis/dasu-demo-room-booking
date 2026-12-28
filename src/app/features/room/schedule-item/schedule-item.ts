import { Component, computed, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import {
  MatListItem,
  MatListItemIcon,
  MatListItemLine,
  MatListItemTitle,
} from '@angular/material/list';
import { formatTimeRange } from '../../../shared/utils/time.utils';
import { ScheduleBlock } from '../schedule/schedule.utils';

const ICONS = { free: 'event_available', booked: 'event_busy', past: 'history' } as const;

@Component({
  selector: 'app-schedule-item',
  imports: [MatIcon, MatListItem, MatListItemIcon, MatListItemLine, MatListItemTitle],
  templateUrl: './schedule-item.html',
  styleUrl: './schedule-item.scss',
  host: { '[class]': 'block().kind' },
})
export class ScheduleItem {
  readonly block = input.required<ScheduleBlock>();

  protected readonly time = computed(() => formatTimeRange(this.block().start, this.block().end));
  protected readonly icon = computed(() => ICONS[this.block().kind]);
  protected readonly status = computed(() => {
    const block = this.block();
    switch (block.kind) {
      case 'free':
        return 'Free';
      case 'past':
        return 'Past';
      case 'booked':
        return `Booked by ${block.bookedBy}`;
    }
  });
}
