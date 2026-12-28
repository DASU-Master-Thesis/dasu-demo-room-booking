import { Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardActions, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { Room } from '../../../shared/models/room';

@Component({
  selector: 'app-room-card',
  imports: [MatButton, MatCard, MatCardActions, MatCardHeader, MatCardTitle, RouterLink],
  templateUrl: './room-card.html',
  styleUrl: './room-card.scss',
})
export class RoomCard {
  readonly room = input.required<Room>();
}
