import { TestBed } from '@angular/core/testing';
import { provideStore, Store } from '@ngxs/store';
import { Pollution } from '../../../models/pollution.model';
import { FavoritesState } from './favorites.state';
import { AddFavorite, ClearFavorites, RemoveFavorite, ToggleFavorite } from './favorites.actions';

describe('FavoritesState', () => {
  let store: Store;

  const samplePollution1: Pollution = {
    id: 1,
    titre: 'Décharge sauvage',
    type: 'Dépôt sauvage',
    description: 'Déchets divers en forêt',
    lieu: 'Fontainebleau',
    dateObservation: '2026-10-18',
    latitude: 48.4,
    longitude: 2.7
  };

  const samplePollution2: Pollution = {
    id: 2,
    titre: 'Nappe hydrocarbures',
    type: 'Eau',
    description: 'Pollution fluviale',
    lieu: 'Rouen',
    dateObservation: '2026-10-19',
    latitude: 49.4,
    longitude: 1.1
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideStore([FavoritesState])]
    });
    store = TestBed.inject(Store);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('devrait démarrer avec une liste de favoris vide', () => {
    expect(store.selectSnapshot(FavoritesState.items)).toEqual([]);
    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(0);
  });

  it('AddFavorite devrait ajouter une pollution sans créer de doublon', () => {
    store.dispatch(new AddFavorite(samplePollution1));
    store.dispatch(new AddFavorite(samplePollution1));

    const items = store.selectSnapshot(FavoritesState.items);
    expect(items.length).toBe(1);
    expect(items[0].id).toBe(1);
    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(1);
  });

  it('RemoveFavorite devrait retirer la pollution par ID de manière immuable', () => {
    store.dispatch([new AddFavorite(samplePollution1), new AddFavorite(samplePollution2)]);
    store.dispatch(new RemoveFavorite(1));

    const items = store.selectSnapshot(FavoritesState.items);
    expect(items.length).toBe(1);
    expect(items[0].id).toBe(2);
  });

  it('ToggleFavorite devrait ajouter puis retirer la pollution', () => {
    store.dispatch(new ToggleFavorite(samplePollution1));
    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(1);

    store.dispatch(new ToggleFavorite(samplePollution1));
    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(0);
  });

  it('ClearFavorites devrait vider tous les favoris', () => {
    store.dispatch([new AddFavorite(samplePollution1), new AddFavorite(samplePollution2)]);
    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(2);

    store.dispatch(new ClearFavorites());
    expect(store.selectSnapshot(FavoritesState.items)).toEqual([]);
    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(0);
  });
});
