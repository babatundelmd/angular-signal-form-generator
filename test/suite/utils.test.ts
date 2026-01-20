import * as assert from 'assert';
import { toPascalCase, toKebabCase } from '../../src/utils/naming';

suite('Utils Test Suite', () => {
    test('toPascalCase - should convert strings correctly', () => {
        assert.strictEqual(toPascalCase('userProfile'), 'UserProfile');
        assert.strictEqual(toPascalCase('user-profile'), 'UserProfile');
        assert.strictEqual(toPascalCase('user_profile'), 'UserProfile');
    });

    test('toKebabCase - should convert strings correctly', () => {
        assert.strictEqual(toKebabCase('UserProfile'), 'user-profile');
        assert.strictEqual(toKebabCase('userProfile'), 'user-profile');
    });
});
