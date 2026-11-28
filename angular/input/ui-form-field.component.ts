import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Explicit IDs keep projected native controls accessible without DOM mutation. */
@Component({
  selector: 'app-form-field',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="heading"><label [for]="controlId()">{{ label() }} @if (required()) { <span aria-hidden="true">*</span> }</label><ng-content select="[baftFieldAction]" /></div>
    <ng-content />
    @if (hint()) { <p [id]="controlId() + '-hint'">{{ hint() }}</p> }
    @if (error()) { <p class="error" [id]="controlId() + '-error'" role="alert">{{ error() }}</p> }
  `,
  styles: `
    :host { display: grid; align-content: start; gap: var(--ui-space-2); min-width: 0; }
    .heading { display:flex; flex-wrap:wrap; align-items:baseline; gap:var(--ui-space-2); }
    label { color: var(--ui-text); font-size: max(12px, var(--ui-font-sm)); font-weight: 600; }
    p { margin: 0; color: var(--ui-text-muted); font-size: max(12px, var(--ui-font-xs)); line-height: var(--ui-line-normal); }
    .error { color: var(--ui-control-danger, #b91c1c); font-weight: 600; }
    :host-context(.dark) { --ui-control-danger: #fca5a5; }
    @media (forced-colors: active) { label, p, .error { color: CanvasText; } }
  `,
})
export class UiFormFieldComponent {
  readonly controlId = input.required<string>();
  readonly label = input.required<string>();
  readonly hint = input('');
  readonly error = input('');
  readonly required = input(false, { transform: booleanAttribute });
}
