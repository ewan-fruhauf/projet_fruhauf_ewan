import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngxs/store';
import { Pollution } from '../models/pollution.model';
import { FavoritesState } from '../core/states/favorites/favorites.state';
import { ClearFavorites, RemoveFavorite } from '../core/states/favorites/favorites.actions';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FavoritesComponent {
  private store = inject(Store);
  private router = inject(Router);

  // Sélecteurs NGXS réactifs (Signals)
  readonly favorites = this.store.selectSignal(FavoritesState.items);
  readonly countFavorites = this.store.selectSignal(FavoritesState.countFavorites);

  feedbackMessage = signal<string | null>(null);

  goToDetail(id: number | string): void {
    this.router.navigate(['/pollutions', id]);
  }

  onRemoveFavorite(pollution: Pollution, event: Event): void {
    event.stopPropagation();
    this.store.dispatch(new RemoveFavorite(pollution.id));
    this.showFeedback(`Signalement « ${pollution.titre} » retiré de vos favoris.`);
  }

  onClearFavorites(): void {
    if (!confirm('Voulez-vous vraiment vider tous vos favoris ?')) {
      return;
    }
    this.store.dispatch(new ClearFavorites());
    this.showFeedback('Tous les favoris ont été supprimés.');
  }

  private showFeedback(text: string): void {
    this.feedbackMessage.set(text);
    setTimeout(() => this.feedbackMessage.set(null), 3500);
  }
}
