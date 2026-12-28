import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/rooms/rooms-page/rooms-page').then((m) => m.RoomsPage),
  },
  { path: '**', redirectTo: '' },
];
