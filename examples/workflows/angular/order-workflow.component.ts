import {afterNextRender, Component, DestroyRef, ElementRef, inject, Injector, signal} from '@angular/core';
import {BaftErrorSummaryComponent, UiButtonComponent, UiFormFieldComponent, UiInputComponent} from '../../../angular';
import {createOrderWorkflow, errorItems, fields, focusWorkflow, productName, receiptDetails, workflowCopy as copy, type Errors, type Field} from '../order-workflow';

let nextId = 0;

@Component({
  selector: 'order-workflow',
  imports: [BaftErrorSummaryComponent, UiButtonComponent, UiFormFieldComponent, UiInputComponent],
  template: `
    <main class="order-workflow" lang="fa" dir="rtl">
      <h1>{{ copy.title }}</h1>
      <p>{{ copy.intro }}</p>
      @let current = state();
      @if (current.phase === 'success') {
        <section>
          <h2 tabindex="-1" data-order-focus="success">{{ copy.success }}</h2>
          <p>{{ copy.successDetail }}</p>
          <button app-button size="lg" (click)="workflow.viewResult()">{{ copy.view }}</button>
        </section>
      } @else if (current.phase === 'result') {
        <section>
          <h2 tabindex="-1" data-order-focus="result">{{ copy.result }}</h2>
          <dl>@for (detail of receiptDetails(current.receipt); track detail.label) {
            <div><dt>{{ detail.label }}</dt><dd><bdi>{{ detail.value }}</bdi></dd></div>
          }</dl>
          <button app-button size="lg" variant="secondary" (click)="workflow.startAnother()">{{ copy.another }}</button>
        </section>
      } @else {
        @let errors = current.phase === 'editing' ? current.errors : noErrors;
        @let pending = current.phase === 'pending';
        @let failed = current.phase === 'failed';
        <form novalidate [attr.aria-busy]="pending ? 'true' : null" (submit)="submit($event)">
          <h2>{{ productName }}</h2>
          <baft-error-summary [errors]="errorItems(errors, id)" />
          @for (field of fields; track field.name) {
            @let error = errors[field.name];
            @let controlId = id(field.name);
            <app-form-field [controlId]="controlId" [label]="field.label" [hint]="field.hint" [error]="error ?? ''" required>
              <input app-input [id]="controlId" [name]="field.name" [dir]="field.dir" [inputMode]="field.inputMode"
                [maxLength]="field.maxLength" controlSize="lg" [value]="current.draft[field.name]" required
                [readOnly]="pending || failed" [invalid]="!!error" [attr.data-order-focus]="field.name"
                [attr.aria-describedby]="error ? controlId + '-hint ' + controlId + '-error' : controlId + '-hint'"
                (input)="edit(field.name, $event)" />
            </app-form-field>
          }
          @if (failed) {
            <div>
              <h3 tabindex="-1" data-order-focus="failure">{{ copy.failure }}</h3>
              <p>{{ copy.failureDetail }}</p>
            </div>
          }
          <button app-button type="submit" size="lg" [loading]="pending">{{ failed ? copy.retry : copy.title }}</button>
        </form>
        <p role="status" tabindex="-1" data-order-focus="pending">{{ pending ? copy.pending : '' }}</p>
      }
    </main>
  `,
})
export class OrderWorkflowComponent {
  protected readonly workflow = createOrderWorkflow();
  protected readonly state = signal(this.workflow.snapshot());
  protected readonly fields = fields;
  protected readonly copy = copy;
  protected readonly productName = productName;
  protected readonly receiptDetails = receiptDetails;
  protected readonly errorItems = errorItems;
  protected readonly noErrors: Errors = {};
  private readonly prefix = `order-workflow-${++nextId}`;
  protected readonly id = (name: Field) => `${this.prefix}-${name}`;

  constructor() {
    const injector = inject(Injector);
    const root = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const unsubscribe = this.workflow.subscribe(() => {
      const next = this.workflow.snapshot();
      this.state.set(next);
      if (next.focus) afterNextRender({write: () => {
        if (this.state() === next) focusWorkflow(root, next.focus);
      }}, {injector});
    });
    inject(DestroyRef).onDestroy(unsubscribe);
  }

  protected edit(field: Field, event: Event) {
    if (event.currentTarget instanceof HTMLInputElement) this.workflow.edit(field, event.currentTarget.value);
  }

  protected submit(event: Event) {
    event.preventDefault();
    void this.workflow.submit();
  }
}
