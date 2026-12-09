import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {CrudWizardComponent, type CrudField, type CrudValues} from '../baft/angular';

@Component({
  selector: 'fixture-crud-wizard',
  imports: [CrudWizardComponent],
  template: `
    <section data-host-crud-wizard aria-labelledby="delivery-draft-title">
      <h2 id="delivery-draft-title">Edit delivery draft</h2>
      <baft-crud-wizard [fields]="fields" [values]="values()" [busy]="saved() !== null"
        (valuesChange)="values.set($event)" (saved)="save($event)" />
      <p #statusMessage role="status" tabindex="-1">{{ status() }}</p>
    </section>
  `,
})
export class FixtureCrudWizard {
  readonly fields: readonly CrudField[] = [
    {key: 'reference', header: 'Order reference', required: true, step: 1, stepTitle: 'Order'},
    {key: 'method', header: 'Delivery method', type: 'select', required: true, step: 2, stepTitle: 'Delivery',
      options: [{label: 'Pickup', value: 'pickup'}, {label: 'Courier', value: 'courier'}]},
    {key: 'location', header: 'Pickup location', required: true, step: 2, dependsOn: 'method', dependsValue: 'pickup'},
  ];
  readonly values = signal<CrudValues>({});
  readonly saved = signal<CrudValues | null>(null);
  readonly status = signal('');
  private readonly injector = inject(Injector);
  private readonly statusMessage = viewChild.required<ElementRef<HTMLElement>>('statusMessage');
  private saveCount = 0;

  save(draft: CrudValues): void {
    // The host owns idempotency; child input bindings update on the next render.
    if (this.saved()) return;
    this.saved.set(draft);
    this.status.set(`Saved draft ${draft.reference} (saves: ${++this.saveCount})`);
    afterNextRender({write: () => this.statusMessage().nativeElement.focus()}, {injector: this.injector});
  }
}
