import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngxs/store';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';

import { mockApiInterceptor } from './interceptors/mock-api.interceptor';
import { routes } from './app.routes';
import { AuthState } from './store/auth.state';
import { FavoritesState } from './core/states/favorites/favorites.state';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([mockApiInterceptor])),
    provideStore([AuthState, FavoritesState], withNgxsStoragePlugin({ keys: ['auth', 'favorites'] }))
  ]
};
