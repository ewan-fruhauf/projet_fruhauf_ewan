import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Login, Logout } from './auth.actions';
import { AuthStateModel, UserProfile } from './auth.model';

@State<AuthStateModel>({
  name: 'auth',
  defaults: {
    user: null,
    isAuthenticated: false
  }
})
@Injectable()
export class AuthState {
  @Selector()
  static user(state: AuthStateModel): UserProfile | null {
    return state.user;
  }

  @Selector()
  static isAuthenticated(state: AuthStateModel): boolean {
    return state.isAuthenticated;
  }

  @Selector()
  static username(state: AuthStateModel): string {
    return state.user ? state.user.nom : '';
  }

  @Action(Login)
  login(ctx: StateContext<AuthStateModel>, action: Login): void {
    const { email, nom, id, role } = action.payload;
    ctx.patchState({
      user: {
        id: id ?? 1,
        email,
        nom,
        role: role ?? 'Agent de terrain'
      },
      isAuthenticated: true
    });
  }

  @Action(Logout)
  logout(ctx: StateContext<AuthStateModel>): void {
    ctx.setState({
      user: null,
      isAuthenticated: false
    });
  }
}
