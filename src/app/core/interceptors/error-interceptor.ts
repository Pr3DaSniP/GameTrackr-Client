import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth';
import { ToastService } from '../services/toast';


export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const toastService = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          authService.logout();
          toastService.error('Your session has expired. Please log in again.');
          break;
        case 403:
          router.navigate(['/library']);
          toastService.error('Access denied.');
          break;
        case 500:
          toastService.error('An unexpected error occurred. Please try again later.');
          break;
      }
      return throwError(() => error);
    })
  );
};