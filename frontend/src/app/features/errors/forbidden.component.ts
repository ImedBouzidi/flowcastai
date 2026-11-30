import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'fc-forbidden',
  imports: [RouterLink, MatButtonModule],
  template: `<section class="fc-page"><div class="fc-card">
    <h1>Access denied</h1><p class="fc-sub">Your role does not allow this page. Ask an administrator if you need access.</p>
    <a mat-flat-button routerLink="/dashboard">Back to dashboard</a></div></section>`,
})
export class ForbiddenComponent {}
