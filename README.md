# Angular Signal Forms Generator

Generate Angular Signal Forms boilerplate with intelligent scaffolding, TypeScript interface inference, and migration tools.

## Features

- **Wizard-based Form Generation**: Create complete Angular components with FormControls and FormGroups using a simple DSL.
- **Inference from Interface**: Automatically generate a form from an existing TypeScript interface.
- **Reactive Forms Migration**: Extract fields and validators from legacy Reactive Forms and convert them to the Signal Forms pattern.
- **Accessible Templates**: Generates HTML with proper ARIA attributes and modern Angular `@if` error blocks.
- **Snippets**: Productivity snippets for FormControls, FormGroups, and FormArrays.

## Commands

- `signalForms.generate`: Launch the multi-step form wizard.
- `signalForms.generateFromInterface`: Generate a form from a selected interface in the current file.
- `signalForms.migrate`: Convert legacy Reactive Forms to the Signal Forms pattern.
- `signalForms.generateControl`: Insert a FormControl snippet.

## Configuration

| Setting | Default | Description |
|---------|---------|-------------|
| `signalForms.defaultStandalone` | `true` | Generate standalone components by default |
| `signalForms.generateTemplate` | `true` | Generate HTML template file by default |
| `signalForms.useOnPush` | `true` | Use OnPush change detection strategy |

## Usage

1. Open the Command Palette (`Cmd+Shift+P` or `Ctrl+Shift+P`).
2. Type "Signal Forms" and select a command.
3. For the wizard, enter your form name and fields in the format `name:type:validators`.
   - Example: `email:string:required,email | age:number:min(0),max(120)`

## License

MIT
