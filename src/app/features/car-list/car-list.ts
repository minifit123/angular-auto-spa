import { Component } from '@angular/core';
import { Car } from '../../shared/models/car';

@Component({
  selector: 'auto-car-list',
  imports: [],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css',
})
export class CarList {
  protected readonly cars: Car[] = [
    { id: 1, brand: 'Toyota', model: 'Camry', year: 2022, fuelType: 'Гібрид', priceUsd: 26500 },
    { id: 2, brand: 'Volkswagen', model: 'Golf', year: 2021, fuelType: 'Бензин', priceUsd: 18200 },
    { id: 3, brand: 'Tesla', model: 'Model 3', year: 2023, fuelType: 'Електро', priceUsd: 34900 },
    { id: 4, brand: 'BMW', model: 'X5', year: 2020, fuelType: 'Дизель', priceUsd: 43000 },
  ];
}
