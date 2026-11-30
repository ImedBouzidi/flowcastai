import { Injectable, computed, inject, signal } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { environment } from '../../../environments/environment';

export type AppRole = 'ADMIN' | 'MANAGER' | 'ANALYST';

interface AccessTokenClaims {
  sub?: string;
  email?: string;
  name?: string;
  organization_id?: string;
  organization_name?: string;
  realm_access?: { roles?: string[] };
}

/**
 * OIDC authorization-code flow with PKCE against Keycloak.
 * Roles here drive navigation only — the backend is the authority.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly oauth = inject(OAuthService);
  private readonly claims = signal<AccessTokenClaims | null>(null);

  readonly isAuthenticated = computed(() => this.claims() !== null);
  readonly displayName = computed(() => this.claims()?.name ?? this.claims()?.email ?? '');
  readonly organizationName = computed(() => this.claims()?.organization_name ?? '');
  readonly roles = computed<AppRole[]>(() =>
    (this.claims()?.realm_access?.roles ?? []).filter((r): r is AppRole => ['ADMIN', 'MANAGER', 'ANALYST'].includes(r)),
  );

  async init(): Promise<void> {
    this.oauth.configure({
      issuer: environment.oidc.issuer,
      clientId: environment.oidc.clientId,
      redirectUri: window.location.origin + '/',
      postLogoutRedirectUri: window.location.origin + '/',
      responseType: 'code',
      scope: environment.oidc.scope,
      requireHttps: environment.production,
      showDebugInformation: !environment.production,
      useSilentRefresh: false,
      timeoutFactor: 0.75,
    });
    this.oauth.events.subscribe(() => this.refreshClaims());
    try {
      await this.oauth.loadDiscoveryDocumentAndTryLogin();
      this.oauth.setupAutomaticSilentRefresh(); // uses the refresh token in code flow
    } catch (e) {
      console.error('Identity provider unreachable', e);
    }
    this.refreshClaims();
  }

  login(targetUrl?: string): void {
    this.oauth.initCodeFlow(targetUrl ?? window.location.pathname);
  }

  logout(): void {
    this.oauth.logOut();
    this.claims.set(null);
  }

  accessToken(): string | null {
    return this.oauth.hasValidAccessToken() ? this.oauth.getAccessToken() : null;
  }

  hasAnyRole(...roles: AppRole[]): boolean {
    return roles.some((r) => this.roles().includes(r));
  }

  private refreshClaims(): void {
    const token = this.accessToken();
    this.claims.set(token ? decodeJwtPayload<AccessTokenClaims>(token) : null);
  }
}

export function decodeJwtPayload<T>(token: string): T | null {
  try {
    const part = token.split('.')[1];
    const json = atob(part.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decodeURIComponent(escape(json))) as T;
  } catch {
    return null;
  }
}
