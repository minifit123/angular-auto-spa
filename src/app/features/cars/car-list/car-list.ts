import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Car, CarStatus } from '../../../shared/models/car.model';
import { CarService } from '../../../shared/services/car';
import { CarCard } from '../../../shared/components/car-card/car-card';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'auto-car-list',
  imports: [CommonModule, FormsModule, RouterLink, CarCard],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css',
})
export class CarList implements OnInit {
  private readonly carService = inject(CarService);
  private readonly authService = inject(AuthService);

  products$!: Observable<Car[]>;
  readonly isLoggedIn$ = this.authService.isAuth$;
  searchQuery = '';
  selectedStatus: string = 'All';

  readonly CarStatus = CarStatus;
  readonly statusKeys = Object.keys(CarStatus) as Array<keyof typeof CarStatus>;

  ngOnInit(): void {
    this.products$ = this.carService.getAll();
  }

  filterItems(): void {
    this.carService.filterItems(this.searchQuery, this.selectedStatus);
  }

  resetFilters(element: HTMLInputElement): void {
    this.searchQuery = '';
    this.selectedStatus = 'All';
    this.filterItems();
    element.focus();
  }

  handleCardAction(id: number): void {
    console.log(`Користувач натиснув кнопку на товарі з ID: ${id}`);
    this.carService.deleteItem(id).subscribe({
      error: () => {
        // Error notification is handled inside CarService via catchError + ToastrService
      },
    });
  }
}