import { Pollution } from '../../../models/pollution.model';

export class AddFavorite {
  static readonly type = '[Favorites] Add Favorite';
  constructor(public pollution: Pollution) {}
}

export class RemoveFavorite {
  static readonly type = '[Favorites] Remove Favorite';
  constructor(public pollutionId: number | string) {}
}

export class ClearFavorites {
  static readonly type = '[Favorites] Clear Favorites';
}

export class ToggleFavorite {
  static readonly type = '[Favorites] Toggle Favorite';
  constructor(public pollution: Pollution) {}
}
