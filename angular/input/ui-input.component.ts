import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BaftNativeControl } from './native-control';

/** Keeps Angular's native value accessors (including number, reset and IME support). */
@Component({
  selector: 'input[app-input], textarea[app-input]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  styleUrl: './ui-input.component.css',
})
export class UiInputComponent extends BaftNativeControl {}
