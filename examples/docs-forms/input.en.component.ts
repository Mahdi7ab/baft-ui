import {Component, signal} from '@angular/core';
import {UiInputComponent} from '../../angular';

// Load styles/tokens.css globally. UiInputComponent includes its own control styles.
@Component({
  selector: 'app-docs-input-example-en',
  standalone: true,
  imports: [UiInputComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <label>
      Recipient name
      <input app-input type="text" dir="auto" style="box-sizing: border-box"
        [value]="name()" (input)="updateName($event)" />
    </label>
    <p role="status">Name entered: <bdi>{{ name().trim() || 'Not entered yet' }}</bdi></p>
  `,
})
export class InputEnglishExampleComponent {
  readonly name = signal('');

  updateName(event: Event) {
    if (event.currentTarget instanceof HTMLInputElement) {
      this.name.set(event.currentTarget.value);
    }
  }
}
