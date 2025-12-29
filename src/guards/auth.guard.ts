import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  // Navigation to '/auth' is now handled automatically by the AuthService
  // when the user is not authenticated.
  return authService.isAuthenticated();
};