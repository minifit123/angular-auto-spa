import { Injectable } from '@angular/core';
import { Car, CarStatus } from '../models/car.model';
import { CARS } from '../mock-data';

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private items: Car[] = [...CARS];

  getAll(): Car[] {
    return [...this.items];
  }

  getById(id: number): Car | undefined {
    return this.items.find((item) => item.id === id);
  }

  deleteItem(id: number): void {
    this.items = this.items.filter((item) => item.id !== id);
  }

  filterItems(searchQuery: string, selectedStatus: string): Car[] {
    const query = searchQuery.trim().toLowerCase();

    return this.items.filter((item) => {
      const matchesTitle = item.title.toLowerCase().includes(query);
      const targetStatus =
        selectedStatus === 'All'
          ? null
          : CarStatus[selectedStatus as keyof typeof CarStatus];
      const matchesStatus = selectedStatus === 'All' || item.status === targetStatus;

      return matchesTitle && matchesStatus;
    });
  }
}
