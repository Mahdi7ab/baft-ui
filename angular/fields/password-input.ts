import {afterNextRender, booleanAttribute, ChangeDetectionStrategy, Component, computed, effect, forwardRef, input, signal} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {BaftFieldAccessor} from './accessor';
import {passwordInputLabels, type BaftPasswordAutocomplete} from '../../shared/fields/password-input';
export type {BaftPasswordAutocomplete} from '../../shared/fields/password-input';

@Component({selector: 'baft-password-input', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftPasswordInputComponent), multi: true}],
  template: `<div class="bf-password-input" [attr.lang]="locale()">
    <label [for]="fieldId()">{{label()}}</label>
    <div class="bf-password-input__control">
      <input [id]="fieldId()" [type]="shown() ? 'text' : 'password'" [value]="client() ? value() : ''" [attr.name]="name() || null"
        [attr.autocomplete]="autoComplete()" [required]="required()" [disabled]="inactive()" [readOnly]="readOnly()"
        [attr.aria-invalid]="error() ? 'true' : null" [attr.aria-describedby]="described()" (input)="edit($event)">
      <button type="button" [disabled]="inactive()" [attr.aria-controls]="fieldId()"
        [attr.aria-label]="shown() ? text().hideName(label()) : text().showName(label())" (click)="toggle()">{{shown() ? text().hide : text().show}}</button>
    </div>
    @if (hint()) {<small [id]="fieldId() + '-hint'" class="bf-password-input__hint">{{hint()}}</small>}
    @if (error()) {<small [id]="fieldId() + '-error'" class="bf-password-input__error">{{error()}}</small>}
  </div>`})
export class BaftPasswordInputComponent extends BaftFieldAccessor<string> {
  protected readonly empty = '';
  /** Stable, page-unique ID for the native input. */
  readonly fieldId = input.required<string>();
  readonly label = input.required<string>();
  readonly name = input('');
  readonly locale = input('fa');
  readonly autoComplete = input<BaftPasswordAutocomplete>('current-password');
  readonly required = input(false, {transform: booleanAttribute});
  readonly readOnly = input(false, {transform: booleanAttribute});
  readonly hint = input('');
  readonly error = input('');
  readonly describedBy = input('');
  private readonly revealed = signal(false);
  protected readonly client = signal(false);
  protected readonly shown = computed(() => !this.inactive() && this.revealed());
  protected readonly text = computed(() => passwordInputLabels(this.locale()));
  protected readonly described = computed(() => [this.describedBy(), this.hint() && `${this.fieldId()}-hint`, this.error() && `${this.fieldId()}-error`].filter(Boolean).join(' ') || null);
  constructor() {
    super();
    afterNextRender(() => this.client.set(true));
    effect(() => {if (this.inactive()) this.revealed.set(false);});
  }
  protected toggle() {if (!this.inactive()) this.revealed.set(!this.shown());}
  protected edit(event: Event) {this.commit((event.currentTarget as HTMLInputElement).value);}
  override setDisabledState(disabled: boolean) {super.setDisabledState(disabled); if (disabled) this.revealed.set(false);}
}
