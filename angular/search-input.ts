import {ChangeDetectionStrategy, Component, ElementRef, forwardRef, Input, input, viewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {BaftFieldAccessor} from './fields/accessor';
import {injectBaftId} from './utilities/id';
import {clearSearchOnEscape, searchInputLabels} from '../shared/search-input';

@Component({selector: 'baft-search-input', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftSearchInputComponent), multi: true}],
  template: `<div class="bf-search-input" [attr.lang]="locale()"><label [attr.for]="id">{{label()}}</label>
    <div class="bf-search-input__control"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>
      <input #entry [id]="id" type="search" [attr.name]="name() || null" [value]="value()" [placeholder]="placeholder()"
        [disabled]="inactive()" [attr.aria-describedby]="hint() ? id + '-hint' : null" (input)="edit($event)" (keydown)="key($event)"/>
      @if (value()) {<button type="button" [disabled]="inactive()" [attr.aria-label]="clearLabel()" [attr.title]="clearLabel()" (click)="clear()">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 6 12 12M18 6 6 18"/></svg></button>}
    </div>@if (hint()) {<small [id]="id + '-hint'">{{hint()}}</small>}
  </div>`})
export class BaftSearchInputComponent extends BaftFieldAccessor<string> {
  protected readonly empty = '';
  readonly label = input.required<string>(); readonly placeholder = input(''); readonly hint = input(''); readonly name = input(''); readonly locale = input('fa');
  protected readonly id = injectBaftId('bf-search-'); protected readonly entry = viewChild.required<ElementRef<HTMLInputElement>>('entry');
  @Input('value') set boundValue(value: string | null) {this.writeValue(value);}
  protected clearLabel() {return searchInputLabels(this.locale()).clear;}
  protected edit(event: Event) {const next = (event.currentTarget as HTMLInputElement).value; if (next !== this.value()) this.commit(next);}
  protected clear() {if (!this.inactive() && this.value()) {this.entry().nativeElement.focus(); this.commit('');}}
  protected key(event: KeyboardEvent) {if (clearSearchOnEscape(event, this.value())) this.commit('');}
}
