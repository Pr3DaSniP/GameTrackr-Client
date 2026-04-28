import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface AuthUser {
  userId: string;
  username: string;
  email: string;
}

export interface RegisterRequest {
  email: string;
    username: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userKey = 'auth_user';

  // Signal — reactive state, components auto-update when it changes
  isAuthenticated = signal<boolean>(!!localStorage.getItem(this.userKey));
  currentUser = signal<AuthUser | null>(this.loadUser());

  constructor(private http: HttpClient, private router: Router) {}

  register(request: RegisterRequest) {
    return this.http
      .post<AuthUser>(`${environment.apiUrl}/auth/register`, request,
        { withCredentials: true }
      )
      .pipe(tap(response => this.storeUser(response)));
  }

  login(request: LoginRequest) {
    return this.http
      .post<AuthUser>(`${environment.apiUrl}/auth/login`, request,
        { withCredentials: true }
      )
      .pipe(tap(response => this.storeUser(response)));
  }

  logout() {
    this.http.post(`${environment.apiUrl}/auth/logout`, {}, 
      { withCredentials: true }).subscribe();
    localStorage.removeItem(this.userKey);
    this.isAuthenticated.set(false);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  private storeUser(response: AuthUser) {
    localStorage.setItem(this.userKey, JSON.stringify(response));
    this.isAuthenticated.set(true);
    this.currentUser.set(response);
  }

  private loadUser(): AuthUser | null {
    const stored = localStorage.getItem(this.userKey);
    return stored ? JSON.parse(stored) : null;
  }

  updateCurrentUser(updates: Partial<AuthUser>) {
    const current = this.currentUser();
    if (!current) return;
    const updated = { ...current, ...updates };
    this.currentUser.set(updated);
    localStorage.setItem(this.userKey, JSON.stringify(updated));
  }

  clearSession() {
    localStorage.removeItem(this.userKey);
    this.isAuthenticated.set(false);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }
}