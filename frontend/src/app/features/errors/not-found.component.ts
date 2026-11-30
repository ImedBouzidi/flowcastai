import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'fc-not-found',
  imports: [RouterLink, MatButtonModule],
  template: `<section class="fc-page"><div class="fc-card">
    <h1>Page not found</h1><p class="fc-sub">This page doesn't exist.</p>
    <a mat-flat-button routerLink="/">Go home</a></div></section>`,
})
export class NotFoundComponent {}
