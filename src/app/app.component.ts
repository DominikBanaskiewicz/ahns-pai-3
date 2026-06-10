import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, RouterOutlet],
  template: `
    <div class="app-shell">
      <app-navbar></app-navbar>
      <main class="app-main container-xxl py-4 py-lg-5">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [
    `
      .app-shell {
        min-height: 100vh;
      }

      .app-main {
        position: relative;
        animation: fade-in-up 420ms ease-out both;
      }
    `,
  ],
})
export class AppComponent {}