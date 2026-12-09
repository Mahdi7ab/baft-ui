import {afterNextRender, Component, enableProdMode, inject, Injector, signal} from '@angular/core';
import {FixtureCrudWizard} from './crud-wizard';
import {FixtureCalendarForms} from './calendar-forms';
import {FixtureExactAmount} from './exact-amount';
import {FixtureReconciliation} from './reconciliation';
import {FixtureTransactionHistory} from './transaction-history';
import {FixtureTransferReview} from './transfer-review';
import {bootstrapApplication} from '@angular/platform-browser';
import {ConfirmDialogComponent, CrudSimpleFormComponent, type ConfirmDialogData, type CrudField, type CrudValues} from '../baft/angular';

@Component({
  selector: 'fixture-app',
  imports: [CrudSimpleFormComponent, ConfirmDialogComponent, FixtureExactAmount, FixtureCalendarForms, FixtureTransferReview, FixtureTransactionHistory, FixtureReconciliation, FixtureCrudWizard],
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
      <section data-host-confirmation>
        <button #deleteDraft type="button" (click)="showConfirmation.set(true)">Delete draft</button>
        <p role="status">{{draftStatus()}}</p>
        @if (showConfirmation()) {
          <app-confirm-dialog [data]="confirmation" (result)="finishConfirmation($event, deleteDraft)" />
        }
      </section>
      <fixture-crud-wizard />
      <fixture-exact-amount />
      <fixture-calendar-forms />
      <fixture-transfer-review />
      <fixture-transaction-history />
      <fixture-reconciliation />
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

  private readonly injector = inject(Injector);
  readonly showConfirmation = signal(false);
  readonly draftStatus = signal('');
  readonly confirmation: ConfirmDialogData = {
    title: 'Delete order draft',
    message: 'Delete draft SMOKE-42?',
    cancelLabel: 'Cancel',
    confirmLabel: 'Delete',
    thresholdPercent: 0,
  };

  finishConfirmation(confirmed: boolean, opener: HTMLButtonElement): void {
    this.showConfirmation.set(false);
    this.draftStatus.set(confirmed ? 'Draft deleted.' : 'Draft kept.');
    afterNextRender(() => opener.focus(), {injector: this.injector});
  }
}

enableProdMode();
bootstrapApplication(App).catch(error => console.error(error));
