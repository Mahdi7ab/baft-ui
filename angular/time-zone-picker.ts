import {booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input, Input} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {BaftFieldAccessor} from './fields/accessor';
import {injectBaftId} from './utilities/id';
import {timeZonePickerModel} from '../shared/time-zone-picker';
export {supportedTimeZones} from '../shared/time-zone-picker';

@Component({selector: 'baft-time-zone-picker', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftTimeZonePickerComponent), multi: true}],
  template: `@let m = model(); <div class="bf-time-zone" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <label [for]="id">{{label()}}</label>
    @if (m.error !== null) {
      <select [id]="id" disabled [attr.aria-describedby]="id + '-error'"><option>{{m.text.placeholder}}</option></select>
      <p [id]="id + '-error'" role="status">{{m.error}}</p>
    } @else {
      <select [id]="id" [attr.name]="name() || null" dir="auto" [disabled]="inactive() || !m.groups.length" [required]="required()"
        [attr.aria-describedby]="described()" (change)="edit($event)">
        <option value="" [selected]="!m.selected">{{m.text.placeholder}}</option>
        @for (group of m.groups; track group.region) {<optgroup [label]="group.region">
          @for (item of group.items; track item.id) {<option [value]="item.id" [selected]="m.selected === item.id">{{item.label}}</option>}
        </optgroup>}
      </select>
      @if (!m.groups.length) {<p role="status">{{m.text.empty}}</p>}
      @if (m.reference) {<p [id]="id + '-reference'" class="bf-time-zone__hint">{{m.text.offsets}} <bdi>{{m.reference}}</bdi></p>}
      @if (m.unavailable) {<p [id]="id + '-warning'" role="status">{{m.text.unavailable}}</p>}
    }
  </div>`})
export class BaftTimeZonePickerComponent extends BaftFieldAccessor<string | null> {
  protected readonly empty = null;
  readonly label = input.required<string>(); readonly timeZones = input.required<readonly string[]>();
  readonly referenceTime = input<number>(); readonly name = input(''); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  readonly required = input(false, {transform: booleanAttribute});
  protected readonly id = injectBaftId('bf-time-zone-');
  @Input('value') set boundValue(value: string | null) {this.writeValue(value);}
  protected readonly model = computed(() => timeZonePickerModel(this.timeZones(), this.value(), this.locale(), this.referenceTime()));
  protected readonly described = computed(() => {
    const m = this.model();
    return m.error === null ? [m.reference && this.id + '-reference', m.unavailable && this.id + '-warning'].filter(Boolean).join(' ') || null : null;
  });
  protected edit(event: Event) {
    const m = this.model(), value = (event.currentTarget as HTMLSelectElement).value;
    if (m.error === null && (!value || m.groups.some(group => group.items.some(item => item.id === value)))) this.commit(value || null);
  }
}
