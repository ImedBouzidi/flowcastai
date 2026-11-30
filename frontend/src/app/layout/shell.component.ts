import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { AppRole, AuthService } from '../core/auth/auth.service';

interface NavItem { path: string; label: string; icon: string; roles?: AppRole[]; }

const NAV: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: 'monitoring' },
  { path: '/audit', label: 'Audit trail', icon: 'history', roles: ['ADMIN', 'MANAGER'] },
  { path: '/admin/users', label: 'Users', icon: 'group', roles: ['ADMIN'] },
];

@Component({
  selector: 'fc-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatSidenavModule, MatToolbarModule, MatListModule, MatButtonModule, MatMenuModule],
  template: `
    <mat-sidenav-container class="container">
      <mat-sidenav #nav [mode]="isMobile() ? 'over' : 'side'" [opened]="!isMobile()" class="sidenav">
        <div class="brand"><span class="material-symbols-outlined">insights</span> FlowCast <b>AI</b></div>
        <mat-nav-list>
          @for (item of navItems(); track item.path) {
            <a mat-list-item [routerLink]="item.path" routerLinkActive="active" (click)="isMobile() && nav.close()">
              <span matListItemIcon class="material-symbols-outlined">{{ item.icon }}</span>
              <span matListItemTitle>{{ item.label }}</span>
            </a>
          }
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content>
        <mat-toolbar class="toolbar">
          @if (isMobile()) {
            <button mat-icon-button (click)="nav.toggle()" aria-label="Open menu"><span class="material-symbols-outlined">menu</span></button>
          }
          <span class="org">{{ auth.organizationName() }}</span>
          <span class="spacer"></span>
          <button mat-button [matMenuTriggerFor]="menu">
            <span class="material-symbols-outlined">account_circle</span> {{ auth.displayName() }}
          </button>
          <mat-menu #menu="matMenu">
            <a mat-menu-item routerLink="/profile">Profile</a>
            <button mat-menu-item (click)="auth.logout()">Sign out</button>
          </mat-menu>
        </mat-toolbar>
        <main><router-outlet /></main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: `
    .container{height:100vh}
    .sidenav{width:240px;background:#0f1b2d;color:#dbe4f3;border-right:0}
    .brand{display:flex;align-items:center;gap:8px;padding:20px;font-size:18px;font-weight:600;color:#fff}
    .brand b{color:#4fb3ff}
    .sidenav a{color:#c6d2e6 !important;border-radius:8px;margin:2px 8px;width:auto}
    .sidenav a.active{background:rgba(79,179,255,.15);color:#fff !important}
    .sidenav .material-symbols-outlined{color:inherit}
    .toolbar{background:var(--fc-surface);border-bottom:1px solid var(--fc-border);position:sticky;top:0;z-index:2}
    .org{font-size:15px;font-weight:500;color:var(--fc-muted)}
    .spacer{flex:1}
  `,
})
export class ShellComponent {
  protected readonly auth = inject(AuthService);
  protected readonly isMobile = toSignal(
    inject(BreakpointObserver).observe('(max-width: 900px)').pipe(map((r) => r.matches)),
    { initialValue: false },
  );
  protected readonly navItems = computed(() => NAV.filter((n) => !n.roles || n.roles.some((r) => this.auth.roles().includes(r))));
}
