import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Car, CarStatus } from '../../models/car.model';
import { TruncatePipe } from '../../pipes/truncate-pipe';
import { Highlight } from '../../directives/highlight';

@Component({
  selector: 'auto-car-card',
  imports: [CommonModule, DatePipe, RouterLink, TruncatePipe, Highlight],
  templateUrl: './car-card.html',
  styleUrl: './car-card.css',
})
export class CarCard {
  @Input({ required: true }) car!: Car;
  @Output() actionClick = new EventEmitter<number>();

  readonly CarStatus = CarStatus;

  onBtnClick(): void {
    this.actionClick.emit(this.car.id);
  }
}
