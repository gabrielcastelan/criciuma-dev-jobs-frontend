import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'users'
  },
  {
    path: 'users',
    loadChildren: () =>
      import('./features/user/users.routes').then((m) => m.usersRoutes)
  },
  {
    path: '**',
    redirectTo: 'users'
  }
];
