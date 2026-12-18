import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { vi } from 'vitest';
import { CarList } from './car-list';
import { CarService } from '../../../shared/services/car';
import { AuthService } from '../../../core/services/auth';
import { Car, CarStatus } from '../../../shared/models/car.model';

describe('CarList', () => {
  let component: CarList;
  let fixture: ComponentFixture<CarList>;
  let authSubject$: BehaviorSubject<boolean>;

  const mockCars: Car[] = [
    {
      id: 1,
      title: 'BMW X5 2024',
      description: 'Comfortable SUV for city and highway driving',
      price: 48000,
      releaseDate: new Date('2024-05-10'),
      imageUrl: 'https://example.com/x5.jpg',
      status: CarStatus.Available,
      isFeatured: true,
      isDiscount: false,
      tags: ['suv', 'awd'],
      specs: {
        engine: '3.0L',
        transmission: 'Automatic',
        fuelType: 'Petrol',
      },
    },
    {
      id: 2,
      title: 'Audi A4',
      description: 'Compact executive sedan',
      price: 32000,
      releaseDate: new Date('2023-08-15'),
      imageUrl: 'https://example.com/a4.jpg',
      status: CarStatus.Reserved,
      isFeatured: false,
      isDiscount: true,
      tags: ['sedan'],
      specs: {
        engine: '2.0L',
        transmission: 'Automatic',
        fuelType: 'Petrol',
      },
    },
  ];

  const carServiceMock = {
    getAll: vi.fn(() => of(mockCars)),
    filterItems: vi.fn(),
    deleteItem: vi.fn(() => of(void 0)),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    authSubject$ = new BehaviorSubject<boolean>(false);

    const authServiceMock = {
      isAuth$: authSubject$.asObservable(),
    };

    await TestBed.configureTestingModule({
      imports: [CarList],
      providers: [
        provideRouter([]),
        { provide: CarService, useValue: carServiceMock },
        { provide: AuthService, useValue: authServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CarList);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('should create and load cars into auto-car-card components', () => {
    expect(component).toBeTruthy();
    expect(carServiceMock.getAll).toHaveBeenCalledTimes(1);

    const cards = fixture.debugElement.queryAll(By.css('auto-car-card'));
    expect(cards.length).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('BMW X5 2024');
    expect(fixture.nativeElement.textContent).toContain('Audi A4');
  });

  it('should call carService.deleteItem when a card emits actionClick', () => {
    component.handleCardAction(1);

    expect(carServiceMock.deleteItem).toHaveBeenCalledWith(1);
  });

  it('should show add car link only when user is authenticated', () => {
    expect(fixture.nativeElement.querySelector('.car-list__add-btn')).toBeNull();

    authSubject$.next(true);
    fixture.detectChanges();

    const addBtn = fixture.nativeElement.querySelector('.car-list__add-btn') as HTMLAnchorElement | null;
    expect(addBtn).not.toBeNull();
    expect(addBtn?.getAttribute('href')).toBe('/car/new');
  });
});
