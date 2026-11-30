import { Component, inject } from '@angular/core';
import { ApiService, UserRow } from '../../core/api/api.service';
import { loadResource } from '../../core/api/resource';
import { StateComponent } from '../../shared/state.component';
import { Column, DataTableComponent } from '../../shared/data-table.component';

@Component({
  selector: 'fc-users',
  imports: [StateComponent, DataTableComponent],
  template: `
    <section class="fc-page">
      <h1>Users</h1>
      <p class="fc-sub">People in your organization who have signed in. Accounts and roles are managed in Keycloak.</p>
      <div class="fc-card">
        @if (users.loading()) { <fc-state kind="loading" /> }
        @else if (users.error()) { <fc-state kind="error" [message]="users.error()?.message" [requestId]="users.error()?.requestId" (retry)="users.reload()" /> }
        @else if (users.data()?.length === 0) { <fc-state kind="empty" message="No users have signed in yet." /> }
        @else { <fc-data-table [columns]="columns" [rows]="users.data() ?? []" /> }
      </div>
    </section>
  `,
})
export class UsersComponent {
  private readonly api = inject(ApiService);
  protected readonly users = loadResource(() => this.api.users());
  protected readonly columns: Column<UserRow>[] = [
    { key: 'displayName', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'lastLoginAt', label: 'Last sign-in', type: 'date' },
  ];
}
