import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface Me { id: string; organizationId: string; email: string; displayName: string; role: string; roles: string[]; }
export interface Organization { id: string; name: string; timezone: string; currency: string; }
export interface UserRow { id: string; email: string; displayName: string; role: string; lastLoginAt: string | null; }
export interface AuditEventRow { id: string; actorEmail: string; action: string; aggregateType: string; aggregateId: string; reason: string | null; requestId: string; occurredAt: string; }
export interface Page<T> { items: T[]; page: number; size: number; total: number; }

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  me() { return this.http.get<Me>(`${this.base}/me`); }
  organization() { return this.http.get<Organization>(`${this.base}/organization`); }
  users() { return this.http.get<UserRow[]>(`${this.base}/admin/users`); }
  auditEvents(page = 0, size = 20) {
    return this.http.get<Page<AuditEventRow>>(`${this.base}/audit-events`, { params: new HttpParams().set('page', page).set('size', size) });
  }
}
