/// <reference types="@angular/localize" />

import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import '@angular/localize/init';



bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));

bootstrapApplication(AppComponent, appConfig).catch((error) => {
  console.error(error);
});