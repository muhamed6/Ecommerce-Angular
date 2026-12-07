import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const logedGuard: CanActivateFn = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // localStorage is not available during server-side rendering.
  // Let the server render the auth pages; the browser re-runs the guard after hydration.
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  if (localStorage.getItem('userToken')) {
    return router.createUrlTree(['/home']);
  }

  return true;
};
