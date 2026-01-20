import * as assert from 'assert';
import { generateFormControl } from '../../src/generators/formControlGenerator';
import { FieldConfig } from '../../src/types';

suite('Generators Test Suite', () => {
    test('generateFormControl - should generate a basic non-nullable string control', () => {
        const field: FieldConfig = {
            name: 'email',
            type: 'string',
            validators: [{ type: 'required' }],
            nullable: false,
            disabled: false,
        };
        const result = generateFormControl(field);
        assert.ok(result.includes("readonly email = new FormControl<string>('', {"));
        assert.ok(result.includes('nonNullable: true'));
        assert.ok(result.includes('Validators.required'));
    });

    test('generateFormControl - should generate a nullable number control', () => {
        const field: FieldConfig = {
            name: 'age',
            type: 'number',
            validators: [{ type: 'min', value: 0 }],
            nullable: true,
            disabled: false,
        };
        const result = generateFormControl(field);
        assert.ok(result.includes('readonly age = new FormControl<number | null>(null, {'));
        assert.ok(!result.includes('nonNullable: true'));
        assert.ok(result.includes('Validators.min(0)'));
    });
});
