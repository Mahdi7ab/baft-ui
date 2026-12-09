import { Directive, inject, input, TemplateRef } from '@angular/core';

/** Project an ng-template with let-row; its contents go inside the spanning cell. */
@Directive({ selector: 'ng-template[uiGridDetailRow]', standalone: true })
export class UiGridDetailRowDirective<T> {
  readonly template = inject<TemplateRef<{ $implicit: T }>>(TemplateRef);
}

@Directive({ selector: 'ng-template[uiGridColumn]', standalone: true })
export class UiGridColumnDirective<T> {
  readonly uiGridColumn = input.required<string>();
  readonly header = input('');
  readonly width = input<number>();
  readonly fixed = input(false);
  readonly filterable = input(true);
  readonly template = inject<TemplateRef<{ $implicit: T }>>(TemplateRef);
}
