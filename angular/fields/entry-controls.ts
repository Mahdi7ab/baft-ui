import {booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input, output, signal, type SimpleChanges} from '@angular/core';
import {NG_VALIDATORS, NG_VALUE_ACCESSOR, type AbstractControl, type Validator} from '@angular/forms';
import {BaftFieldAccessor} from './accessor';
import {injectBaftId} from '../utilities/id';
import {pinDigits, pinHint, pinLength} from '../../shared/fields/pin';
import {colorHex, colorLabels, colorMark, colorPalette} from '../../shared/fields/color';

@Component({selector: 'baft-pin-input', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftPinInputComponent), multi: true},
    {provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftPinInputComponent), multi: true}],
  template: `<div class="bf-pin-input" [attr.lang]="locale()">
    <label>{{label()}}<input type="text" inputmode="numeric" autocomplete="one-time-code" dir="ltr"
      [attr.name]="name() || null" [value]="digits()" [disabled]="inactive()" [required]="required()"
      [attr.minlength]="required() ? count() : null" [attr.pattern]="'[0-9]{' + count() + '}'"
      [attr.aria-description]="hint()" (input)="edit($event)"></label>
    <small>{{hint()}}</small>
  </div>`})
export class BaftPinInputComponent extends BaftFieldAccessor<string> implements Validator {
  protected readonly empty = '';
  readonly label = input.required<string>();
  readonly length = input(6);
  readonly locale = input('fa');
  readonly name = input('');
  readonly required = input(false, {transform: booleanAttribute});
  readonly complete = output<string>();
  protected readonly count = computed(() => pinLength(this.length()));
  protected readonly digits = computed(() => pinDigits(this.value(), this.count()).value);
  protected readonly hint = computed(() => pinHint(this.count(), this.locale()));
  private validatorChanged = () => {};
  validate(control: AbstractControl) {
    const value: unknown = control.value;
    if (value == null || value === '') return this.required() ? {required: true} : null;
    return typeof value === 'string' && /^[0-9]+$/.test(value) && value.length === this.count()
      ? null : {pinCode: {length: this.count()}};
  }
  registerOnValidatorChange(fn: () => void) { this.validatorChanged = fn; }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['length'] || changes['required']) this.validatorChanged();
  }
  protected edit(event: Event) {
    const input = event.currentTarget as HTMLInputElement, result = pinDigits(input.value, this.count(), input.selectionStart ?? input.value.length);
    input.value = result.value; input.setSelectionRange(result.caret, result.caret);
    if (!this.inactive() && result.value !== this.digits()) {
      this.commit(result.value); if (result.value.length === this.count()) this.complete.emit(result.value);
    }
  }
}

@Component({selector: 'baft-color-picker', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftColorPickerComponent), multi: true}],
  template: `<fieldset class="bf-color-picker" [attr.lang]="locale()" [disabled]="inactive()">
    <legend>{{label()}}</legend>
    <div class="bf-color-picker__custom"><label>{{text().custom}}
      <input type="color" [attr.name]="name() || null" [value]="selected().toLowerCase()" (input)="select($any($event.target).value)">
    </label><label class="bf-color-picker__hex-field">{{text().hex}}
      <input type="text" dir="ltr" spellcheck="false" maxlength="7" [value]="draft() ?? selected()"
        [attr.aria-invalid]="invalid() ? 'true' : null" [attr.aria-describedby]="id + '-hint' + (invalid() ? ' ' + id + '-error' : '')"
        (input)="editHex($event)" (blur)="applyHex()" (keydown)="enterHex($event)"/>
    </label></div>
    <small [id]="id + '-hint'" class="bf-color-picker__hint">{{text().hint}}</small>
    @if (invalid()) {<small [id]="id + '-error'" class="bf-color-picker__error" role="alert">{{text().error}}</small>}
    <div class="bf-color-picker__palette">@for (color of colors(); track color) {
      <button type="button" class="bf-color-picker__swatch" [style.background-color]="color" [style.color]="mark(color)"
        [attr.aria-label]="text().select + ' ' + color" [attr.title]="color" [attr.aria-pressed]="selected() === color"
        (click)="select(color)">@if (selected() === color) {
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="m4 10 4 4 8-9"/></svg>
        }<bdi aria-hidden="true">{{color}}</bdi></button>
    }</div>
  </fieldset>`})
export class BaftColorPickerComponent extends BaftFieldAccessor<string> {
  protected readonly empty = '#000000';
  readonly label = input.required<string>();
  readonly palette = input<readonly string[]>();
  readonly locale = input('fa');
  readonly name = input('');
  protected readonly id = injectBaftId('bf-color-');
  protected readonly draft = signal<string | null>(null);
  protected readonly invalid = signal(false);
  protected readonly selected = computed(() => colorHex(this.value()) ?? '#000000');
  protected readonly colors = computed(() => colorPalette(this.palette()));
  protected readonly text = computed(() => colorLabels(this.locale()));
  protected readonly mark = colorMark;
  override writeValue(value: string | null) {super.writeValue(value); this.draft.set(null); this.invalid.set(false);}
  protected editHex(event: Event) {this.draft.set((event.currentTarget as HTMLInputElement).value); this.invalid.set(false);}
  protected applyHex() {this.select(this.draft() ?? this.selected());}
  protected enterHex(event: KeyboardEvent) {
    if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229 || this.draft() === null) return;
    event.preventDefault(); this.applyHex();
  }
  protected select(raw: string) {
    if (this.inactive()) return;
    const next = colorHex(raw);
    if (!next) {this.invalid.set(true); return;}
    this.draft.set(null); this.invalid.set(false);
    if (next !== this.selected()) this.commit(next);
  }
}
