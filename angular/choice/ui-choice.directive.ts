import { Directive } from '@angular/core';

/** Native checked/indeterminate, radio groups, references and value accessors are preserved. */
@Directive({ selector: 'input[app-choice][type=checkbox], input[app-choice][type=radio]', standalone: true })
export class UiChoiceDirective {}
