import { Component, computed, Directive, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GroupedNumberInputDirective, PriceInputDirective } from './numeric-input.directive';
import { advanceForm, fieldIssue, formPages, formValues, type CrudField, type CrudValue, type CrudValues } from './form-model';

@Directive()
abstract class CrudEditor {
  abstract readonly wizard: boolean;
  readonly fields = input.required<readonly CrudField[]>();
  readonly values = input.required<CrudValues>();
  readonly busy = input(false);
  readonly showCancel = input(false);
  readonly valuesChange = output<CrudValues>();
  readonly saved = output<CrudValues>();
  readonly canceled = output<void>();
  readonly draft = computed(() => formValues(this.fields(), this.values()));
  readonly pages = computed(() => formPages(this.fields(), this.draft(), this.wizard));
  private step = signal(0);
  readonly index = computed(() => Math.min(this.step(), this.pages().length - 1));
  readonly page = computed(() => this.pages()[this.index()]);
  readonly title = computed(() => this.page().find(f => f.stepTitle)?.stepTitle);
  private errors = signal(false);
  issue(f: CrudField) { return this.errors() ? fieldIssue(f, this.draft()[f.key]) : ''; }
  change(f: CrudField, value: CrudValue) { this.valuesChange.emit({...this.draft(), [f.key]: value}); }
  back() { this.step.set(this.index()-1); this.errors.set(false); }
  submit() {
    if (this.busy()) return;
    const next = advanceForm(this.pages(), this.index(), this.draft());
    this.step.set(next.index); this.errors.set(next.errors);
    if (next.save) this.saved.emit(this.draft());
  }
}
@Component({selector: 'baft-crud-simple-form', imports: [FormsModule, GroupedNumberInputDirective, PriceInputDirective], templateUrl: './form.html'})
export class CrudSimpleFormComponent extends CrudEditor { readonly wizard = false; }
@Component({selector: 'baft-crud-wizard', imports: [FormsModule, GroupedNumberInputDirective, PriceInputDirective], templateUrl: './form.html'})
export class CrudWizardComponent extends CrudEditor { readonly wizard = true; }
