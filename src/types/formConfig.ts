import { FieldConfig } from './fieldConfig';

export interface FormConfig {
    name: string;
    fields: FieldConfig[];
    options: FormGenerationOptions;
}

export interface FormGenerationOptions {
    generateTemplate: boolean;
    generateSpec: boolean;
    standalone: boolean;
    inlineTemplate: boolean;
    outputDirectory: string;
    addSubmitHandler: boolean;
    useOnPush: boolean;
}

export interface GeneratedFiles {
    componentPath: string;
    componentContent: string;
    templatePath?: string;
    templateContent?: string;
    specPath?: string;
    specContent?: string;
}
