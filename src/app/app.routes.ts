import { Routes } from '@angular/router';
import { CarList } from './features/cars/car-list/car-list';
import { CarDetails } from './features/cars/car-details/car-details';
import { NotFound } from './core/pages/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'cars', pathMatch: 'full' },
  { path: 'cars', component: CarList },
  { path: 'car/:id', component: CarDetails },
  { path: '**', component: NotFound },
];
