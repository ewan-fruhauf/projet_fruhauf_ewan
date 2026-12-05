import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Store } from '@ngxs/store';
import { environment } from '../../environments/environment';
import { User, UserSignUp, UserResponse } from '../models/user.model';
import { AuthState } from '../store/auth.state';
import { Login, Logout } from '../store/auth.actions';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  private store = inject(Store);
  private readonly endpoint = `${environment.apiUrl}/users`;

  // Sélecteur NGXS contenant l'utilisateur connecté (persistant dans localStorage via @ngxs/storage-plugin)
  readonly currentUser = this.store.selectSignal(AuthState.user);

  // 1. GET /api/users : Liste tous les utilisateurs
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.endpoint);
  }

  // 2. GET /api/users/:id : Détails d'un utilisateur
  getUserById(id: number | string): Observable<User> {
    return this.http.get<User>(`${this.endpoint}/${id}`);
  }

  // 3. POST /api/users : Créer un utilisateur
  createUser(user: UserSignUp): Observable<UserResponse> {
    return this.http.post<UserResponse>(this.endpoint, user);
  }

  // 4. DELETE /api/users/:id : Supprimer un utilisateur
  deleteUser(id: number | string): Observable<{ success: boolean; message: string; id: number | string }> {
    return this.http.delete<{ success: boolean; message: string; id: number | string }>(`${this.endpoint}/${id}`);
  }

  // 5. POST /api/users/login : Authentification fictive synchronisée avec NGXS
  login(credentials: { login: string; password?: string }): Observable<UserResponse> {
    return this.http.post<UserResponse>(`${this.endpoint}/login`, credentials).pipe(
      tap((response) => {
        if (response.success && response.user) {
          this.setCurrentUser(response.user);
        }
      })
    );
  }

  // Met à jour l'utilisateur connecté dans le Store NGXS
  setCurrentUser(user: User | null): void {
    if (user) {
      this.store.dispatch(
        new Login({
          id: Number(user.id) || 1,
          email: user.email,
          nom: `${user.prenom || ''} ${user.nom || ''}`.trim() || user.login,
          role: user.role || 'Agent de terrain'
        })
      );
    } else {
      this.store.dispatch(new Logout());
    }
  }

  // Déconnecte l'utilisateur actuel via l'action NGXS Logout
  logout(): void {
    this.store.dispatch(new Logout());
  }
}
