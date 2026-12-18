import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Car, CarStatus } from '../../../shared/models/car.model';
import { CarService } from '../../../shared/services/car';
import { StatusColorPipe } from '../../../shared/pipes/status-color-pipe';

@Component({
  selector: 'auto-car-details',
  imports: [CommonModule, RouterLink, DatePipe, StatusColorPipe],
  templateUrl: './car-details.html',
  styleUrl: './car-details.css',
})
export class CarDetails implements OnInit {
  private readonly carService = inject(CarService);

  @Input() id!: string;
  car$!: Observable<Car | undefined>;
  readonly CarStatus = CarStatus;

  ngOnInit(): void {
    this.car$ = this.carService.getById(this.id);
  }
}
