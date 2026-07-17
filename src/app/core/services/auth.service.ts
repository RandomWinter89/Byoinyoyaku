import {Injectable, inject, signal} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, map } from 'rxjs';
import { environment } from '../../../environment/environment';
import {LoginRequest} from '@core/dto/LoginRequest';
import {AuthResponse} from '@core/dto/AuthResponse';
import {RegisterRequest} from '@core/dto/RegisterRequest';
import {UserAccountDTO} from '@core/dto/UserAccountDTO';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly API = `${environment.apiUrl}/api/auth`;
  readonly isLoggedIn = signal<boolean>(!!localStorage.getItem('token'));

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<{ status: number; data: AuthResponse }>(`${this.API}/sign-in`, credentials)
      .pipe(
        tap((res) => {
          localStorage.setItem('token', res.data.token);
          localStorage.setItem('userId', res.data.id);
          this.isLoggedIn.set(true);   // ← sync signal on login
        }),
        map((res) => res.data)
      );
  }

  register(payload: RegisterRequest): Observable<Boolean> {
    return this.http
      .post<{ status: number; data: Boolean }>(`${this.API}/sign-up`, payload)
      .pipe(map((res) => res.data));
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    this.isLoggedIn.set(false);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
