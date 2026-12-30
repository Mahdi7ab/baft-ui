import {ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {checklistChange, checklistModel, type BaftChecklistItem} from '../shared/checklist';
export type {BaftChecklistItem} from '../shared/checklist';

@Component({selector: 'baft-checklist', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <fieldset class="bf-checklist" [attr.lang]="locale()" [attr.dir]="dir() || null" [disabled]="disabled()">
    <legend>{{label()}}</legend>
    @if (m.error) {<p>{{m.error}}</p>} @else if (!m.total) {<p>{{m.text.empty}}</p>} @else {
      <p class="bf-checklist__progress" aria-live="polite">{{m.progress}}</p>
      @if (selectAll()) {<label class="bf-checklist__all"><input type="checkbox" [checked]="m.allChecked"
        [indeterminate]="m.mixed" [disabled]="!m.canSelectAll" (change)="change($event)"/>{{m.text.all}}</label>}
      <ul>@for (item of m.items; track item.id) {<li [attr.data-checked]="item.checked || null">
        <label><input type="checkbox" [checked]="item.checked" [disabled]="!!item.disabled" (change)="change($event, item.id)"/>
          <span>{{item.label}}@if (item.description) {<small>{{item.description}}</small>}</span></label>
      </li>}</ul>
    }
  </fieldset>`})
export class BaftChecklistComponent {
  readonly label = input.required<string>(); readonly items = input.required<readonly BaftChecklistItem[]>();
  readonly checkedIds = input.required<readonly string[]>(); readonly checkedIdsChange = output<string[]>();
  readonly selectAll = input(true); readonly disabled = input(false); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => checklistModel(this.items(), this.checkedIds(), this.locale()));
  protected change(event: Event, id?: string) {
    if (this.disabled()) return;
    const m = this.model(), el = event.target as HTMLInputElement;
    if (m.error) return;
    el.checked = id === undefined ? m.allChecked : !!m.items.find(item => item.id === id)?.checked;
    if (id === undefined) el.indeterminate = m.mixed;
    const next = checklistChange(this.items(), this.checkedIds(), id);
    if (next) this.checkedIdsChange.emit(next);
  }
}
