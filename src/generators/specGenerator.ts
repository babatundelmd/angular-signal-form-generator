import { FormConfig } from '../types';
import { toPascalCase } from '../utils';

/**
 * Generates a unit test file for the component.
 */
export function generateSpec(config: FormConfig): string {
    const className = `${toPascalCase(config.name)}Component`;

    return `import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ${className} } from './${className.toLowerCase().replace('component', '.component')}';

describe('${className}', () => {
  let component: ${className};
  let fixture: ComponentFixture<${className}>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [${className}],
    }).compileComponents();

    fixture = TestBed.createComponent(${className});
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should be invalid when empty', () => {
    expect(component.form.valid).toBeFalsy();
  });

  it('should be valid when required fields are filled', () => {
    // Fill required fields logic
    // expect(component.form.valid).toBeTruthy();
  });
});
`;
}
