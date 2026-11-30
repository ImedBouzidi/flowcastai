import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { roleGuard } from './core/auth/role.guard';
import { ShellComponent } from './layout/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', title: 'Dashboard · FlowCast', loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      { path: 'profile', title: 'Profile · FlowCast', loadComponent: () => import('./features/profile/profile.component').then((m) => m.ProfileComponent) },
      {
        path: 'audit',
        title: 'Audit trail · FlowCast',
        canActivate: [roleGuard('ADMIN', 'MANAGER')],
        loadComponent: () => import('./features/audit/audit.component').then((m) => m.AuditComponent),
      },
      {
        path: 'admin/users',
        title: 'Users · FlowCast',
        canActivate: [roleGuard('ADMIN')],
        loadComponent: () => import('./features/admin/users.component').then((m) => m.UsersComponent),
      },
      { path: 'forbidden', title: 'Access denied', loadComponent: () => import('./features/errors/forbidden.component').then((m) => m.ForbiddenComponent) },
    ],
  },
  { path: '**', title: 'Not found', loadComponent: () => import('./features/errors/not-found.component').then((m) => m.NotFoundComponent) },
];
