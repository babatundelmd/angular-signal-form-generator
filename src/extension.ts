import * as vscode from 'vscode';
import { COMMANDS } from './constants';
import {
    generateFormCommand,
    generateControlCommand,
    generateFromInterfaceCommand,
    migrateReactiveFormCommand,
} from './commands';

export function activate(context: vscode.ExtensionContext) {
    console.log('Angular Signal Forms Generator is now active');

    // Register commands
    const commands = [
        vscode.commands.registerCommand(COMMANDS.GENERATE_FORM, generateFormCommand),
        vscode.commands.registerCommand(COMMANDS.GENERATE_CONTROL, generateControlCommand),
        vscode.commands.registerCommand(
            COMMANDS.GENERATE_FROM_INTERFACE,
            generateFromInterfaceCommand,
        ),
        vscode.commands.registerCommand(COMMANDS.MIGRATE, migrateReactiveFormCommand),
    ];

    context.subscriptions.push(...commands);

    // Status bar item
    const statusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Right,
        100,
    );
    statusBarItem.command = COMMANDS.GENERATE_FORM;
    statusBarItem.text = '$(zap) Signal Forms';
    statusBarItem.tooltip = 'Generate Angular Signal Form';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);
}

export function deactivate() { }
