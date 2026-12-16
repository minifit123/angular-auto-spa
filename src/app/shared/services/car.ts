import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, delay, of, tap, throwError } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { Car, CarStatus } from '../models/car.model';
import { FilterOptions } from '../models/filter-options.model';

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private http = inject(HttpClient);
  private toastr = inject(ToastrService);

  private items: Car[] = [];
  private itemsSubject$ = new BehaviorSubject<Car[]>([]);
  public items$ = this.itemsSubject$.asObservable();

  private filterSubject$ = new BehaviorSubject<FilterOptions>({
    query: '',
    status: 'All',
  });

  constructor() {
    this.filterSubject$.subscribe(() => {
      this.applyFilters();
    });
    this.loadInitialData();
  }

  loadInitialData(): void {
    this.http
      .get<Car[]>('items')
      .pipe(
        catchError((err) => {
          console.error('Failed to load cars from server:', err);
          this.toastr.error("Не вдалося з'єднатися з сервером", 'Помилка мережі');
          return of<Car[]>([]);
        })
      )
      .subscribe((data) => {
        this.items = Array.isArray(data) ? [...data] : [];
        this.applyFilters();
      });
  }

  private resolveStatusFilter(status: string): string {
    if (status === 'All') {
      return 'All';
    }
    if (status in CarStatus) {
      return CarStatus[status as keyof typeof CarStatus];
    }
    return status;
  }

  private applyFilters(): void {
    const { query, status } = this.filterSubject$.value;
    const normalizedQuery = query.trim().toLowerCase();
    const resolvedStatus = this.resolveStatusFilter(status);

    const filteredResult = this.items.filter((item) => {
      const matchesTitle = item.title.toLowerCase().includes(normalizedQuery);
      const matchesStatus = resolvedStatus === 'All' || String(item.status) === resolvedStatus;

      return matchesTitle && matchesStatus;
    });

    this.itemsSubject$.next(filteredResult);
  }

  getAll(): Observable<Car[]> {
    return this.items$.pipe(delay(200));
  }

  getById(id: number | string): Observable<Car | undefined> {
    return this.http.get<Car>(`items/${id}`).pipe(
      catchError(() => {
        const found = this.items.find((item) => String(item.id) === String(id));
        return of(found);
      }),
      delay(200)
    );
  }

  addItem(newItem: Car): Observable<Car> {
    const body = {
      ...newItem,
      id: String(newItem.id),
    };

    return this.http.post<Car>('items', body).pipe(
      tap((created) => {
        this.items = [created, ...this.items];
        this.applyFilters();
        this.toastr.success('Елемент успішно додано!', 'Успіх');
      }),
      catchError((err) => {
        console.error('Failed to add car:', err);
        this.toastr.error("Не вдалося з'єднатися з сервером", 'Помилка мережі');
        return throwError(() => err);
      })
    );
  }

  deleteItem(id: number | string): Observable<void> {
    return this.http.delete<void>(`items/${id}`).pipe(
      tap(() => {
        this.items = this.items.filter((item) => String(item.id) !== String(id));
        this.applyFilters();
        this.toastr.info('Елемент видалено', 'Інфо');
      }),
      catchError((err) => {
        console.error('Failed to delete car:', err);
        this.toastr.error("Не вдалося з'єднатися з сервером", 'Помилка мережі');
        return throwError(() => err);
      })
    );
  }

  filterItems(query: string, status: string): void {
    this.filterSubject$.next({ query, status });
  }
}