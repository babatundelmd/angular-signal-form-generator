/**
 * Validates a form name (PascalCase).
 */
export function validateFormName(input: string): string | undefined {
    if (!input) {
        return 'Form name is required';
    }
    if (!/^[A-Z][a-zA-Z0-9]*$/.test(input)) {
        return 'Form name must be PascalCase (e.g., UserProfile)';
    }
    return undefined;
}

/**
 * Validates the fields input string.
 */
export function validateFieldsInput(input: string): string | undefined {
    if (!input) {
        return 'Fields are required';
    }
    // Basic validation for name:type format
    const fields = input.split('|').map((f) => f.trim());
    for (const field of fields) {
        const parts = field.split(':');
        if (parts.length < 2) {
            return `Invalid field format: "${field}". Use name:type:validators`;
        }
    }
    return undefined;
}
