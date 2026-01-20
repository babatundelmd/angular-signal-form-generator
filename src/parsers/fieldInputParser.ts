import {
    FieldConfig,
    FieldParseResult,
    FieldType,
    ValidatorConfig,
    ValidatorType,
    VALIDATORS_WITH_PARAMS,
} from '../types';

/**
 * Parses a string in format "name:type:validator1,validator2(param)"
 */
export function parseFieldInput(input: string): FieldParseResult {
    const parts = input.trim().split(':');
    if (parts.length < 1 || !parts[0]) {
        return { success: false, error: 'Field name is required' };
    }

    const name = parts[0].trim();
    const typeStr = (parts[1] || 'string').trim();
    const validatorsStr = (parts[2] || '').trim();

    const type = typeStr as FieldType;
    const validators: ValidatorConfig[] = [];

    if (validatorsStr) {
        const validatorParts = validatorsStr.split(',');
        for (const vPart of validatorParts) {
            validators.push(parseValidatorString(vPart.trim()));
        }
    }

    const field: FieldConfig = {
        name,
        type,
        validators,
        nullable: type === 'object' || type === 'array',
        disabled: false,
    };

    return { success: true, field };
}

/**
 * Parses multiple fields separated by "|"
 */
export function parseMultipleFields(input: string): FieldConfig[] {
    return input
        .split('|')
        .map((f) => parseFieldInput(f))
        .filter((res) => res.success && res.field)
        .map((res) => res.field!);
}

/**
 * Parses a validator string like "required" or "minLength(5)"
 */
export function parseValidatorString(validator: string): ValidatorConfig {
    const match = validator.match(/^(\w+)(?:\((.*)\))?$/);
    if (!match) {
        return { type: 'required' };
    }

    const type = match[1] as ValidatorType;
    const value = match[2];

    if (VALIDATORS_WITH_PARAMS.includes(type)) {
        return { type, value };
    }

    return { type };
}
