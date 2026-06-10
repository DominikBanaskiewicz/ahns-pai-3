import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PantryService } from '../../../core/services/pantry.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-success mb-4">
      <div class="container">
        <a class="navbar-brand" routerLink="/pantry">🏠 Spiżarnia</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav me-auto">
            <li>
              <a class="nav-link" routerLink="/pantry" routerLinkActive="active">Spiżarnia</a>
            </li>
            <li>
              <a class="nav-link" routerLink="/add" routerLinkActive="active">+ Dodaj</a>
            </li>
            <li>
              <a class="nav-link" routerLink="/categories" routerLinkActive="active">Kategorie</a>
            </li>
            <li>
              <a class="nav-link" routerLink="/settings" routerLinkActive="active">Ustawienia</a>
            </li>
          </ul>
          <div>
            @if (pantry.expiredCount() > 0) {
              <span class="navbar-text text-warning">
                ⚠️
                <span class="badge bg-warning text-dark">
                  {{ pantry.expiredCount() }}
                </span>
                przeterminowanych
              </span>
            }
          </div>
        </div>
      </div>
    </nav>
  `,
})
export class NavbarComponent {
  pantry = inject(PantryService); // inject() - nowoczesne DI bez konstruktora
}