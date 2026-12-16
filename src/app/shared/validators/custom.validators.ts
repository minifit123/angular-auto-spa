import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function forbiddenNameValidator(forbiddenPattern: RegExp): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const rawValue = control.value;
    if (typeof rawValue !== 'string' || !rawValue.trim()) {
      return null;
    }

    const hasForbidden = forbiddenPattern.test(rawValue.trim());
    return hasForbidden ? { forbiddenName: { value: control.value } } : null;
  };
}
