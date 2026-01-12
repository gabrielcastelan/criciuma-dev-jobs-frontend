import { Routes } from '@angular/router';

import { UserCreateComponent } from './pages/create/user-create.component';
import { UserEditComponent } from './pages/edit/user-edit.component';
import { UserListComponent } from './pages/list/user-list.component';

export const usersRoutes: Routes = [
  {
    path: '',
    component: UserListComponent
  },
  {
    path: 'create',
    component: UserCreateComponent
  },
  {
    path: ':id/edit',
    component: UserEditComponent
  }
];
