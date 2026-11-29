import {Component} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTextEditorComponent, type BaftTextEditorAction} from '../../angular';

const initialHtml = '<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>';

// Load styles/tokens.css and styles/editor.css globally in the host application.
@Component({
  selector: 'app-text-editor-example',
  standalone: true,
  imports: [BaftTextEditorComponent, ReactiveFormsModule],
  template: `
    <div dir="rtl" lang="fa">
      <baft-text-editor
        label="یادداشت سفارش"
        [toolbar]="toolbar"
        [showCharacterCount]="false"
        [formControl]="note"
      />
      <figure style="margin-inline: 0">
        <figcaption>خروجی <bdi dir="ltr" lang="en">HTML</bdi></figcaption>
        @if (html(); as value) {
          <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ value }}</code></pre>
        } @else {
          <p>خروجی خالی است.</p>
        }
      </figure>
    </div>
  `,
})
export class TextEditorExampleComponent {
  readonly toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];
  readonly note = new FormControl(initialHtml, {nonNullable: true});
  readonly html = toSignal(this.note.valueChanges, {initialValue: this.note.value});
}
