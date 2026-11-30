import { TestBed } from '@angular/core/testing';
import { Router, UrlTree, provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { AuthService, decodeJwtPayload } from './auth.service';
import { roleGuard } from './role.guard';

describe('roleGuard', () => {
  function run(userRoles: string[], required: ('ADMIN' | 'MANAGER' | 'ANALYST')[]) {
    const roles = signal(userRoles);
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: AuthService, useValue: { hasAnyRole: (...r: string[]) => r.some((x) => roles().includes(x)) } }],
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return TestBed.runInInjectionContext(() => roleGuard(...required)({} as any, {} as any));
  }

  it('allows a user with a required role', () => {
    expect(run(['ADMIN'], ['ADMIN'])).toBeTrue();
  });

  it('redirects others to /forbidden', () => {
    const result = run(['ANALYST'], ['ADMIN', 'MANAGER']) as UrlTree;
    expect(TestBed.inject(Router).serializeUrl(result)).toBe('/forbidden');
  });
});

describe('decodeJwtPayload', () => {
  it('reads claims from a token', () => {
    const payload = btoa(JSON.stringify({ realm_access: { roles: ['MANAGER'] } })).replace(/=+$/, '');
    expect(decodeJwtPayload<{ realm_access: { roles: string[] } }>(`x.${payload}.y`)?.realm_access.roles).toEqual(['MANAGER']);
  });
  it('returns null for garbage', () => {
    expect(decodeJwtPayload('nope')).toBeNull();
  });
});
