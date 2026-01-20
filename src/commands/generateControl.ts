import * as vscode from 'vscode';
import { showInfo } from '../ui';

export async function generateControlCommand(): Promise<void> {
    // Simple implementation for generating a snippet at cursor
    const editor = vscode.window.activeTextEditor;
    if (!editor) return;

    await vscode.commands.executeCommand('editor.action.insertSnippet', {
        name: 'Signal FormControl',
    });

    showInfo('FormControl snippet inserted');
}
