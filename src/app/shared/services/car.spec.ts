import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ToastrService } from 'ngx-toastr';
import { vi } from 'vitest';
import { CarService } from './car';
import { Car, CarStatus } from '../models/car.model';

describe('CarService', () => {
  let service: CarService;
  let httpTestingController: HttpTestingController;
  let toastrMock: {
    success: ReturnType<typeof vi.fn>;
    error: ReturnType<typeof vi.fn>;
    info: ReturnType<typeof vi.fn>;
  };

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
  ];

  beforeEach(() => {
    toastrMock = {
      success: vi.fn(),
      error: vi.fn(),
      info: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        CarService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ToastrService, useValue: toastrMock },
      ],
    });

    service = TestBed.inject(CarService);
    httpTestingController = TestBed.inject(HttpTestingController);

    const initReq = httpTestingController.expectOne('items');
    expect(initReq.request.method).toBe('GET');
    initReq.flush(mockCars);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created and load initial cars', () => {
    expect(service).toBeTruthy();

    let received: Car[] = [];
    service.items$.subscribe((items) => {
      received = items;
    });

    expect(received.length).toBe(1);
    expect(received[0].title).toBe('BMW X5 2024');
  });

  it('should send POST request when adding a car', () => {
    const newCar: Car = {
      ...mockCars[0],
      id: 2,
      title: 'Audi Q7',
    };

    let createdCar: Car | undefined;
    service.addItem(newCar).subscribe((res) => {
      createdCar = res;
    });

    const req = httpTestingController.expectOne('items');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.id).toBe('2');
    req.flush({ ...newCar, id: '2' });

    expect(createdCar?.title).toBe('Audi Q7');
    expect(toastrMock.success).toHaveBeenCalled();
  });

  it('should send DELETE request when deleting a car', () => {
    let completed = false;
    service.deleteItem(1).subscribe(() => {
      completed = true;
    });

    const req = httpTestingController.expectOne('items/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);

    expect(completed).toBe(true);
    expect(toastrMock.info).toHaveBeenCalled();
  });
});
