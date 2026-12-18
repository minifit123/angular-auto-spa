import { Routes } from '@angular/router';
import { CarList } from './features/cars/car-list/car-list';
import { CarForm } from './features/cars/car-form/car-form';
import { CarDetails } from './features/cars/car-details/car-details';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { NotFound } from './core/pages/not-found/not-found';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'cars', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'cars', component: CarList },
  { path: 'car/new', component: CarForm, canActivate: [authGuard] },
  { path: 'car/:id', component: CarDetails },
  { path: '**', component: NotFound },
];