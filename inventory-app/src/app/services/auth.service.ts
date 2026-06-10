import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:5000/auth';
  private readonly tokenKey = 'jwt_token';
  isLoggedIn = signal(false);

  constructor(private http: HttpClient) {
    this.isLoggedIn.set(!!localStorage.getItem(this.tokenKey));
  }

  login(usuario: string, password: string) {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, { usuario, password }).pipe(
      tap(response => {
        localStorage.setItem(this.tokenKey, response.token);
        this.isLoggedIn.set(true);
      })
    );
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.isLoggedIn.set(false);
  }
}
