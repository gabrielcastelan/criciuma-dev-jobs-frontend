import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'opportunities'
  },
  {
    path: 'opportunities',
    loadChildren: () =>
      import('./features/opportunity/opportunity.routes').then((m) => m.opportunityRoutes)
  },
  {
    path: 'users',
    loadChildren: () =>
      import('./features/user/users.routes').then((m) => m.usersRoutes)
  },
  {
    path: '**',
    redirectTo: 'opportunities'
  }
];
