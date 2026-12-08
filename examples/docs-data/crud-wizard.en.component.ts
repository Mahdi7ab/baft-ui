import {JsonPipe} from '@angular/common';
import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {CrudWizardComponent, UiButtonComponent, type CrudField, type CrudValues} from '../../angular';

// Load styles/tokens.css and styles/crud.css globally in the host application.
@Component({
  selector: 'app-crud-wizard-example',
  standalone: true,
  imports: [CrudWizardComponent, JsonPipe, UiButtonComponent],
  template: `
    <div lang="en" dir="ltr" data-example="crud-wizard">
      <p #message tabindex="-1">{{ submitted()
        ? 'Shipment values saved in this example'
        : 'Complete the shipment details in two steps. No data is sent to a server.' }}</p>
      @if (submitted(); as record) {
        <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ record | json }}</code></pre>
        <button app-button variant="secondary" (click)="retry()">Add another shipment</button>
      } @else {
        <baft-crud-wizard [fields]="fields" [values]="values()" (valuesChange)="values.set($event)"
          (saved)="save($event)" />
      }
    </div>
  `,
})
export class CrudWizardExampleComponent {
  readonly fields: readonly CrudField[] = [
    {key: 'orderNumber', header: 'Order number', required: true, hint: 'For example, 1042',
      step: 1, stepTitle: 'Order information'},
    {key: 'recipient', header: 'Recipient name', required: true, step: 1},
    {key: 'shippingMethod', header: 'Shipping method', type: 'select', required: true,
      options: [{label: 'Courier', value: 'courier'}, {label: 'Post', value: 'post'}],
      step: 2, stepTitle: 'Shipping details'},
    {key: 'deliveryAddress', header: 'Delivery address', type: 'textarea', required: true, step: 2},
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
