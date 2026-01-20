import * as vscode from 'vscode';
import * as path from 'path';

/**
 * Writes content to a file.
 */
export async function writeFile(filePath: string, content: string): Promise<void> {
    const uri = vscode.Uri.file(filePath);
    const data = Buffer.from(content, 'utf8');
    await vscode.workspace.fs.writeFile(uri, data);
}

/**
 * Checks if a file exists.
 */
export async function fileExists(filePath: string): Promise<boolean> {
    try {
        const uri = vscode.Uri.file(filePath);
        await vscode.workspace.fs.stat(uri);
        return true;
    } catch {
        return false;
    }
}

/**
 * Creates a directory.
 */
export async function createDirectory(dirPath: string): Promise<void> {
    const uri = vscode.Uri.file(dirPath);
    await vscode.workspace.fs.createDirectory(uri);
}

/**
 * Gets the first workspace folder path.
 */
export async function getWorkspaceFolder(): Promise<string | undefined> {
    const folders = vscode.workspace.workspaceFolders;
    return folders && folders.length > 0 ? folders[0].uri.fsPath : undefined;
}

/**
 * Joins path parts.
 */
export function joinPath(...parts: string[]): string {
    return path.join(...parts);
}

/**
 * Gets relative path from one directory to another.
 */
export function getRelativePath(from: string, to: string): string {
    return path.relative(from, to);
}
