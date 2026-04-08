import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'library',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login').then(m => m.Login)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register').then(m => m.Register)
  },
  {
    path: 'library',
    loadComponent: () =>
      import('./features/library/library').then(m => m.Library),
    canActivate: [authGuard]  // protected route
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./features/search/search').then(m => m.Search),
    canActivate: [authGuard]  // protected route
  },
  {
    path: '**',
    redirectTo: 'library'
  }
];