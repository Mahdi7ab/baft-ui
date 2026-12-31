import {Component, computed, forwardRef, input, signal} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {optionFieldMessages, type BaftOptionFieldLocale} from './option-field-messages';
import {BaftFieldAccessor} from './accessor';
import {groupOptions, setSelected, type BaftFieldKey, type BaftFieldOption} from '../../shared/fields/options';

@Component({ selector: 'baft-multi-select', standalone: true,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftMultiSelectComponent), multi: true}],
  template: `<fieldset class="bf-option-field" [disabled]="inactive()"><legend>{{label()}}</legend>
    <label>{{messages().search}} <input type="search" #query (input)="search.set(query.value)"></label>
    <span class="bf-option-count" role="status" aria-atomic="true">{{messages().selectedCount(value().length)}}</span>
    <button type="button" [disabled]="!enabled().length" (click)="select(enabled(), !all())">{{all() ? messages().deselectResults : messages().selectResults}}</button>
    @if (groups().length) { <div class="bf-option-results" role="group" [attr.aria-label]="messages().options"
      [attr.aria-disabled]="inactive() ? 'true' : null" [attr.tabindex]="inactive() ? -1 : 0">
    @for (g of groups(); track g.name) { <fieldset><legend>{{g.name || messages().ungrouped}}</legend>
      @for (o of g.items; track o.key) { <label><input type="checkbox" #box [disabled]="o.disabled ?? false" [checked]="value().includes(o.key)" (change)="select([o], box.checked)"> {{o.label}}</label> }
    </fieldset> }</div> } @else { <span role="status">{{messages().empty}}</span> }
  </fieldset>` })
export class BaftMultiSelectComponent extends BaftFieldAccessor<readonly BaftFieldKey[]> {
  protected readonly empty = [];
  readonly label = input.required<string>();
  readonly locale = input<BaftOptionFieldLocale>('fa');
  readonly messages = computed(() => optionFieldMessages[this.locale()]);
  readonly options = input.required<readonly BaftFieldOption[]>();
  readonly search = signal('');
  readonly groups = computed(() => groupOptions(this.options(), this.search()));
  readonly enabled = computed(() => this.groups().flatMap(g => g.items).filter(o => !o.disabled));
  readonly all = computed(() => !!this.enabled().length && this.enabled().every(o => this.value().includes(o.key)));
  select(options: readonly BaftFieldOption[], selected: boolean) { this.commit(setSelected(this.value(), options, selected)); }
}
