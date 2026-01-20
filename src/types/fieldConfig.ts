import { ValidatorConfig } from './validatorConfig';

export type FieldType = 'string' | 'number' | 'boolean' | 'Date' | 'object' | 'array';

export interface FieldConfig {
    name: string;
    type: FieldType;
    customType?: string;
    validators: ValidatorConfig[];
    defaultValue?: unknown;
    nullable: boolean;
    disabled: boolean;
}

export interface FieldParseResult {
    success: boolean;
    field?: FieldConfig;
    error?: string;
}
