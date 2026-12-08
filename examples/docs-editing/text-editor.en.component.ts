import {Component} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTextEditorComponent, type BaftTextEditorAction, type BaftTextEditorLabels} from '../../angular';

const initialHtml = '<p>Delivery is scheduled for <strong>the morning</strong>.</p>';
const labels = {
  toolbar: 'Text formatting',
  bold: 'Bold', italic: 'Italic', link: 'Insert or edit link', table: 'Insert table',
  url: 'URL', apply: 'Apply', cancel: 'Cancel', invalidUrl: 'Enter a valid, supported URL.',
  addRow: 'Add row', addColumn: 'Add column', deleteRow: 'Delete row',
  deleteColumn: 'Delete column', deleteTable: 'Delete table',
} satisfies Partial<BaftTextEditorLabels>;

// Load styles/tokens.css and styles/editor.css globally in the host application.
@Component({
  selector: 'app-text-editor-example-en',
  standalone: true,
  imports: [BaftTextEditorComponent, ReactiveFormsModule],
  template: `
    <div dir="ltr" lang="en">
      <baft-text-editor
        label="Order note"
        [labels]="labels"
        dir="ltr"
        [toolbar]="toolbar"
        [showCharacterCount]="false"
        [formControl]="note"
      />
      <figure style="margin-inline: 0">
        <figcaption>HTML output</figcaption>
        @if (html(); as value) {
          <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ value }}</code></pre>
        } @else {
          <p>The output is empty.</p>
        }
      </figure>
    </div>
  `,
})
export class TextEditorEnglishExampleComponent {
  readonly labels = labels;
  readonly toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];
  readonly note = new FormControl(initialHtml, {nonNullable: true});
  readonly html = toSignal(this.note.valueChanges, {initialValue: this.note.value});
}
