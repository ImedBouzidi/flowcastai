import { Component, inject } from '@angular/core';
import { ApiService } from '../../core/api/api.service';
import { loadResource } from '../../core/api/resource';
import { StateComponent } from '../../shared/state.component';
import { LineChartComponent } from '../../shared/chart.component';

/** Phase 1 shell dashboard. Values are illustrative placeholders until Phase 4 delivers real forecasts. */
@Component({
  selector: 'fc-dashboard',
  imports: [StateComponent, LineChartComponent],
  template: `
    <section class="fc-page">
      <h1>Operations overview</h1>
      <p class="fc-sub">Signed-in path verified end to end. Sample figures below are placeholders, not model results.</p>
      @if (org.loading()) {
        <fc-state kind="loading" />
      } @else if (org.error()) {
        <fc-state kind="error" [message]="org.error()?.message" [requestId]="org.error()?.requestId" (retry)="org.reload()" />
      } @else {
          <div class="fc-grid">
            @for (k of kpis; track k.label) {
              <div class="fc-card kpi"><span>{{ k.label }}</span><strong>{{ k.value }}</strong><em>sample</em></div>
            }
          </div>
          <div class="fc-card chart">
            <h2>Demand vs. forecast (sample)</h2>
            <fc-line-chart label="Sample demand and forecast" [categories]="days" [series]="series" />
          </div>
      }
    </section>
  `,
  styles: `.kpi{display:flex;flex-direction:column;gap:6px}.kpi span{color:var(--fc-muted);font-size:13px}
    .kpi strong{font-size:28px;font-weight:600}.kpi em{font-size:11px;color:#b26a00;font-style:normal;text-transform:uppercase;letter-spacing:.06em}
    .chart{margin-top:16px}.chart h2{font-size:15px;margin:0 0 8px;font-weight:600}`,
})
export class DashboardComponent {
  private readonly api = inject(ApiService);
  protected readonly org = loadResource(() => this.api.organization());
  protected readonly kpis = [
    { label: 'Products tracked', value: '—' },
    { label: 'Stockout risks', value: '—' },
    { label: 'Late-delivery risks', value: '—' },
    { label: 'Pending recommendations', value: '—' },
  ];
  protected readonly days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  protected readonly series = [
    { name: 'Actual', data: [120, 132, 101, 134, 90, 230, 210] },
    { name: 'Forecast', data: [115, 128, 110, 130, 98, 215, 220], dashed: true },
  ];
}
