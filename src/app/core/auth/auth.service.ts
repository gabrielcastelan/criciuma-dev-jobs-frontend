import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authenticated = signal(false);
  private readonly token = signal<string | null>(null);

  login(token: string): void {
    this.token.set(token);
    this.authenticated.set(Boolean(token));
  }

  logout(): void {
    this.token.set(null);
    this.authenticated.set(false);
  }

  isAuthenticated(): boolean {
    return this.authenticated();
  }

  getToken(): string | null {
    return this.token();
  }
}
