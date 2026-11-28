import { Directive, input } from '@angular/core';

/** Presentation only: the caller supplies its own authorization decision. */
@Directive({
  selector: '[appWorkspaceMenu]', standalone: true,
  host: { '[style.display]': 'allowed() ? null : "none"' },
})
export class UiWorkspaceMenuDirective {
  readonly allowed = input.required<boolean>({ alias: 'appWorkspaceMenu' });
}
