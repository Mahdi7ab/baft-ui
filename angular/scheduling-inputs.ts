import {booleanAttribute, ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, forwardRef, inject, input, Input} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {BaftFieldAccessor} from './fields/accessor';
import {injectBaftId} from './utilities/id';
import {baftWeekdays, defaultDurationSeconds, durationPickerModel, toggleWeekday, weekdayPickerModel, type BaftWeekday} from '../shared/scheduling-inputs';
export {baftWeekdays, defaultDurationSeconds, formatBaftDuration, toggleWeekday, type BaftWeekday} from '../shared/scheduling-inputs';

@Component({selector: 'baft-weekday-picker', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftWeekdayPickerComponent), multi: true}],
  template: `@let m = model(); <fieldset class="bf-weekdays" [attr.lang]="locale()" [attr.dir]="dir() || null" [disabled]="inactive()">
    <legend>{{label()}}</legend>
    <div class="bf-weekdays__options">@for (item of m.days; track item.day) {
      <label class="bf-weekdays__option"><input type="checkbox" [attr.name]="name() || null" [value]="item.day" [checked]="item.checked"
        (change)="toggle(item.day)"/><span>{{item.label}}</span></label>
    }</div>
    <div class="bf-weekdays__footer"><span role="status">{{m.invalid ? m.text.invalid : m.text.count(m.selected.length)}}</span>
      @if (showActions()) {
        <button type="button" [disabled]="inactive()" [attr.aria-disabled]="m.selected.length === 7 ? 'true' : null" (click)="selectAll()">{{m.text.all}}</button>
        <button type="button" [disabled]="inactive()" [attr.aria-disabled]="!m.selected.length ? 'true' : null" (click)="clearDays()">{{m.text.clear}}</button>
      }
    </div>
  </fieldset>`})
export class BaftWeekdayPickerComponent extends BaftFieldAccessor<readonly BaftWeekday[]> {
  protected readonly empty: readonly BaftWeekday[] = [];
  protected readonly allDays = [...baftWeekdays];
  private readonly changeDetector = inject(ChangeDetectorRef);
  readonly label = input.required<string>(); readonly weekStartsOn = input<BaftWeekday>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>(); readonly name = input('');
  readonly showActions = input(true, {transform: booleanAttribute});
  @Input('value') set boundValue(value: readonly BaftWeekday[] | null) {this.writeValue(value);}
  protected readonly model = computed(() => weekdayPickerModel(this.value(), this.locale(), this.weekStartsOn()));
  // Native checkboxes change before Angular renders. Reconcile immediately so
  // a second action in the same frame cannot leave a stale checked property.
  private apply(days: readonly BaftWeekday[]) {this.commit(days); this.changeDetector.detectChanges();}
  protected toggle(day: BaftWeekday) {this.apply(toggleWeekday(this.model().selected, day));}
  protected selectAll() {if (this.model().selected.length !== 7) this.apply(this.allDays);}
  protected clearDays() {if (this.model().selected.length) this.apply([]);}
}

@Component({selector: 'baft-duration-picker', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftDurationPickerComponent), multi: true}],
  template: `@let m = model(); <div class="bf-duration" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <label [for]="id">{{label()}}</label>
    <select [id]="id" [attr.name]="name() || null" [disabled]="inactive() || m.invalid || !m.items.length" [required]="required()"
      [attr.aria-describedby]="m.invalid || !m.items.length || m.unavailable ? id + '-status' : null" (change)="edit($event)">
      <option value="" [selected]="m.selected === null">{{m.text.placeholder}}</option>
      @for (item of m.items; track item.seconds) {<option [value]="item.seconds" [selected]="m.selected === item.seconds">{{item.label}}</option>}
    </select>
    @if (m.invalid || !m.items.length || m.unavailable) {
      <p [id]="id + '-status'" role="status">{{m.invalid ? m.text.invalid : !m.items.length ? m.text.empty : m.text.unavailable}}</p>
    }
  </div>`})
export class BaftDurationPickerComponent extends BaftFieldAccessor<number | null> {
  protected readonly empty = null; protected readonly id = injectBaftId('bf-duration-');
  readonly label = input.required<string>(); readonly options = input<readonly number[]>(defaultDurationSeconds);
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>(); readonly name = input('');
  readonly required = input(false, {transform: booleanAttribute});
  @Input('value') set boundValue(value: number | null) {this.writeValue(value);}
  protected readonly model = computed(() => durationPickerModel(this.options(), this.value(), this.locale()));
  protected edit(event: Event) {
    const raw = (event.currentTarget as HTMLSelectElement).value;
    if (!this.model().invalid && (raw === '' || this.model().items.some(item => String(item.seconds) === raw))) this.commit(raw === '' ? null : Number(raw));
  }
}
