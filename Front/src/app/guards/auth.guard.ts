import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthState } from '../store/auth.state';

/**
 * Guard fonctionnel (Exercice 05) :
 * Lit l'état d'authentification dans le Store NGXS.
 * Si isAuthenticated est faux, redirige vers la page de connexion/inscription.
 */
export const authGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  const isAuthenticated = store.selectSnapshot(AuthState.isAuthenticated);
  if (isAuthenticated) {
    return true;
  }

  return router.createUrlTree(['/signup'], {
    queryParams: { authRequired: 'true' }
  });
};
