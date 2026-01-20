import * as assert from 'assert';
import { parseFieldInput } from '../../src/parsers/fieldInputParser';

suite('Parsers Test Suite', () => {
    test('parseFieldInput - should parse a simple field', () => {
        const input = 'email:string:required,email';
        const result = parseFieldInput(input);
        assert.strictEqual(result.success, true);
        assert.strictEqual(result.field?.name, 'email');
        assert.strictEqual(result.field?.type, 'string');
        assert.strictEqual(result.field?.validators.length, 2);
        assert.strictEqual(result.field?.validators[0].type, 'required');
        assert.strictEqual(result.field?.validators[1].type, 'email');
    });

    test('parseFieldInput - should handle validators with parameters', () => {
        const input = 'age:number:min(18)';
        const result = parseFieldInput(input);
        assert.strictEqual(result.success, true);
        assert.strictEqual(result.field?.validators[0].type, 'min');
        assert.strictEqual(result.field?.validators[0].value, '18');
    });
});
