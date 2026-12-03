import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngxs/store';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { AuthState } from './store/auth.state';
import { FavoritesState } from './core/states/favorites/favorites.state';

describe('AppComponent', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideStore([AuthState, FavoritesState])
      ]
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('devrait créer l\'application', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('devrait contenir le titre TERRA SHIELD dans le template', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-title')?.textContent).toContain('TERRA SHIELD');
  });

  it('devrait afficher les liens de navigation principaux', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const navText = compiled.querySelector('.nav-links')?.textContent;
    expect(navText).toContain('Pollutions');
    expect(navText).toContain('Déclarer');
    expect(navText).toContain('Favoris');
    expect(navText).toContain('Utilisateurs');
    expect(navText).toContain('Inscription');
  });

  it('devrait connecter puis déconnecter l\'utilisateur via les actions NGXS', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    app.login();
    fixture.detectChanges();
    expect(app.isAuthenticated()).toBeTrue();
    expect(app.username()).toBe('Alex Martin');

    app.logout();
    fixture.detectChanges();
    expect(app.isAuthenticated()).toBeFalse();
    expect(app.currentUser()).toBeNull();
  });
});
