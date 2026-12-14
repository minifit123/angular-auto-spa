import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Car, CarStatus } from '../../../shared/models/car.model';
import { CARS } from '../../../shared/mock-data';
import { CarCard } from '../../../shared/components/car-card/car-card';

@Component({
  selector: 'auto-car-list',
  imports: [CommonModule, FormsModule, CarCard],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css',
})
export class CarList {
  allProducts: Car[] = CARS;
  filteredProducts: Car[] = [...this.allProducts];

  searchQuery = '';
  selectedStatus: string = 'All';

  readonly CarStatus = CarStatus;
  readonly statusKeys = Object.keys(CarStatus) as Array<keyof typeof CarStatus>;

  filterItems(): void {
    const query = this.searchQuery.trim().toLowerCase();

    this.filteredProducts = this.allProducts.filter((item) => {
      const matchesTitle = item.title.toLowerCase().includes(query);
      const targetStatus =
        this.selectedStatus === 'All'
          ? null
          : CarStatus[this.selectedStatus as keyof typeof CarStatus];
      const matchesStatus = this.selectedStatus === 'All' || item.status === targetStatus;

      return matchesTitle && matchesStatus;
    });
  }

  resetFilters(element: HTMLInputElement): void {
    this.searchQuery = '';
    this.selectedStatus = 'All';
    this.filterItems();
    element.focus();
  }

  handleCardAction(id: number): void {
    console.log(`Користувач натиснув кнопку на товарі з ID: ${id}`);
  }
}
