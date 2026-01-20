export type ValidatorType =
    | 'required'
    | 'requiredTrue'
    | 'email'
    | 'minLength'
    | 'maxLength'
    | 'min'
    | 'max'
    | 'pattern'
    | 'nullValidator';

export interface ValidatorConfig {
    type: ValidatorType;
    value?: string | number;
    message?: string;
}

export const VALIDATORS_WITH_PARAMS: ValidatorType[] = [
    'minLength',
    'maxLength',
    'min',
    'max',
    'pattern',
];

export const VALIDATORS_WITHOUT_PARAMS: ValidatorType[] = [
    'required',
    'requiredTrue',
    'email',
    'nullValidator',
];
