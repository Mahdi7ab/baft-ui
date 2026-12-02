import {Component, enableProdMode, signal} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {CrudSimpleFormComponent, type CrudField, type CrudValues} from '../baft/angular';

@Component({
  selector: 'fixture-app',
  imports: [CrudSimpleFormComponent],
  template: `
    <main>
      <h1>Edit order</h1>
      <baft-crud-simple-form [fields]="fields" [values]="values()" [showCancel]="true"
        (valuesChange)="values.set($event)" (saved)="saved.set($event)"
        (canceled)="values.set(saved() ?? {})" />
      <p role="status">
        @if (saved(); as order) {
          Saved order {{order['reference']}} (quantity: {{order['quantity']}})
        }
      </p>
    </main>
  `,
})
class App {
  readonly fields: readonly CrudField[] = [
    {key: 'reference', header: 'Order reference', required: true},
    {key: 'quantity', header: 'Quantity', type: 'number', required: true, min: 1},
  ];
  readonly values = signal<CrudValues>({});
  readonly saved = signal<CrudValues | null>(null);
}

enableProdMode();
bootstrapApplication(App).catch(error => console.error(error));
