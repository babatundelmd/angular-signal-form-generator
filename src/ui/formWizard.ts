import * as vscode from 'vscode';
import { FormConfig, FormGenerationOptions } from '../types';
import { validateFormName, validateFieldsInput } from '../utils';
import { parseMultipleFields } from '../parsers';
import { DEFAULT_CONFIG } from '../constants';

export async function showFormWizard(): Promise<FormConfig | undefined> {
    // Step 1: Form name
    const name = await vscode.window.showInputBox({
        title: 'Signal Forms Generator (1/4)',
        prompt: 'Enter form name (e.g., UserProfile, LoginForm)',
        placeHolder: 'UserProfile',
        validateInput: validateFormName,
    });
    if (!name) return undefined;

    // Step 2: Fields
    const fieldsInput = await vscode.window.showInputBox({
        title: 'Signal Forms Generator (2/4)',
        prompt: 'Enter fields: name:type:validators (separate multiple with |)',
        placeHolder: 'email:string:required,email | age:number:min(0),max(120)',
        validateInput: validateFieldsInput,
    });
    if (!fieldsInput) return undefined;

    // Step 3: Options
    const selectedOptions = await vscode.window.showQuickPick(
        [
            { label: 'Generate HTML template', picked: true, id: 'template' },
            { label: 'Generate unit tests', picked: false, id: 'spec' },
            { label: 'Standalone component', picked: true, id: 'standalone' },
            { label: 'Inline template', picked: false, id: 'inline' },
            { label: 'Add submit handler', picked: true, id: 'submit' },
            { label: 'Use OnPush change detection', picked: true, id: 'onpush' },
        ],
        {
            title: 'Signal Forms Generator (3/4)',
            canPickMany: true,
        },
    );
    if (!selectedOptions) return undefined;

    // Step 4: Output directory
    const folders = await vscode.window.showOpenDialog({
        canSelectFolders: true,
        canSelectFiles: false,
        canSelectMany: false,
        title: 'Select output directory (4/4)',
    });
    if (!folders || folders.length === 0) return undefined;

    const fields = parseMultipleFields(fieldsInput);
    const options: FormGenerationOptions = {
        ...DEFAULT_CONFIG,
        generateTemplate: selectedOptions.some((o) => o.id === 'template'),
        generateSpec: selectedOptions.some((o) => o.id === 'spec'),
        standalone: selectedOptions.some((o) => o.id === 'standalone'),
        inlineTemplate: selectedOptions.some((o) => o.id === 'inline'),
        addSubmitHandler: selectedOptions.some((o) => o.id === 'submit'),
        useOnPush: selectedOptions.some((o) => o.id === 'onpush'),
        outputDirectory: folders[0].fsPath,
    } as FormGenerationOptions;

    return { name, fields, options };
}
