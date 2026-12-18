import { Pipe, PipeTransform } from '@angular/core';
import { CarStatus } from '../models/car.model';

@Pipe({
  name: 'statusColor',
})
export class StatusColorPipe implements PipeTransform {
  transform(status: CarStatus | string | null | undefined): string {
    switch (status) {
      case CarStatus.Available:
        return '#e8f5e9';
      case CarStatus.Reserved:
        return '#fff8e1';
      case CarStatus.Sold:
        return '#ffebee';
      default:
        return '#f0f2f5';
    }
  }
}
