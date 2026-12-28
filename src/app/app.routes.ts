import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/rooms/rooms-page/rooms-page').then((m) => m.RoomsPage),
  },
  {
    path: 'rooms/:roomId',
    loadComponent: () => import('./features/room/room-page/room-page').then((m) => m.RoomPage),
  },
  { path: '**', redirectTo: '' },
];
