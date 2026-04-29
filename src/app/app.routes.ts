import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { publicGuard } from './core/guards/public-guard';


export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/landing/landing').then(m => m.Landing),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login').then(m => m.Login),
    canActivate: [publicGuard]
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register').then(m => m.Register),
    canActivate: [publicGuard]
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
    path: 'profile',
    loadComponent: () => import('./features/profile/profile').then(m => m.Profile),
    canActivate: [authGuard] // protected route
  },
  {
    path: '**',
    redirectTo: 'library'
  }
];