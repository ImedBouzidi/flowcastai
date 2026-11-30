import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../auth/auth.service';

export interface ApiError {
  status: number;
  message: string;
  requestId?: string;
}

/** Normalises RFC 7807 problems into ApiError; 401 → re-login, 403 → forbidden page. */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) auth.login(router.url);
      if (err.status === 403) router.navigate(['/forbidden']);
      const apiError: ApiError = {
        status: err.status,
        message: err.error?.detail ?? (err.status === 0 ? 'The server could not be reached.' : 'Something went wrong.'),
        requestId: err.error?.requestId ?? err.headers?.get('X-Request-Id') ?? undefined,
      };
      return throwError(() => apiError);
    }),
  );
};
