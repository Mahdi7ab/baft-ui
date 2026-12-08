import {Component, signal} from '@angular/core';
import {UiInputComponent} from '../../angular';

// Load styles/tokens.css globally. UiInputComponent includes its own control styles.
@Component({
  selector: 'app-docs-textarea-example-en',
  standalone: true,
  imports: [UiInputComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <label>
      Order note
      <textarea app-input rows="3" aria-describedby="baft-docs-angular-note-count"
        style="box-sizing: border-box" [maxLength]="maxLength" [value]="note()"
        (input)="updateNote($event)"></textarea>
    </label>
    <p id="baft-docs-angular-note-count" role="status">
      Characters: {{ note().length.toLocaleString('en-US') }} of {{ maxLength.toLocaleString('en-US') }}
    </p>
  `,
})
export class TextareaEnglishExampleComponent {
  readonly maxLength = 120;
  readonly note = signal('');

  updateNote(event: Event) {
    if (event.currentTarget instanceof HTMLTextAreaElement) {
      this.note.set(event.currentTarget.value);
    }
  }
}
