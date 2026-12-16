import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Car, CarStatus } from '../../../shared/models/car.model';
import { CarService } from '../../../shared/services/car';
import { forbiddenNameValidator } from '../../../shared/validators/custom.validators';

@Component({
  selector: 'auto-car-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './car-form.html',
  styleUrl: './car-form.css',
})
export class CarForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly carService = inject(CarService);
  private readonly router = inject(Router);

  readonly CarStatus = CarStatus;
  readonly statusEntries = Object.entries(CarStatus) as Array<[keyof typeof CarStatus, CarStatus]>;

  readonly form = this.fb.group({
    title: this.fb.control('', {
      validators: [
        Validators.required,
        Validators.minLength(3),
        forbiddenNameValidator(/\b(тест|test|fake|spam)\b/i),
      ],
    }),
    description: this.fb.control('', {
      validators: [Validators.required, Validators.minLength(10)],
    }),
    price: this.fb.control(25000, {
      validators: [Validators.required, Validators.min(500)],
    }),
    releaseDate: this.fb.control(new Date().toISOString().slice(0, 10), {
      validators: [Validators.required],
    }),
    status: this.fb.control<CarStatus>(CarStatus.Available, {
      validators: [Validators.required],
    }),
    imageUrl: this.fb.control('https://placehold.co/600x360/1e293b/ffffff?text=New+Car', {
      validators: [Validators.required, Validators.pattern(/^https?:\/\/.+/i)],
    }),
    engine: this.fb.control('2.0L Turbo', {
      validators: [Validators.required, Validators.minLength(2)],
    }),
    transmission: this.fb.control('8-AT', {
      validators: [Validators.required, Validators.minLength(2)],
    }),
    fuelType: this.fb.control('Бензин', {
      validators: [Validators.required, Validators.minLength(2)],
    }),
    tagsText: this.fb.control('новинка, авто'),
    isDiscount: this.fb.control(false),
    isFeatured: this.fb.control(false),
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const parsedTags = raw.tagsText
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    const newCar: Car = {
      id: Date.now(),
      title: raw.title.trim(),
      description: raw.description.trim(),
      price: Number(raw.price),
      releaseDate: new Date(raw.releaseDate),
      status: raw.status,
      imageUrl: raw.imageUrl.trim(),
      specs: {
        engine: raw.engine.trim(),
        transmission: raw.transmission.trim(),
        fuelType: raw.fuelType.trim(),
      },
      tags: parsedTags.length > 0 ? parsedTags : ['каталог'],
      isDiscount: raw.isDiscount,
      isFeatured: raw.isFeatured,
    };

    this.carService.addItem(newCar).subscribe({
      next: () => {
        void this.router.navigate(['/cars']);
      },
      error: () => {
        // Error notification is handled inside CarService via catchError + ToastrService
      },
    });
  }
}
