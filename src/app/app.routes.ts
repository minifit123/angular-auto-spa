import { Routes } from '@angular/router';
import { CarList } from './features/cars/car-list/car-list';
import { CarForm } from './features/cars/car-form/car-form';
import { CarDetails } from './features/cars/car-details/car-details';
import { NotFound } from './core/pages/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'cars', pathMatch: 'full' },
  { path: 'cars', component: CarList },
  { path: 'car/new', component: CarForm },
  { path: 'car/:id', component: CarDetails },
  { path: '**', component: NotFound },
];
