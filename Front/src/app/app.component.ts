import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { environment } from '../environments/environment';
import { AuthState } from './store/auth.state';
import { Login, Logout } from './store/auth.actions';
import { FavoritesState } from './core/states/favorites/favorites.state';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  private store = inject(Store);
  private router = inject(Router);

  readonly apiUrl = environment.apiUrl;

  // Sélecteurs NGXS réactifs (Signals)
  readonly isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);
  readonly username = this.store.selectSignal(AuthState.username);
  readonly currentUser = this.store.selectSignal(AuthState.user);
  readonly countFavorites = this.store.selectSignal(FavoritesState.countFavorites);

  login(): void {
    this.store.dispatch(
      new Login({
        email: 'alex.martin@terrashield.org',
        nom: 'Alex Martin'
      })
    );
  }

  logout(): void {
    this.store.dispatch(new Logout());
    this.router.navigate(['/signup']);
  }
}
