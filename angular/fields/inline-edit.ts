import {afterNextRender, booleanAttribute, Component, DestroyRef, ElementRef, inject, input, viewChild} from '@angular/core';
import {connectInlineEdit, inlineEditLabels, type BaftInlineSave} from '../../shared/fields/inline-edit';
export type {BaftInlineSave} from '../../shared/fields/inline-edit';

@Component({selector: 'baft-inline-edit', standalone: true, template: `
  <div #root class="bf-inline-edit" [attr.lang]="locale()">
    <strong>{{label()}}</strong>
    <div class="bf-inline-edit__display" data-inline-display><bdi class="bf-inline-edit__value">{{value() || text().empty}}</bdi>
      <button type="button" data-inline-trigger [disabled]="disabled()" [attr.aria-label]="text().editName">{{text().edit}}</button>
    </div>
    <div class="bf-inline-edit__editor" data-inline-editor hidden>
      <label class="bf-inline-edit__input-label" [for]="fieldId()">{{label()}}</label>
      <input data-inline-input dir="auto" [id]="fieldId()" [attr.maxlength]="maxLength() ?? null" [attr.aria-required]="required() || null">
      <p class="bf-inline-edit__error" data-inline-error role="alert" [id]="fieldId() + '-error'" hidden></p>
      <div class="bf-inline-edit__actions"><button type="button" data-inline-save>{{text().save}}</button>
        <button type="button" data-inline-cancel>{{text().cancel}}</button></div>
      <span class="bf-inline-edit__status" data-inline-status role="status"></span>
    </div>
  </div>`})
export class BaftInlineEditComponent {
  /** Supply a stable, page-unique ID for the input and error message. */
  readonly fieldId = input.required<string>();
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly save = input.required<BaftInlineSave>();
  readonly required = input(false, {transform: booleanAttribute});
  readonly disabled = input(false, {transform: booleanAttribute});
  readonly maxLength = input<number>();
  readonly locale = input('fa');
  readonly errorMessage = input<string>();
  private readonly root = viewChild<ElementRef<HTMLElement>>('root');
  protected text() {return inlineEditLabels(this.label(), this.locale());}
  constructor() {
    let dispose: (() => void) | undefined;
    afterNextRender(() => {
      if (this.root()) dispose = connectInlineEdit(this.root()!.nativeElement, () => ({value: this.value(), save: this.save(),
        required: this.required(), disabled: this.disabled(), locale: this.locale(), errorMessage: this.errorMessage()}));
    });
    inject(DestroyRef).onDestroy(() => dispose?.());
  }
}
