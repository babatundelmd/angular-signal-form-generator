/**
 * Converts a string to PascalCase.
 */
export function toPascalCase(str: string): string {
    if (!str) return '';
    return str
        .replace(/(?:^\w|[A-Z]|\b\w)/g, (letter) => letter.toUpperCase())
        .replace(/[\s\-_]+/g, '');
}

/**
 * Converts a string to camelCase.
 */
export function toCamelCase(str: string): string {
    if (!str) return '';
    return str
        .replace(/(?:^\w|[A-Z]|\b\w)/g, (letter, index) =>
            index === 0 ? letter.toLowerCase() : letter.toUpperCase(),
        )
        .replace(/[\s\-_]+/g, '');
}

/**
 * Converts a string to kebab-case.
 */
export function toKebabCase(str: string): string {
    if (!str) return '';
    return str
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .replace(/[\s\-_]+/g, '-')
        .toLowerCase();
}

/**
 * Converts a string to Title Case.
 */
export function toTitleCase(str: string): string {
    if (!str) return '';
    return str
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, (l) => l.toUpperCase())
        .trim();
}

/**
 * Converts a string to snake_case.
 */
export function toSnakeCase(str: string): string {
    if (!str) return '';
    return str
        .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
        .replace(/[\s\-_]+/g, '_')
        .toLowerCase();
}
