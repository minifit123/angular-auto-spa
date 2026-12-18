import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { CarCard } from './car-card';
import { Car, CarStatus } from '../../models/car.model';

describe('CarCard', () => {
  let component: CarCard;
  let fixture: ComponentFixture<CarCard>;

  const mockCar: Car = {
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
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CarCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('car', mockCar);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render car title in DOM', () => {
    const heading = fixture.nativeElement.querySelector('h2') as HTMLElement | null;
    expect(heading?.textContent).toContain('BMW X5 2024');
  });

  it('should emit car id on action button click', () => {
    const emitSpy = vi.spyOn(component.actionClick, 'emit');
    const button = fixture.nativeElement.querySelector('.car-card__btn--primary') as HTMLButtonElement;

    button.click();

    expect(emitSpy).toHaveBeenCalledWith(mockCar.id);
  });
});

