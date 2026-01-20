import * as ts from 'typescript';
import { FieldConfig, ValidatorConfig } from '../types';

/**
 * Detects existing Reactive Forms patterns in source code.
 */
export function detectReactiveForm(sourceCode: string): FieldConfig[] {
    const sourceFile = ts.createSourceFile('temp.ts', sourceCode, ts.ScriptTarget.Latest, true);
    const fields: FieldConfig[] = [];

    const visit = (node: ts.Node) => {
        // Look for FormBuilder group calls: fb.group({ ... })
        if (
            ts.isCallExpression(node) &&
            ts.isPropertyAccessExpression(node.expression) &&
            node.expression.name.text === 'group' &&
            node.arguments.length > 0 &&
            ts.isObjectLiteralExpression(node.arguments[0])
        ) {
            const obj = node.arguments[0] as ts.ObjectLiteralExpression;
            for (const prop of obj.properties) {
                if (ts.isPropertyAssignment(prop) && ts.isIdentifier(prop.name)) {
                    fields.push(parseFormBuilderProperty(prop));
                }
            }
        }
        ts.forEachChild(node, visit);
    };

    visit(sourceFile);
    return fields;
}

function parseFormBuilderProperty(prop: ts.PropertyAssignment): FieldConfig {
    const name = prop.name.getText();
    const initializer = prop.initializer;
    const validators: ValidatorConfig[] = [];

    // Handle ['value', Validators.required] or ['value', [Validators.required]]
    if (ts.isArrayLiteralExpression(initializer)) {
        const elements = initializer.elements;
        if (elements.length > 1) {
            const validatorNode = elements[1];
            if (ts.isArrayLiteralExpression(validatorNode)) {
                for (const el of validatorNode.elements) {
                    validators.push(extractValidator(el));
                }
            } else {
                validators.push(extractValidator(validatorNode));
            }
        }
    }

    return {
        name,
        type: 'string', // Default to string for migration if unknown
        validators: validators.filter((v) => v.type),
        nullable: true,
        disabled: false,
    };
}

function extractValidator(node: ts.Expression): ValidatorConfig {
    const text = node.getText();
    if (text.includes('Validators.required')) return { type: 'required' };
    if (text.includes('Validators.email')) return { type: 'email' };
    if (text.includes('Validators.minLength')) return { type: 'minLength', value: 0 }; // Placeholder
    // More complex extraction could be added here
    return { type: 'required' };
}
