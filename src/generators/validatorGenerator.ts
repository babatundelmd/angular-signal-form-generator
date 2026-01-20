import { ValidatorConfig } from '../types';
import { VALIDATORS } from '../constants';

/**
 * Generates Angular validator expressions from configuration.
 */
export function generateValidators(configs: ValidatorConfig[]): string {
    if (configs.length === 0) return '';

    const validators = configs.map((config) => {
        const base = VALIDATORS[config.type] || 'Validators.required';
        if (config.value !== undefined) {
            return `${base}(${config.value})`;
        }
        return base;
    });

    if (validators.length === 1) {
        return `validators: [${validators[0]}]`;
    }

    return `validators: [\n      ${validators.join(',\n      ')}\n    ]`;
}
