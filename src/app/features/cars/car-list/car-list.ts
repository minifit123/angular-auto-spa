import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Car } from '../../../shared/models/car.model';
import { CARS } from '../../../shared/mock-data';
import { CarCard } from '../../../shared/components/car-card/car-card';

@Component({
  selector: 'auto-car-list',
  imports: [CommonModule, CarCard],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css',
})
export class CarList {
  cars: Car[] = CARS;

  handleCardAction(id: number): void {
    console.log(`Користувач натиснув кнопку на товарі з ID: ${id}`);
  }
}
