import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

/** Reusable loading / empty / error block. */
@Component({
  selector: 'fc-state',
  imports: [MatProgressSpinnerModule, MatButtonModule],
  template: `
    <div class="state" [attr.role]="kind() === 'error' ? 'alert' : 'status'">
      @switch (kind()) {
        @case ('loading') { <mat-spinner diameter="32" aria-label="Loading" /> <p>Loading…</p> }
        @case ('empty') { <span class="material-symbols-outlined">inbox</span><p>{{ message() || 'Nothing here yet.' }}</p> }
        @case ('error') {
          <span class="material-symbols-outlined err">error</span>
          <p>{{ message() || 'Something went wrong.' }}</p>
          @if (requestId()) { <small>Reference: {{ requestId() }}</small> }
          <button mat-stroked-button (click)="retry.emit()">Try again</button>
        }
      }
    </div>
  `,
  styles: `.state{display:flex;flex-direction:column;align-items:center;gap:8px;padding:40px 16px;color:var(--fc-muted);text-align:center}
    .material-symbols-outlined{font-size:36px}.err{color:#c62828}small{font-family:monospace}`,
})
export class StateComponent {
  readonly kind = input.required<'loading' | 'empty' | 'error'>();
  readonly message = input<string>();
  readonly requestId = input<string>();
  readonly retry = output<void>();
}
