import { Component, computed, input } from '@angular/core';
import { NgxEchartsDirective } from 'ngx-echarts';
import type { EChartsOption } from 'echarts';

export interface Series { name: string; data: number[]; dashed?: boolean; }

/** Reusable line chart wrapper around ECharts. */
@Component({
  selector: 'fc-line-chart',
  imports: [NgxEchartsDirective],
  template: `<div echarts [options]="options()" class="chart" role="img" [attr.aria-label]="label()"></div>`,
  styles: `.chart{height:280px;width:100%}`,
})
export class LineChartComponent {
  readonly label = input('Chart');
  readonly categories = input.required<string[]>();
  readonly series = input.required<Series[]>();
  readonly options = computed<EChartsOption>(() => ({
    grid: { left: 40, right: 16, top: 32, bottom: 28 },
    tooltip: { trigger: 'axis' },
    legend: { top: 0 },
    xAxis: { type: 'category', data: this.categories() },
    yAxis: { type: 'value' },
    series: this.series().map((s) => ({ name: s.name, type: 'line', smooth: true, data: s.data, lineStyle: s.dashed ? { type: 'dashed' } : undefined })),
  }));
}
