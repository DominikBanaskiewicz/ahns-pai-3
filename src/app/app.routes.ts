import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'pantry',
  },
  {
    path: 'pantry',
    loadComponent: () => import('./pages/pantry/pantry.component').then((module) => module.PantryComponent),
  },
  {
    path: 'add',
    loadComponent: () => import('./pages/add-product/add-product.component').then((module) => module.AddProductComponent),
  },
  {
    path: 'add-product',
    pathMatch: 'full',
    redirectTo: 'add',
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./pages/product-detail/product-detail.component').then((module) => module.ProductDetailComponent),
  },
  {
    path: 'categories',
    loadComponent: () => import('./pages/categories/categories.component').then((module) => module.CategoriesComponent),
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.component').then((module) => module.SettingsComponent),
  },
  {
    path: '**',
    redirectTo: 'pantry',
  },
];