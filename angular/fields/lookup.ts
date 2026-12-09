import {booleanAttribute, Component, computed, forwardRef, input, output, signal} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {optionFieldMessages, type BaftOptionFieldLocale} from './option-field-messages';
import {BaftFieldAccessor} from './accessor';
import type {BaftFieldKey, BaftFieldOption} from '../../shared/fields/options';
import {lookupChoices, optionId} from '../../shared/fields/lookup';

@Component({selector:'baft-lookup, baft-entity-picker', standalone:true,
  providers:[{provide:NG_VALUE_ACCESSOR,useExisting:forwardRef(() => BaftLookupComponent),multi:true}],
  template:`<fieldset class="bf-option-field" [disabled]="inactive()"><legend>{{label()}}</legend>
    <label>{{messages().search}} <input type="search" #query (input)="filter(query.value)"></label>
    <label>{{messages().select}} <select #picker (change)="choose(picker.value)">
      <option value="" [selected]="value() === null">{{messages().unselected}}</option>
      @if (unknownKey()) { <option disabled selected [value]="id(value())">{{value()}}</option> }
      @for (o of results().choices; track o.key) { <option [value]="id(o.key)" [selected]="value() === o.key" [disabled]="o.disabled ?? false">{{o.label}}</option> }
    </select></label>
    @if (!results().matches.length) { <span role="status">{{messages().empty}}</span> }
    @if (browsable()) { <button type="button" (click)="browse.emit()">{{messages().browse}}</button> }
  </fieldset>`})
export class BaftLookupComponent<T extends BaftFieldOption = BaftFieldOption> extends BaftFieldAccessor<BaftFieldKey | null> {
  protected readonly empty = null;
  readonly label = input.required<string>();
  readonly locale = input<BaftOptionFieldLocale>('fa');
  readonly messages = computed(() => optionFieldMessages[this.locale()]);
  readonly options = input.required<readonly T[]>();
  readonly browsable = input(false, {transform:booleanAttribute});
  readonly browse = output<void>();
  readonly entityChange = output<T | null>();
  readonly searchChange = output<string>();
  readonly search = signal('');
  readonly results = computed(() => lookupChoices(this.options(),this.value(),this.search()));
  readonly unknownKey = computed(() => this.value() !== null && !this.results().choices.some(o => o.key === this.value()));
  readonly id = optionId;
  filter(s: string) { this.search.set(s); this.searchChange.emit(s); }
  choose(id: string) {
    if (this.inactive()) return;
    const entity = this.results().choices.find(o => optionId(o.key) === id);
    if (entity?.disabled || (!entity && id !== '')) return;
    this.commit(entity?.key ?? null); this.entityChange.emit(entity ?? null);
  }
}
export {BaftLookupComponent as BaftEntityPickerComponent};
