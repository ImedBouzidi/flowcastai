import { Component, computed, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';

export interface Column<T> {
  key: keyof T & string;
  label: string;
  type?: 'text' | 'date' | 'code';
}

/** Reusable, responsive (horizontal scroll) data table. */
@Component({
  selector: 'fc-data-table',
  imports: [MatTableModule, DatePipe],
  template: `
    <div class="wrap">
      <table mat-table [dataSource]="rows()">
        @for (c of columns(); track c.key) {
          <ng-container [matColumnDef]="c.key">
            <th mat-header-cell *matHeaderCellDef>{{ c.label }}</th>
            <td mat-cell *matCellDef="let row">
              @switch (c.type) {
                @case ('date') { {{ row[c.key] ? (row[c.key] | date: 'medium') : '—' }} }
                @case ('code') { <code>{{ row[c.key] }}</code> }
                @default { {{ row[c.key] ?? '—' }} }
              }
            </td>
          </ng-container>
        }
        <tr mat-header-row *matHeaderRowDef="keys()"></tr>
        <tr mat-row *matRowDef="let row; columns: keys()"></tr>
      </table>
    </div>
  `,
  styles: `.wrap{overflow-x:auto}table{width:100%;min-width:560px}code{font-size:12px;color:var(--fc-muted)}`,
})
export class DataTableComponent<T> {
  readonly columns = input.required<Column<T>[]>();
  readonly rows = input.required<T[]>();
  readonly keys = computed(() => this.columns().map((c) => c.key));
}
