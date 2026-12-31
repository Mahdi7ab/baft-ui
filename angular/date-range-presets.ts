import {booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input, Input, output} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {BaftFieldAccessor} from './fields/accessor';
import {injectBaftId} from './utilities/id';
import {baftDateRangePresetIds, dateRangePresetsModel, type BaftDateRangePreset} from '../shared/date-range-presets';
import type {BaftDateRange} from '../shared/calendar/composition';
import type {BaftCalendar} from '../shared/calendar/systems';
export {baftDateRangePresetIds, resolveDateRangePreset, type BaftDateRangePreset} from '../shared/date-range-presets';

@Component({selector: 'baft-date-range-presets', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftDateRangePresetsComponent), multi: true}],
  template: `@let m = model(); <fieldset class="bf-range-presets" [attr.lang]="locale()" [attr.dir]="dir() || null" [disabled]="inactive()">
    <legend>{{label()}}</legend>
    @if (m.error !== null) {<p role="status">{{m.error}}</p>} @else {
      @if (m.unavailable) {<p role="status">{{m.text.current}}</p>}
      @if (!m.options.length) {<p>{{m.text.empty}}</p>} @else {
        <div class="bf-range-presets__options">@for (option of m.options; track option.id) {
          <label class="bf-range-presets__option"><input type="radio" [name]="name() || generatedName" [value]="option.id"
            [checked]="m.selected === option.id" [disabled]="option.disabled" (change)="select(option.id)" />
            <span><strong>{{option.label}}</strong><small>{{option.description}}</small>
              @if (option.disabled) {<small>{{m.text.unavailable}}</small>}
            </span>
          </label>
        }</div>
      }
    }
  </fieldset>`})
export class BaftDateRangePresetsComponent extends BaftFieldAccessor<BaftDateRangePreset | null> {
  protected readonly empty = null;
  readonly label = input.required<string>(); readonly today = input.required<string>();
  readonly presets = input<readonly BaftDateRangePreset[]>(baftDateRangePresetIds); readonly calendar = input<BaftCalendar>();
  readonly min = input<string>(); readonly max = input<string>(); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  readonly name = input(''); readonly rangeChange = output<BaftDateRange>();
  protected readonly generatedName = injectBaftId('bf-range-presets-');
  @Input('value') set boundValue(value: BaftDateRangePreset | null) {this.writeValue(value);}
  protected readonly model = computed(() => dateRangePresetsModel(this.today(), this.value(), this.calendar(), this.locale(), this.presets(), this.min(), this.max()));
  protected select(id: BaftDateRangePreset) {
    const model = this.model();
    if (this.inactive() || model.error !== null || model.selected === id) return;
    const option = model.options.find(item => item.id === id);
    if (option?.range && !option.disabled) {this.commit(id); this.rangeChange.emit(option.range);}
  }
}
