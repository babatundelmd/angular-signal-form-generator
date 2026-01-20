import { FieldConfig } from '../types';
import { generateValidators } from './validatorGenerator';

/**
 * Generates a FormControl declaration.
 */
export function generateFormControl(field: FieldConfig): string {
    const type = field.customType || field.type;
    const nullableType = field.nullable ? `${type} | null` : type;
    const defaultValue = field.defaultValue !== undefined ? JSON.stringify(field.defaultValue) : "''";
    const validators = generateValidators(field.validators);

    const options = [
        field.nullable ? '' : 'nonNullable: true',
        validators,
    ].filter(Boolean).join(',\n    ');

    return `  readonly ${field.name} = new FormControl<${nullableType}>(${defaultValue}, {
    ${options}
  });`;
}
