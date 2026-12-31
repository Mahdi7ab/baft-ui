import {ChangeDetectionStrategy, Component, computed, ElementRef, input, output, viewChild} from '@angular/core';
import {controlLocale} from '../shared/control-locale';
import {injectBaftId} from './utilities/id';
import {addFilterRule, filterBuilderModel, focusFilterRule, updateFilterRule, type BaftFilterExpression,
  type BaftFilterField, type BaftFilterOperator, type BaftFilterRule} from '../shared/filter-builder';
export type {BaftFilterExpression, BaftFilterField, BaftFilterRule, BaftFilterOperator, BaftFilterFieldType} from '../shared/filter-builder';

@Component({selector: 'baft-filter-builder', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  @let m = model(); <section #root class="bf-filter-builder" [attr.lang]="locale()" [attr.dir]="dir() || null" [attr.aria-label]="label()">
    <strong class="bf-filter-builder__title">{{label()}}</strong>
    @if (m.error !== null) {<p role="status">{{m.error}}</p>} @else {
      <label class="bf-filter-builder__match">{{m.text.match}}<select [value]="value().match"
        (change)="match($any($event.target).value)">
        <option value="all">{{m.text.all}}</option><option value="any">{{m.text.any}}</option>
      </select></label>
      @if (!m.rules.length) {<p>{{m.text.empty}}</p>}
      @for (item of m.rules; track item.rule.id; let i = $index) {
        <fieldset [attr.data-filter-rule]="item.rule.id"><legend>{{m.text.condition}} {{number(i + 1)}}</legend>
          <div class="bf-filter-builder__row">
            <label>{{m.text.field}}<select [value]="item.rule.field" (change)="update(item.rule.id, {field: $any($event.target).value})">
              @for (f of fields(); track f.id) {<option [value]="f.id">{{f.label}}</option>}</select></label>
            <label>{{m.text.operator}}<select [value]="item.rule.operator" (change)="operator(item.rule.id, $any($event.target).value)">
              @for (op of item.operators; track op) {<option [value]="op">{{m.text.operators[op]}}</option>}</select></label>
            @if (item.needsValue) {
              <label>{{m.text.value}}
                @if (item.field.type === 'choice') {
                  <select [value]="item.rule.value" [attr.aria-invalid]="!item.valid" [attr.aria-describedby]="!item.valid ? id + '-error-' + i : null"
                    (change)="update(item.rule.id, {value: $any($event.target).value})">
                    <option value="">{{m.text.choose}}</option>
                    @for (o of item.field.options; track o.value) {<option [value]="o.value">{{o.label}}</option>}
                  </select>
                } @else {
                  <input [type]="item.field.type === 'number' ? 'text' : item.field.type" [attr.inputmode]="item.field.type === 'number' ? 'decimal' : null"
                    [value]="item.rule.value" [attr.aria-invalid]="!item.valid" [attr.aria-describedby]="!item.valid ? id + '-error-' + i : null"
                    (input)="update(item.rule.id, {value: $any($event.target).value})"/>
                }
              </label>
            }
            <button type="button" class="bf-filter-builder__remove" [attr.aria-label]="m.text.remove + ' ' + number(i + 1)"
              (click)="remove(item.rule.id)">{{m.text.remove}}</button>
          </div>
          @if (!item.valid) {<small [id]="id + '-error-' + i" class="bf-filter-builder__error">{{m.text.required}}</small>}
        </fieldset>
      }
      <footer><button type="button" data-filter-add (click)="add()">{{m.text.add}}</button>
        <button type="button" [disabled]="!value().rules.length" (click)="clear()">{{m.text.clear}}</button>
        <button type="button" class="bf-filter-builder__apply" [disabled]="!m.valid" (click)="apply.emit(value())">{{m.text.apply}}</button>
      </footer>
    }
  </section>`})
export class BaftFilterBuilderComponent {
  protected readonly id = injectBaftId('bf-filter-');
  readonly label = input.required<string>(); readonly fields = input.required<readonly BaftFilterField[]>();
  readonly value = input.required<BaftFilterExpression>(); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  readonly valueChange = output<BaftFilterExpression>(); readonly apply = output<BaftFilterExpression>();
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  protected readonly model = computed(() => filterBuilderModel(this.fields(), this.value(), this.locale()));
  private readonly format = computed(() => controlLocale(this.locale()).format);
  protected number(n: number) {return this.format().format(n);}
  protected match(match: 'all' | 'any') {this.valueChange.emit({...this.value(), match});}
  protected update(id: string, patch: Partial<Pick<BaftFilterRule, 'field' | 'operator' | 'value'>>) {
    this.valueChange.emit(updateFilterRule(this.value(), this.fields(), id, patch));
  }
  protected operator(id: string, operator: BaftFilterOperator) {this.update(id, {operator});}
  protected add() {
    const next = addFilterRule(this.value(), this.fields()[0]);
    focusFilterRule(this.root().nativeElement, next.rules.at(-1)?.id); this.valueChange.emit(next);
  }
  protected remove(id: string) {
    const value = this.value(), index = value.rules.findIndex(r => r.id === id), rules = value.rules.filter(r => r.id !== id);
    focusFilterRule(this.root().nativeElement, (rules[index] ?? rules[index - 1])?.id); this.valueChange.emit({...value, rules});
  }
  protected clear() {focusFilterRule(this.root().nativeElement); this.valueChange.emit({...this.value(), rules: []});}
}
