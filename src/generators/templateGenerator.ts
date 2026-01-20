import { FormConfig, FieldConfig } from '../types';

/**
 * Generates the HTML template for a form.
 */
export function generateTemplate(config: FormConfig): string {
    const fieldsHtml = config.fields.map((field) => generateFieldHtml(field)).join('\n\n');

    return `<form [formGroup]="form" (ngSubmit)="onSubmit()">
${fieldsHtml}

  <div class="form-actions">
    <button type="submit" [disabled]="form.invalid">
      Submit
    </button>
  </div>
</form>
`;
}

function generateFieldHtml(field: FieldConfig): string {
    const inputType = mapTypeToInputType(field.type);
    const id = field.name;

    return `  <div class="form-field">
    <label for="${id}">${field.name}</label>
    <input
      id="${id}"
      type="${inputType}"
      [formControl]="${field.name}"
      [attr.aria-invalid]="${field.name}.invalid && ${field.name}.touched"
      [attr.aria-describedby]="${field.name}.invalid && ${field.name}.touched ? '${id}-error' : null"
    />
    @if (${field.name}.invalid && ${field.name}.touched) {
      <div id="${id}-error" class="error" role="alert">
        @if (${field.name}.hasError('required')) {
          <span>${field.name} is required</span>
        }
        @if (${field.name}.hasError('email')) {
          <span>Please enter a valid email address</span>
        }
      </div>
    }
  </div>`;
}

function mapTypeToInputType(type: string): string {
    switch (type) {
        case 'number':
            return 'number';
        case 'boolean':
            return 'checkbox';
        case 'Date':
            return 'date';
        default:
            return 'text';
    }
}
