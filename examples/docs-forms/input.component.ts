import {Component, signal} from '@angular/core';
import {UiInputComponent} from '../../angular';

// Load styles/tokens.css globally. UiInputComponent includes its own control styles.
@Component({
  selector: 'app-docs-input-example',
  standalone: true,
  imports: [UiInputComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `
    <label>
      نام گیرنده
      <input app-input type="text" dir="auto" style="box-sizing: border-box"
        [value]="name()" (input)="updateName($event)" />
    </label>
    <p role="status">نام واردشده: <bdi>{{ name().trim() || 'هنوز وارد نشده' }}</bdi></p>
  `,
})
export class InputExampleComponent {
  readonly name = signal('');

  updateName(event: Event) {
    if (event.currentTarget instanceof HTMLInputElement) {
      this.name.set(event.currentTarget.value);
    }
  }
}
