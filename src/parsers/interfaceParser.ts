import * as ts from 'typescript';
import { FieldConfig, FieldType, ValidatorConfig } from '../types';

/**
 * Parses a TypeScript interface to extract field configurations.
 */
export function parseInterface(sourceCode: string, interfaceName: string): FieldConfig[] {
    const sourceFile = ts.createSourceFile('temp.ts', sourceCode, ts.ScriptTarget.Latest, true);
    const fields: FieldConfig[] = [];

    const visit = (node: ts.Node) => {
        if (ts.isInterfaceDeclaration(node) && node.name.text === interfaceName) {
            for (const member of node.members) {
                if (ts.isPropertySignature(member) && ts.isIdentifier(member.name)) {
                    const name = member.name.text;
                    const type = mapTsTypeToFieldType(member.type);
                    const nullable = !!member.questionToken || isNullableType(member.type);
                    const validators = inferValidatorsByName(name, type);

                    fields.push({
                        name,
                        type,
                        validators,
                        nullable,
                        disabled: false,
                    });
                }
            }
        }
        ts.forEachChild(node, visit);
    };

    visit(sourceFile);
    return fields;
}

/**
 * Finds all interface names in a source file.
 */
export function findInterfacesInFile(sourceCode: string): string[] {
    const sourceFile = ts.createSourceFile('temp.ts', sourceCode, ts.ScriptTarget.Latest, true);
    const interfaceNames: string[] = [];

    const visit = (node: ts.Node) => {
        if (ts.isInterfaceDeclaration(node)) {
            interfaceNames.push(node.name.text);
        }
        ts.forEachChild(node, visit);
    };

    visit(sourceFile);
    return interfaceNames;
}

function mapTsTypeToFieldType(typeNode?: ts.TypeNode): FieldType {
    if (!typeNode) return 'string';

    switch (typeNode.kind) {
        case ts.SyntaxKind.StringKeyword:
            return 'string';
        case ts.SyntaxKind.NumberKeyword:
            return 'number';
        case ts.SyntaxKind.BooleanKeyword:
            return 'boolean';
        case ts.SyntaxKind.ArrayType:
        case ts.SyntaxKind.TypeReference:
            if (ts.isTypeReferenceNode(typeNode) && ts.isIdentifier(typeNode.typeName)) {
                if (typeNode.typeName.text === 'Date') return 'Date';
                if (typeNode.typeName.text === 'Array') return 'array';
            }
            return typeNode.kind === ts.SyntaxKind.ArrayType ? 'array' : 'object';
        default:
            return 'string';
    }
}

function isNullableType(typeNode?: ts.TypeNode): boolean {
    if (!typeNode) return false;
    if (ts.isUnionTypeNode(typeNode)) {
        return typeNode.types.some(
            (t) => t.kind === ts.SyntaxKind.NullKeyword || t.kind === ts.SyntaxKind.UndefinedKeyword,
        );
    }
    return false;
}

function inferValidatorsByName(name: string, type: FieldType): ValidatorConfig[] {
    const validators: ValidatorConfig[] = [];

    if (name.toLowerCase().includes('email')) {
        validators.push({ type: 'email' });
    }

    if (type === 'string' || type === 'number') {
        validators.push({ type: 'required' });
    }

    return validators;
}
