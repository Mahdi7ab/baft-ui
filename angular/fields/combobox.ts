import {afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, ElementRef, forwardRef, input, output, signal, viewChild, type SimpleChanges} from '@angular/core';
import {NG_VALIDATORS, NG_VALUE_ACCESSOR, type AbstractControl, type Validator} from '@angular/forms';
import {BaftFieldAccessor} from './accessor';
import {comboboxLabels, comboboxMove, comboboxOptions, observeComboboxPopup, revealComboboxOption, type BaftComboboxOption} from '../../shared/fields/combobox';
export type {BaftComboboxOption} from '../../shared/fields/combobox';

@Component({selector: 'baft-combobox', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftComboboxComponent), multi: true},
    {provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftComboboxComponent), multi: true}],
  host: {'(focusout)': 'closeOnLeave($event)'},
  template: `<div class="bf-combobox" [attr.lang]="locale()">
    <label [for]="fieldId()">{{label()}}</label>
    <div #field class="bf-combobox__field">
      <input #input type="text" role="combobox" autocomplete="off" [id]="fieldId()" [attr.name]="name() || null"
        [disabled]="inactive()" [required]="required()" [placeholder]="placeholder()" [value]="value()" aria-autocomplete="list"
        [attr.aria-expanded]="expanded()" [attr.aria-controls]="fieldId() + '-list'" [attr.aria-activedescendant]="activeDescendant()"
        (focus)="show()" (click)="show()" (input)="edit($event)" (compositionstart)="composing = true" (compositionend)="finishComposition($event)"
        (keydown)="navigate($event)">
      <button type="button" tabindex="-1" [disabled]="inactive()" [attr.aria-label]="text().toggle"
        [attr.aria-controls]="fieldId() + '-list'" [attr.aria-expanded]="expanded()"
        (mousedown)="$event.preventDefault()" (click)="toggle()">
        <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="m5 7 5 5 5-5"/></svg>
      </button>
      <div #popup class="bf-combobox__popup" [hidden]="!expanded()">
        <ul #list [id]="fieldId() + '-list'" role="listbox" [attr.aria-label]="label()">
          @for (option of matches(); track option.id; let i = $index) {
            <li [id]="fieldId() + '-option-' + i" role="option" [attr.aria-selected]="activeIndex() === i"
              [attr.aria-disabled]="option.disabled || null" (mousedown)="$event.preventDefault()" (click)="select(option)">{{option.label}}</li>
          }
        </ul>
        @if (!matches().length) { <p role="status">{{text().empty}}</p> }
      </div>
    </div>
  </div>`})
export class BaftComboboxComponent extends BaftFieldAccessor<string> implements Validator {
  protected readonly empty = '';
  /** Supply a stable, page-unique ID, including during SSR. */
  readonly fieldId = input.required<string>();
  readonly label = input.required<string>();
  readonly options = input<readonly BaftComboboxOption[]>([]);
  readonly filter = input(true, {transform: booleanAttribute});
  readonly required = input(false, {transform: booleanAttribute});
  readonly locale = input('fa');
  readonly name = input('');
  readonly placeholder = input('');
  readonly selected = output<BaftComboboxOption>();
  protected readonly text = computed(() => comboboxLabels(this.locale()));
  private readonly open = signal(false);
  private readonly all = signal(true);
  private readonly active = signal<string | null>(null);
  protected composing = false;
  protected readonly expanded = computed(() => this.open() && !this.inactive());
  protected readonly matches = computed(() => comboboxOptions(this.options(), this.all() ? '' : this.value(), this.filter()));
  protected readonly activeIndex = computed(() => this.expanded() ? this.matches().findIndex(o => o.id === this.active() && !o.disabled) : -1);
  protected readonly activeDescendant = computed(() => this.activeIndex() < 0 ? null : this.fieldId() + '-option-' + this.activeIndex());
  private readonly inputElement = viewChild<ElementRef<HTMLInputElement>>('input');
  private readonly list = viewChild<ElementRef<HTMLUListElement>>('list');
  private readonly field = viewChild<ElementRef<HTMLElement>>('field');
  private readonly popup = viewChild<ElementRef<HTMLElement>>('popup');
  private validatorChanged = () => {};
  validate(control: AbstractControl) {return this.required() && (control.value == null || control.value === '') ? {required: true} : null;}
  registerOnValidatorChange(fn: () => void) {this.validatorChanged = fn;}
  ngOnChanges(changes: SimpleChanges) {if (changes['required']) this.validatorChanged();}
  constructor() {
    super();
    afterRenderEffect(cleanup => {
      const field = this.field()?.nativeElement, popup = this.popup()?.nativeElement;
      if (this.expanded() && field && popup) cleanup(observeComboboxPopup(field, popup));
    });
    afterRenderEffect(() => revealComboboxOption(this.list()?.nativeElement ?? null, this.activeIndex()));
  }
  protected show() {if (!this.inactive() && !this.open()) {this.all.set(true); this.open.set(true);}}
  private close() {this.open.set(false); this.active.set(null);}
  protected toggle() {
    if (this.expanded()) this.close();
    else {this.inputElement()?.nativeElement.focus(); this.show();}
  }
  protected closeOnLeave(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) this.close();
  }
  protected edit(event: Event) {
    if (this.composing || (event as InputEvent).isComposing) return;
    const next = (event.target as HTMLInputElement).value;
    if (next !== this.value()) this.commit(next);
    this.active.set(null); this.all.set(false); if (!this.inactive()) this.open.set(true);
  }
  protected finishComposition(event: Event) {this.composing = false; this.edit(event);}
  protected select(option: BaftComboboxOption) {
    if (this.inactive() || option.disabled) return;
    if (option.label !== this.value()) this.commit(option.label);
    this.selected.emit(option); this.inputElement()?.nativeElement.focus(); this.close();
  }
  protected navigate(event: KeyboardEvent) {
    if (event.defaultPrevented || event.isComposing || this.composing || event.keyCode === 229 || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const choices = this.expanded() ? this.matches() : comboboxOptions(this.options(), '', this.filter());
      this.active.set(comboboxMove(choices, this.expanded() ? this.active() : null, event.key === 'ArrowDown' ? 1 : -1));
      this.show();
    } else if (event.key === 'Enter' && this.activeIndex() >= 0) {
      event.preventDefault(); this.select(this.matches()[this.activeIndex()]);
    } else if (event.key === 'Escape' && this.expanded()) {event.preventDefault(); event.stopPropagation(); this.close();}
  }
}
