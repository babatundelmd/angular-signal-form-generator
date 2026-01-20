import * as vscode from 'vscode';
import { detectReactiveForm } from '../parsers';
import { showSuccess, showError } from '../ui';
import { generateFormGroupComponent } from '../generators';
import { DEFAULT_CONFIG } from '../constants';

export async function migrateReactiveFormCommand(): Promise<void> {
    try {
        const editor = vscode.window.activeTextEditor;
        if (!editor) return;

        const sourceCode = editor.document.getText();
        const fields = detectReactiveForm(sourceCode);

        if (fields.length === 0) {
            showError('No Reactive Forms detected in current file');
            return;
        }

        const componentContent = generateFormGroupComponent({
            name: 'MigratedForm',
            fields,
            options: DEFAULT_CONFIG as any,
        });

        // For migration, we'll just insert it at the end for now
        await editor.edit((editBuilder) => {
            editBuilder.insert(
                new vscode.Position(editor.document.lineCount, 0),
                `\n\n// Migrated Signal Form:\n${componentContent}`,
            );
        });

        showSuccess('Reactive Form migrated to Signal Form (see end of file)');
    } catch (err: any) {
        showError(`Migration failed: ${err.message}`);
    }
}
