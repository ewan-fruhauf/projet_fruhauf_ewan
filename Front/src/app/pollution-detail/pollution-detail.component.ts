import { Component, OnInit, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Store } from '@ngxs/store';
import { PollutionService } from '../services/pollution.service';
import { Pollution } from '../models/pollution.model';
import { FavoritesState } from '../core/states/favorites/favorites.state';
import { RemoveFavorite, ToggleFavorite } from '../core/states/favorites/favorites.actions';

@Component({
  selector: 'app-pollution-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pollution-detail.component.html',
  styleUrls: ['./pollution-detail.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PollutionDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private pollutionService = inject(PollutionService);
  private store = inject(Store);

  pollution = signal<Pollution | null>(null);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);
  isDeleting = signal<boolean>(false);
  feedbackMessage = signal<string | null>(null);

  readonly favoriteIds = this.store.selectSignal(FavoritesState.favoriteIds);
  readonly isCurrentFavorite = computed(() => {
    const p = this.pollution();
    return p ? this.favoriteIds().has(String(p.id)) : false;
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      this.errorMessage.set('Identifiant de pollution manquant.');
      this.isLoading.set(false);
      return;
    }

    this.loadDetail(idParam);
  }

  loadDetail(id: string | number): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.pollutionService.getPollutionById(id).subscribe({
      next: (data) => {
        this.pollution.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.message || `Impossible de trouver le signalement #${id}.`);
        this.isLoading.set(false);
      }
    });
  }

  onToggleFavorite(): void {
    const p = this.pollution();
    if (!p) return;

    const wasFavorite = this.isCurrentFavorite();
    this.store.dispatch(new ToggleFavorite(p));
    this.feedbackMessage.set(
      wasFavorite ? 'Signalement retiré de vos favoris.' : 'Signalement ajouté à vos favoris ★'
    );
    setTimeout(() => this.feedbackMessage.set(null), 3000);
  }

  onDelete(): void {
    const p = this.pollution();
    if (!p || !confirm(`Voulez-vous vraiment supprimer définitivement « ${p.titre} » ?`)) {
      return;
    }

    this.isDeleting.set(true);
    this.pollutionService.deletePollution(p.id).subscribe({
      next: () => {
        this.isDeleting.set(false);
        this.store.dispatch(new RemoveFavorite(p.id));
        this.router.navigate(['/pollutions']);
      },
      error: (err) => {
        this.isDeleting.set(false);
        alert(`Erreur lors de la suppression : ${err?.error?.message || 'Erreur réseau'}`);
      }
    });
  }

  getMapsUrl(lat: number, lng: number): string {
    return `https://www.google.com/maps?q=${lat},${lng}`;
  }
}
