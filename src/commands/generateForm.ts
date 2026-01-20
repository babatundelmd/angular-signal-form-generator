import * as vscode from 'vscode';
import { showFormWizard, showSuccess, showError } from '../ui';
import {
    generateFormGroupComponent,
    generateTemplate as generateHtml,
    generateSpec as generateTestSuite,
} from '../generators';
import { writeFile, joinPath, toKebabCase } from '../utils';

export async function generateFormCommand(): Promise<void> {
    try {
        const config = await showFormWizard();
        if (!config) return;

        const baseName = toKebabCase(config.name);
        const dir = config.options.outputDirectory;

        const componentName = `${baseName}.component.ts`;
        const componentPath = joinPath(dir, componentName);
        const componentContent = generateFormGroupComponent(config);
        await writeFile(componentPath, componentContent);

        if (config.options.generateTemplate && !config.options.inlineTemplate) {
            const templatePath = joinPath(dir, `${baseName}.component.html`);
            const templateContent = generateHtml(config);
            await writeFile(templatePath, templateContent);
        }

        if (config.options.generateSpec) {
            const specPath = joinPath(dir, `${baseName}.component.spec.ts`);
            const specContent = generateTestSuite(config);
            await writeFile(specPath, specContent);
        }

        showSuccess(`Form "${config.name}" generated successfully at ${dir}`);
    } catch (err: any) {
        showError(`Failed to generate form: ${err.message}`);
    }
}
