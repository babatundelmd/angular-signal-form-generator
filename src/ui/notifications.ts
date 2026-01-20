import * as vscode from 'vscode';

export function showInfo(message: string): void {
    vscode.window.showInformationMessage(`Signal Forms: ${message}`);
}

export function showError(message: string): void {
    vscode.window.showErrorMessage(`Signal Forms Error: ${message}`);
}

export function showSuccess(message: string): void {
    vscode.window.showInformationMessage(`✅ Signal Forms: ${message}`);
}
