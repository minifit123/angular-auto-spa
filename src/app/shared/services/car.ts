import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, delay, of } from 'rxjs';
import { Car, CarStatus } from '../models/car.model';
import { FilterOptions } from '../models/filter-options.model';
import { CARS } from '../mock-data';

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private items: Car[] = [...CARS];
  private itemsSubject$ = new BehaviorSubject<Car[]>([...this.items]);
  public items$ = this.itemsSubject$.asObservable();

  private filterSubject$ = new BehaviorSubject<FilterOptions>({
    query: '',
    status: 'All',
  });

  constructor() {
    this.filterSubject$.subscribe(() => {
      this.applyFilters();
    });
  }

  private applyFilters(): void {
    const { query, status } = this.filterSubject$.value;
    const normalizedQuery = query.trim().toLowerCase();

    const filteredResult = this.items.filter((item) => {
      const matchesTitle = item.title.toLowerCase().includes(normalizedQuery);
      const targetStatus =
        status === 'All' ? null : CarStatus[status as keyof typeof CarStatus];
      const matchesStatus = status === 'All' || item.status === targetStatus;

      return matchesTitle && matchesStatus;
    });

    this.itemsSubject$.next(filteredResult);
  }

  getAll(): Observable<Car[]> {
    return this.items$.pipe(delay(400));
  }

  getById(id: number | string): Observable<Car | undefined> {
    const numericId = Number(id);
    const found = this.items.find((item) => item.id === numericId);
    return of(found).pipe(delay(400));
  }

  addItem(newItem: Car): void {
    const currentItems = this.itemsSubject$.value ? [...this.items] : [...this.items];
    this.items = [newItem, ...currentItems];
    this.applyFilters();
  }

  deleteItem(id: number): void {
    this.items = this.items.filter((item) => item.id !== id);
    this.applyFilters();
  }

  filterItems(query: string, status: string): void {
    this.filterSubject$.next({ query, status });
  }
}
