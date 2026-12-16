import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  debounceTime,
  delay,
  distinctUntilChanged,
  map,
  of,
} from 'rxjs';
import { Car, CarStatus } from '../models/car.model';
import { FilterOptions } from '../models/filter-options.model';
import { CARS } from '../mock-data';

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private items: Car[] = [...CARS];
  private itemsSubject$ = new BehaviorSubject<Car[]>(this.items);
  public items$ = this.itemsSubject$.asObservable();

  private filterSubject$ = new BehaviorSubject<FilterOptions>({
    query: '',
    status: 'All',
  });

  constructor() {
    this.filterSubject$
      .pipe(
        debounceTime(500),
        distinctUntilChanged(
          (prev, curr) => prev.query === curr.query && prev.status === curr.status
        ),
        map((options) => {
          const query = options.query.trim().toLowerCase();

          return this.items.filter((item) => {
            const matchesTitle = item.title.toLowerCase().includes(query);
            const targetStatus =
              options.status === 'All'
                ? null
                : CarStatus[options.status as keyof typeof CarStatus];
            const matchesStatus =
              options.status === 'All' || item.status === targetStatus;

            return matchesTitle && matchesStatus;
          });
        })
      )
      .subscribe((filteredResult) => {
        this.itemsSubject$.next(filteredResult);
      });
  }

  getAll(): Observable<Car[]> {
    return this.items$.pipe(delay(1000));
  }

  getById(id: number | string): Observable<Car | undefined> {
    const numericId = Number(id);
    const found = this.items.find((item) => item.id === numericId);
    return of(found).pipe(delay(1000));
  }

  deleteItem(id: number): void {
    this.items = this.items.filter((item) => item.id !== id);
    this.itemsSubject$.next([...this.items]);
  }

  filterItems(query: string, status: string): void {
    this.filterSubject$.next({ query, status });
  }
}
