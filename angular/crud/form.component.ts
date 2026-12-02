import {crudFieldIssueMessage, resolveCrudFormMessages, type CrudFormMessages} from '../../shared/crud-form-messages';
import { Component, computed, Directive, input, linkedSignal, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {injectBaftId} from '../utilities/id';
import { GroupedNumberInputDirective, PriceInputDirective } from './numeric-input.directive';
import { advanceForm, fieldIssue, formPageIndex, formPages, formValues, reconcileFormPosition, type FormPosition, type CrudField, type CrudValue, type CrudValues } from './form-model';

@Directive()
abstract class CrudEditor {
  abstract readonly wizard: boolean;
  private readonly id = injectBaftId('bf-crud-');
  readonly fields = input.required<readonly CrudField[]>();
  readonly values = input.required<CrudValues>();
  readonly busy = input(false);
  readonly messages = input<Partial<CrudFormMessages>>();
  readonly copy = computed(() => resolveCrudFormMessages(this.messages()));
  readonly showCancel = input(false);
  readonly valuesChange = output<CrudValues>();
  readonly saved = output<CrudValues>();
  readonly canceled = output<void>();
  readonly draft = computed(() => formValues(this.fields(), this.values()));
  readonly pages = computed(() => formPages(this.fields(), this.draft(), this.wizard));
  private position = linkedSignal({
    source: this.pages,
    computation: (pages, previous): FormPosition => reconcileFormPosition(pages, previous?.value ?? {step: null, errors: false}),
  });
  readonly index = computed(() => formPageIndex(this.pages(), this.position().step));
  readonly page = computed(() => this.pages()[this.index()].fields);
  readonly title = computed(() => this.page().find(f => f.stepTitle)?.stepTitle);
  helpId(f: CrudField) { return `${this.id}-${encodeURIComponent(f.key)}-help`; }
  fieldIssue(f: CrudField) { return this.position().errors ? fieldIssue(f, this.draft()[f.key]) : undefined; }
  issueText(issue: ReturnType<typeof fieldIssue>) { return crudFieldIssueMessage(issue, this.copy()); }
  change(f: CrudField, value: CrudValue) { this.valuesChange.emit({...this.draft(), [f.key]: value}); }
  back() {
    const index = this.index();
    if (index > 0) this.position.set({step: this.pages()[index-1].step, errors: false});
  }
  submit() {
    if (this.busy()) return;
    const next = advanceForm(this.pages(), this.index(), this.draft());
    this.position.set({step: this.pages()[next.index].step, errors: next.errors});
    if (next.save) this.saved.emit(this.draft());
  }
}
@Component({selector: 'baft-crud-simple-form', imports: [FormsModule, GroupedNumberInputDirective, PriceInputDirective], templateUrl: './form.html'})
export class CrudSimpleFormComponent extends CrudEditor { readonly wizard = false; }
@Component({selector: 'baft-crud-wizard', imports: [FormsModule, GroupedNumberInputDirective, PriceInputDirective], templateUrl: './form.html'})
export class CrudWizardComponent extends CrudEditor { readonly wizard = true; }
