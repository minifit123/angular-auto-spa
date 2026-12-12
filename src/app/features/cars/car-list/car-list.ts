import { Component } from '@angular/core';
import { Car } from '../../../shared/models/car.model';
import { CARS } from '../../../shared/mock-data';
import { CarCard } from '../../../shared/components/car-card/car-card';

@Component({
  selector: 'auto-car-list',
  imports: [CarCard],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css',
})
export class CarList {
  public cars: Car[] = CARS;
}
