import { FormConfig } from '../types';
import { toPascalCase, toKebabCase } from '../utils';
import { generateFormControl } from './formControlGenerator';
import { generateFormArray } from './formArrayGenerator';

/**
 * Generates the TypeScript content for an Angular component with Signal Forms.
 */
export function generateFormGroupComponent(config: FormConfig): string {
    const className = `${toPascalCase(config.name)}Component`;
    const selector = `app-${toKebabCase(config.name)}`;

    const controls = config.fields
        .map((field) => {
            if (field.type === 'array') return generateFormArray(field);
            return generateFormControl(field);
        })
        .join('\n\n');

    const formGroup = `  readonly form = new FormGroup({
    ${config.fields.map((f) => `${f.name}: this.${f.name}`).join(',\n    ')}
  });`;

    const submitHandler = config.options.addSubmitHandler
        ? `\n\n  onSubmit(): void {
    if (this.form.valid) {
      const value = this.form.getRawValue();
      console.log('Form submitted:', value);
    }
  }`
        : '';

    const imports = [
        'Component',
        config.options.useOnPush ? 'ChangeDetectionStrategy' : '',
    ].filter(Boolean).join(', ');

    const formImports = [
        'FormControl',
        'FormGroup',
        config.fields.some((f) => f.type === 'array') ? 'FormArray' : '',
        'ReactiveFormsModule',
        'Validators',
    ].filter(Boolean).sort().join(', ');

    return `import { ${imports} } from '@angular/core';
import { ${formImports} } from '@angular/forms';

@Component({
  selector: '${selector}',
  standalone: ${config.options.standalone},
  imports: [ReactiveFormsModule],
  templateUrl: './${toKebabCase(config.name)}.component.html',
  ${config.options.useOnPush ? 'changeDetection: ChangeDetectionStrategy.OnPush,' : ''}
})
export class ${className} {
${controls}

${formGroup}${submitHandler}
}
`;
}
