import { Component, Input } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Car } from '../../models/car.model';

@Component({
  selector: 'auto-car-card',
  imports: [CommonModule, DatePipe],
  templateUrl: './car-card.html',
  styleUrl: './car-card.css',
})
export class CarCard {
  @Input({ required: true }) car!: Car;
}
