import { Component, inject } from '@angular/core';
import { ApiService } from '../../core/api/api.service';
import { loadResource } from '../../core/api/resource';
import { StateComponent } from '../../shared/state.component';

/** Calls the protected /api/me endpoint: proves token → gateway → service → database. */
@Component({
  selector: 'fc-profile',
  imports: [StateComponent],
  template: `
    <section class="fc-page">
      <h1>Your profile</h1>
      <p class="fc-sub">As seen by the server after validating your token.</p>
      <div class="fc-card">
        @if (me.loading()) { <fc-state kind="loading" /> }
        @else if (me.error()) { <fc-state kind="error" [message]="me.error()?.message" [requestId]="me.error()?.requestId" (retry)="me.reload()" /> }
        @else { @if (me.data(); as m) {
          <dl>
            <dt>Name</dt><dd>{{ m.displayName }}</dd>
            <dt>Email</dt><dd>{{ m.email }}</dd>
            <dt>Primary role</dt><dd>{{ m.role }}</dd>
            <dt>All roles</dt><dd>{{ m.roles.join(', ') }}</dd>
            <dt>Organization id</dt><dd><code>{{ m.organizationId }}</code></dd>
          </dl>
        } }
      </div>
    </section>
  `,
  styles: `dl{display:grid;grid-template-columns:160px 1fr;gap:10px 16px;margin:0}dt{color:var(--fc-muted)}dd{margin:0}
    @media (max-width:600px){dl{grid-template-columns:1fr}}`,
})
export class ProfileComponent {
  private readonly api = inject(ApiService);
  protected readonly me = loadResource(() => this.api.me());
}
