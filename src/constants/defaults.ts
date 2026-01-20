import { FormGenerationOptions } from '../types';

export const DEFAULT_CONFIG: Partial<FormGenerationOptions> = {
    generateTemplate: true,
    generateSpec: false,
    standalone: true,
    inlineTemplate: false,
    addSubmitHandler: true,
    useOnPush: true,
};
