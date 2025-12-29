import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const publicGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  // Navigation is now handled by the AuthService subscription,
  // so the guard just needs to prevent access.
  return !authService.isAuthenticated();
};