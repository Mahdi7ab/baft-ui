import {crudFieldIssueMessage, resolveCrudFormMessages, type CrudFormMessages} from '../../shared/crud-form-messages';
import {focusErrorField} from '../../shared/error-summary';
import { afterNextRender, Component, computed, Directive, ElementRef, inject, Injector, input, linkedSignal, output, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {injectBaftId} from '../utilities/id';
import { GroupedNumberInputDirective, PriceInputDirective } from './numeric-input.directive';
import { advanceForm, fieldIssue, formPageIndex, formPages, formValues, reconcileFormPosition, type FormPosition, type CrudField, type CrudValue, type CrudValues } from './form-model';

@Directive()
abstract class CrudEditor {
  abstract readonly wizard: boolean;
  private readonly id = injectBaftId('bf-crud-');
  private readonly injector = inject(Injector);
  private readonly summary = viewChild<ElementRef<HTMLElement>>('summary');
  private readonly progress = viewChild<ElementRef<HTMLElement>>('progress');
  protected readonly summaryTitleId = `${this.id}-summary`;
  protected readonly focusErrorField = focusErrorField;
  readonly fields = input.required<readonly CrudField[]>();
  readonly values = input.required<CrudValues>();
  readonly busy = input(false);
  readonly messages = input<Partial<CrudFormMessages>>();
  readonly copy = computed(() => resolveCrudFormMessages(this.messages()));
  readonly showCancel = input(false);
  readonly valuesChange = output<CrudValues>();
  readonly saved = output<CrudValues>();
  readonly canceled = output<void>();
  private readonly hostDraft = computed(() => formValues(this.fields(), this.values()));
  private readonly currentDraft = linkedSignal(this.hostDraft);
  readonly draft = this.currentDraft.asReadonly();
  readonly pages = computed(() => formPages(this.fields(), this.draft(), this.wizard));
  private position = linkedSignal({
    source: this.pages,
    computation: (pages, previous): FormPosition => reconcileFormPosition(pages, previous?.value ?? {step: null, errors: false}),
  });
  readonly index = computed(() => formPageIndex(this.pages(), this.position().step));
  readonly page = computed(() => this.pages()[this.index()].fields);
  readonly title = computed(() => this.page().find(f => f.stepTitle)?.stepTitle);
  protected readonly invalidFields = computed(() => this.page().flatMap(field => {
    const issue = this.fieldIssue(field);
    return issue ? [{id: this.fieldId(field), label: field.header ?? field.key, message: this.issueText(issue)}] : [];
  }));
  fieldId(f: CrudField) { return `${this.id}-field-${encodeURIComponent(f.key)}`; }
  helpId(f: CrudField) { return `${this.id}-help-${encodeURIComponent(f.key)}`; }
  fieldIssue(f: CrudField) { return this.position().errors ? fieldIssue(f, this.draft()[f.key]) : undefined; }
  issueText(issue: ReturnType<typeof fieldIssue>) { return crudFieldIssueMessage(issue, this.copy()); }
  change(f: CrudField, value: CrudValue) {
    if (this.busy() || f.readonly) return;
    // More edits or a submit can arrive before Angular rebinds the host's values.
    const next = {...this.draft(), [f.key]: value};
    this.currentDraft.set(next);
    afterNextRender({write: () => {
      // A new input wins via linkedSignal. Revert only an edit the host ignored.
      if (this.draft() === next) this.currentDraft.set(this.hostDraft());
    }}, {injector: this.injector});
    this.valuesChange.emit(next);
  }
  back() {
    const index = this.index();
    if (this.busy() || index === 0) return;
    this.position.set({step: this.pages()[index-1].step, errors: false});
    this.focusAfterRender(this.progress);
  }
  submit() {
    if (this.busy()) return;
    const index = this.index();
    const next = advanceForm(this.pages(), index, this.draft());
    this.position.set({step: this.pages()[next.index].step, errors: next.errors});
    if (next.errors) this.focusAfterRender(this.summary);
    else if (next.save) this.saved.emit(this.draft());
    else if (next.index !== index) this.focusAfterRender(this.progress);
  }
  private focusAfterRender(target: () => ElementRef<HTMLElement> | undefined) {
    afterNextRender({write: () => target()?.nativeElement.focus()}, {injector: this.injector});
  }
}
@Component({selector: 'baft-crud-simple-form', imports: [FormsModule, GroupedNumberInputDirective, PriceInputDirective], templateUrl: './form.html'})
export class CrudSimpleFormComponent extends CrudEditor { readonly wizard = false; }
@Component({selector: 'baft-crud-wizard', imports: [FormsModule, GroupedNumberInputDirective, PriceInputDirective], templateUrl: './form.html'})
export class CrudWizardComponent extends CrudEditor { readonly wizard = true; }
