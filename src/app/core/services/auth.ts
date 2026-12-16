import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken?: string;
  token?: string;
  user?: {
    id: number | string;
    email: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private isAuthSubject$ = new BehaviorSubject<boolean>(this.hasToken());
  public isAuth$ = this.isAuthSubject$.asObservable();

  private hasToken(): boolean {
    return Boolean(localStorage.getItem('token'));
  }

  private saveToken(res: AuthResponse): void {
    const token = res.accessToken ?? res.token;
    if (token) {
      localStorage.setItem('token', token);
      this.isAuthSubject$.next(true);
    }
  }

  login(credentials: AuthCredentials): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>('login', credentials)
      .pipe(tap((res) => this.saveToken(res)));
  }

  register(credentials: AuthCredentials): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>('register', credentials)
      .pipe(tap((res) => this.saveToken(res)));
  }

  logout(): void {
    localStorage.removeItem('token');
    this.isAuthSubject$.next(false);
    void this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return this.hasToken();
  }
}