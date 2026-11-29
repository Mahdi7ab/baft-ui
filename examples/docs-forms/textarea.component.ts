import {Component, signal} from '@angular/core';
import {UiInputComponent} from '../../angular';

// Load styles/tokens.css globally. UiInputComponent includes its own control styles.
@Component({
  selector: 'app-docs-textarea-example',
  standalone: true,
  imports: [UiInputComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `
    <label>
      یادداشت سفارش
      <textarea app-input rows="3" aria-describedby="baft-docs-angular-note-count"
        style="box-sizing: border-box" [maxLength]="maxLength" [value]="note()"
        (input)="updateNote($event)"></textarea>
    </label>
    <p id="baft-docs-angular-note-count" role="status">
      تعداد نویسه‌ها: {{ note().length.toLocaleString('fa') }} از {{ maxLength.toLocaleString('fa') }}
    </p>
  `,
})
export class TextareaExampleComponent {
  readonly maxLength = 120;
  readonly note = signal('');

  updateNote(event: Event) {
    if (event.currentTarget instanceof HTMLTextAreaElement) {
      this.note.set(event.currentTarget.value);
    }
  }
}
