import * as vscode from 'vscode';
import { findInterfacesInFile, parseInterface } from '../parsers';
import { showSuccess, showError } from '../ui';
import { generateFormGroupComponent } from '../generators';
import { writeFile, joinPath, toKebabCase, getWorkspaceFolder } from '../utils';
import { DEFAULT_CONFIG } from '../constants';

export async function generateFromInterfaceCommand(): Promise<void> {
    try {
        const editor = vscode.window.activeTextEditor;
        if (!editor) return;

        const sourceCode = editor.document.getText();
        const interfaces = findInterfacesInFile(sourceCode);

        if (interfaces.length === 0) {
            showError('No interfaces found in current file');
            return;
        }

        const selectedInterface = await vscode.window.showQuickPick(interfaces, {
            title: 'Select Interface to Generate Form From',
        });

        if (!selectedInterface) return;

        const fields = parseInterface(sourceCode, selectedInterface);
        const workspace = await getWorkspaceFolder();
        if (!workspace) return;

        const config = {
            name: selectedInterface,
            fields,
            options: {
                ...DEFAULT_CONFIG,
                outputDirectory: workspace,
            },
        } as any;

        const componentContent = generateFormGroupComponent(config);
        const outputPath = joinPath(workspace, `${toKebabCase(selectedInterface)}.component.ts`);
        await writeFile(outputPath, componentContent);

        showSuccess(`Form generated from interface "${selectedInterface}"`);
    } catch (err: any) {
        showError(`Failed to generate from interface: ${err.message}`);
    }
}
