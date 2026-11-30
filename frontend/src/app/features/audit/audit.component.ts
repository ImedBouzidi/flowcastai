import { Component, inject, signal } from '@angular/core';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { ApiService, AuditEventRow } from '../../core/api/api.service';
import { loadResource } from '../../core/api/resource';
import { StateComponent } from '../../shared/state.component';
import { Column, DataTableComponent } from '../../shared/data-table.component';

@Component({
  selector: 'fc-audit',
  imports: [StateComponent, DataTableComponent, MatPaginatorModule],
  template: `
    <section class="fc-page">
      <h1>Audit trail</h1>
      <p class="fc-sub">High-impact actions in your organization, newest first.</p>
      <div class="fc-card">
        @if (events.loading()) { <fc-state kind="loading" /> }
        @else if (events.error()) { <fc-state kind="error" [message]="events.error()?.message" [requestId]="events.error()?.requestId" (retry)="events.reload()" /> }
        @else { @if (events.data(); as p) {
          @if (p.items.length === 0) { <fc-state kind="empty" message="No audited actions yet." /> }
          @else {
            <fc-data-table [columns]="columns" [rows]="p.items" />
            <mat-paginator [length]="p.total" [pageIndex]="p.page" [pageSize]="p.size" [pageSizeOptions]="[20, 50, 100]" (page)="onPage($event)" />
          }
        } }
      </div>
    </section>
  `,
})
export class AuditComponent {
  private readonly api = inject(ApiService);
  private readonly page = signal({ index: 0, size: 20 });
  protected readonly events = loadResource(() => this.api.auditEvents(this.page().index, this.page().size));
  protected readonly columns: Column<AuditEventRow>[] = [
    { key: 'occurredAt', label: 'When', type: 'date' },
    { key: 'actorEmail', label: 'Who' },
    { key: 'action', label: 'Action', type: 'code' },
    { key: 'aggregateType', label: 'Object' },
    { key: 'requestId', label: 'Request', type: 'code' },
  ];
  protected onPage(e: PageEvent): void {
    this.page.set({ index: e.pageIndex, size: e.pageSize });
    this.events.reload();
  }
}
