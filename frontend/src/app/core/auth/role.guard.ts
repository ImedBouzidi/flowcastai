import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AppRole, AuthService } from './auth.service';

export const roleGuard = (...roles: AppRole[]): CanActivateFn => () => {
  const auth = inject(AuthService);
  return auth.hasAnyRole(...roles) ? true : inject(Router).createUrlTree(['/forbidden']);
};
