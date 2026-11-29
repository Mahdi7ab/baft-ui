import { Directive } from '@angular/core';
import { BaftNativeControl } from '../input/native-control';

/** Styling only; native template references and Angular's select accessors remain intact. */
@Directive({
  selector: 'select[app-select]',
  standalone: true,
})
export class UiSelectDirective extends BaftNativeControl {}
