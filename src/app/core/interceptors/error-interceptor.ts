import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          // Token expired or invalid log out and redirect
          authService.logout();
          break;
        case 403:
          // Forbidden redirect to library
          router.navigate(['/library']);
          break;
        case 500:
          // Server error
          console.error('Server error:', error);
          break;
      }
      return throwError(() => error);
    })
  );
};