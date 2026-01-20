import { ValidatorType } from '../types';

export const VALIDATORS: Record<ValidatorType, string> = {
    required: 'Validators.required',
    requiredTrue: 'Validators.requiredTrue',
    email: 'Validators.email',
    minLength: 'Validators.minLength',
    maxLength: 'Validators.maxLength',
    min: 'Validators.min',
    max: 'Validators.max',
    pattern: 'Validators.pattern',
    nullValidator: 'Validators.nullValidator',
};
