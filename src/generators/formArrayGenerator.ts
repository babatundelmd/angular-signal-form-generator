import { FieldConfig } from '../types';

/**
 * Generates a FormArray declaration.
 */
export function generateFormArray(field: FieldConfig): string {
    const type = field.customType || 'string';
    return `  readonly ${field.name} = new FormArray<FormControl<${type}>>([]);`;
}
