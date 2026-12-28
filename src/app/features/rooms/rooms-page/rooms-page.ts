import { Component, inject } from '@angular/core';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { BookingService } from '../../../shared/services/booking.service';
import { RoomCard } from '../room-card/room-card';

@Component({
  selector: 'app-rooms-page',
  imports: [PageHeader, RoomCard],
  templateUrl: './rooms-page.html',
  styleUrl: './rooms-page.scss',
})
export class RoomsPage {
  protected readonly rooms = inject(BookingService).rooms;
}
