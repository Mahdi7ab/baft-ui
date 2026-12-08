import {JsonPipe} from '@angular/common';
import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {CrudSimpleFormComponent, UiButtonComponent, type CrudField, type CrudValues} from '../../angular';

// Load styles/tokens.css and styles/crud.css globally in the host application.
@Component({
  selector: 'app-crud-form-example',
  standalone: true,
  imports: [CrudSimpleFormComponent, JsonPipe, UiButtonComponent],
  template: `
    <div lang="en" dir="ltr" data-example="crud-form">
      <p #message tabindex="-1">{{ submitted()
        ? 'Product values saved in this example'
        : 'Enter the details for one product. No data is sent to a server.' }}</p>
      @if (submitted(); as record) {
        <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ record | json }}</code></pre>
        <button app-button variant="secondary" (click)="retry()">Add another product</button>
      } @else {
        <baft-crud-simple-form [fields]="fields" [values]="values()" (valuesChange)="values.set($event)"
          (saved)="save($event)" />
      }
    </div>
  `,
})
export class CrudFormExampleComponent {
  readonly fields: readonly CrudField[] = [
    {key: 'productName', header: 'Product name', required: true},
    {key: 'unitPrice', header: 'Unit price (tomans)', type: 'price', required: true, min: 1,
      hint: 'For example, 120,000 tomans'},
    {key: 'note', header: 'Product note', type: 'textarea'},
  ];
  readonly values = signal<CrudValues>({});
  readonly submitted = signal<CrudValues | null>(null);
  private readonly injector = inject(Injector);
  private readonly message = viewChild.required<ElementRef<HTMLParagraphElement>>('message');

  save(record: CrudValues) {
    this.submitted.set(record);
    this.focusMessage();
  }

  retry() {
    this.values.set({});
    this.submitted.set(null);
    this.focusMessage();
  }

  private focusMessage() {
    afterNextRender({write: () => this.message().nativeElement.focus()}, {injector: this.injector});
  }
}
