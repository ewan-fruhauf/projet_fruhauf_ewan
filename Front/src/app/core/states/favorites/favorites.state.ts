import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Pollution } from '../../../models/pollution.model';
import { AddFavorite, ClearFavorites, RemoveFavorite, ToggleFavorite } from './favorites.actions';

export interface FavoritesStateModel {
  items: Pollution[];
}

@State<FavoritesStateModel>({
  name: 'favorites',
  defaults: {
    items: []
  }
})
@Injectable()
export class FavoritesState {
  @Selector()
  static items(state: FavoritesStateModel): Pollution[] {
    return state.items;
  }

  @Selector()
  static countFavorites(state: FavoritesStateModel): number {
    return state.items.length;
  }

  @Selector()
  static favoriteIds(state: FavoritesStateModel): Set<string> {
    return new Set(state.items.map((p) => String(p.id)));
  }

  @Action(AddFavorite)
  addFavorite(ctx: StateContext<FavoritesStateModel>, action: AddFavorite): void {
    const state = ctx.getState();
    const exists = state.items.some((item) => String(item.id) === String(action.pollution.id));
    if (!exists) {
      ctx.patchState({
        items: [...state.items, action.pollution]
      });
    }
  }

  @Action(RemoveFavorite)
  removeFavorite(ctx: StateContext<FavoritesStateModel>, action: RemoveFavorite): void {
    const state = ctx.getState();
    ctx.patchState({
      items: state.items.filter((item) => String(item.id) !== String(action.pollutionId))
    });
  }

  @Action(ClearFavorites)
  clearFavorites(ctx: StateContext<FavoritesStateModel>): void {
    ctx.setState({
      items: []
    });
  }

  @Action(ToggleFavorite)
  toggleFavorite(ctx: StateContext<FavoritesStateModel>, action: ToggleFavorite): void {
    const state = ctx.getState();
    const exists = state.items.some((item) => String(item.id) === String(action.pollution.id));
    if (exists) {
      ctx.patchState({
        items: state.items.filter((item) => String(item.id) !== String(action.pollution.id))
      });
    } else {
      ctx.patchState({
        items: [...state.items, action.pollution]
      });
    }
  }
}
