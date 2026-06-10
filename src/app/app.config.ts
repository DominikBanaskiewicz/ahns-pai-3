import { ApplicationConfig } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

// Klasyczne NgModule scalało deklaracje, importy i providerów w modułach.
// W podejściu standalone każdy komponent importuje własne zależności, a konfiguracja aplikacji siedzi w app.config.ts.
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })),
    provideAnimations(),
  ],
};