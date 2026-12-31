import {afterNextRender, booleanAttribute, ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, forwardRef, inject, Injector, input, linkedSignal, output, signal, viewChild, type ElementRef, type OnChanges, type SimpleChanges} from '@angular/core';
import {NG_VALIDATORS, NG_VALUE_ACCESSOR, type AbstractControl, type ControlValueAccessor, type ValidationErrors, type Validator} from '@angular/forms';
import {limits, pickerClearLabel, validation} from '../../shared/calendar/composition';
import {dateCalendarState, dateCalendarTitle} from '../../shared/calendar/date-calendar';
import {calendarGrid, changeCalendarPage, clampDate, localToday, moveCalendarDate} from '../../shared/calendar/grid';
import {dateMonthName, readDate, type BaftCalendar, type BaftCalendarLocale} from '../../shared/calendar/systems';
import {optionText} from '../../shared/calendar';

let nextCalendarId = 0;

@Component({selector: 'baft-date-calendar', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftDateCalendarComponent), multi: true},
    {provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftDateCalendarComponent), multi: true},
  ],
  template: `<fieldset class="bf-calendar bf-date-calendar" [disabled]="inactive()" [attr.lang]="locale()"
    [attr.aria-invalid]="state().message ? 'true' : null" [attr.aria-describedby]="state().message ? errorId : null" (focusout)="leave($event)">
    <legend>{{label() || title()}}</legend>
    @if (!state().invalidBounds) {
      @let g = grid();
      <div class="bf-calendar-disclosure"><div class="bf-date-picker__panel bf-date-calendar__panel">
        <div class="bf-calendar-grid__period">
          <select [attr.aria-label]="english() ? 'Month' : 'ماه'" [disabled]="inactive()" (change)="page(g.year, +month.value)" #month>
            @for (m of months(); track m) {<option [value]="m" [selected]="m === g.month">{{monthName(m)}}</option>}
          </select>
          <select [attr.aria-label]="english() ? 'Year' : 'سال'" [disabled]="inactive()" (change)="pageYear(+year.value)" #year>
            @for (y of years(); track y) {<option [value]="y" [selected]="y === g.year">{{number(y)}}</option>}
          </select>
        </div>
        <table #days class="bf-date-picker__days" [attr.aria-label]="monthName(g.month) + ' ' + number(g.year)"
          [attr.aria-describedby]="helpId" (keydown)="move($event)">
          <thead><tr>@for (day of g.weekdays; track day.name) {<th scope="col" [attr.aria-label]="day.name">{{day.short}}</th>}</tr></thead>
          <tbody>@for (row of g.rows; track $index) {<tr>@for (day of row; track $index) {<td>
            @if (day) {<button type="button" [tabIndex]="day.iso === current() ? 0 : -1" [disabled]="inactive() || day.disabled"
              [attr.aria-label]="day.label" [attr.aria-pressed]="day.iso === selected()" [attr.aria-current]="day.iso === today ? 'date' : null"
              (click)="choose(day.iso)">{{day.number}}</button>}
          </td>}</tr>}</tbody>
        </table>
        <p class="bf-calendar-grid__help" [id]="helpId">{{english() ? 'Use arrow keys to move between days.' : 'برای جابه‌جایی بین روزها از کلیدهای جهت‌نما استفاده کنید.'}}</p>
      </div></div>
    }
    @if (clearable()) {<button type="button" class="bf-calendar-clear" [attr.aria-disabled]="!model() ? 'true' : null" (click)="choose(null)">{{clearLabel()}}</button>}
    @if (state().message; as message) {<p class="bf-calendar-error" [id]="errorId" role="status">{{message}}</p>}
    @if (name()) {<input type="hidden" [name]="name()" [value]="selected() || ''" [disabled]="inactive()"/>}
  </fieldset>`})
export class BaftDateCalendarComponent implements ControlValueAccessor, Validator, OnChanges {
  readonly value = input<string | null>(null);
  readonly valueChange = output<string | null>();
  readonly label = input('');
  readonly calendar = input<BaftCalendar>('jalali');
  readonly locale = input<BaftCalendarLocale>('fa');
  readonly min = input<string>();
  readonly max = input<string>();
  readonly disabled = input(false, {transform: booleanAttribute});
  readonly clearable = input(false, {transform: booleanAttribute});
  readonly name = input('');
  private readonly formValue = signal<string | null | undefined>(undefined);
  private readonly formDisabled = signal(false);
  private readonly injector = inject(Injector);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly days = viewChild<ElementRef<HTMLTableElement>>('days');
  private pendingDayFocus: EventTarget | null = null;
  private change: (value: string | null) => void = () => {};
  private touch = () => {};
  private validatorChange = () => {};
  protected readonly errorId = `baft-date-calendar-${nextCalendarId++}`;
  protected readonly helpId = `${this.errorId}-help`;
  protected get today() { return localToday(); }
  protected readonly model = computed(() => this.formValue() === undefined ? this.value() : this.formValue());
  protected readonly inactive = computed(() => this.disabled() || this.formDisabled());
  protected readonly english = computed(() => this.locale() === 'en');
  protected readonly title = computed(() => dateCalendarTitle(this.locale()));
  protected readonly clearLabel = computed(() => pickerClearLabel('date', this.locale()));
  protected readonly state = computed(() => dateCalendarState(this.model(), this.min(), this.max(), this.calendar(), this.locale()));
  protected readonly selected = computed(() => this.state().selected);
  private readonly active = linkedSignal(() => this.selected() ?? this.today);
  protected readonly current = computed(() => clampDate(this.active(), this.state().min, this.state().max));
  protected readonly grid = computed(() => calendarGrid(this.state().calendar, this.current(), this.state().min, this.state().max, this.locale()));
  protected readonly first = computed(() => readDate(this.state().calendar, this.state().min)!);
  protected readonly last = computed(() => readDate(this.state().calendar, this.state().max)!);
  protected readonly years = computed(() => Array.from({length: this.last()[0] - this.first()[0] + 1}, (_, i) => this.first()[0] + i));
  protected readonly months = computed(() => {
    const year = this.grid().year, start = year === this.first()[0] ? this.first()[1] : 1;
    const end = year === this.last()[0] ? this.last()[1] : 12;
    return Array.from({length: end - start + 1}, (_, i) => start + i);
  });
  protected monthName(month: number) {return dateMonthName(this.state().calendar, month, this.locale());}
  protected number(value: number) {return optionText('date', 2, value, this.state().calendar, this.locale());}
  protected page(year: number, month: number) {
    if (this.inactive()) return;
    this.pendingDayFocus = null;
    this.active.set(changeCalendarPage(this.state().calendar, this.current(), year, month, this.state().min, this.state().max));
    // Update the day buttons before focus can move from the period selectors into the grid.
    this.changeDetector.detectChanges();
  }
  protected pageYear(year: number) {
    const first = year === this.first()[0] ? this.first()[1] : 1, last = year === this.last()[0] ? this.last()[1] : 12;
    this.page(year, Math.min(last, Math.max(first, this.grid().month)));
  }
  protected move(event: KeyboardEvent) {
    if (this.inactive() || event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return;
    // Navigation can precede the render that moves focus to the new day.
    if (this.pendingDayFocus === event.target && this.pendingDayFocus && !event.shiftKey && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault(); this.choose(this.current()); return;
    }
    // Otherwise the focused day button handles Enter and Space natively.
    const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
    const next = moveCalendarDate(this.state().calendar, this.current(), event.key, event.shiftKey, rtl, this.state().min, this.state().max);
    if (!next) return;
    event.preventDefault();
    if (next === this.current()) return;
    const origin = event.target;
    this.pendingDayFocus = origin;
    this.active.set(next);
    afterNextRender(() => {
      const table = this.days()?.nativeElement;
      const focused = table?.ownerDocument.activeElement;
      if (this.pendingDayFocus === origin && table && (focused === origin || focused === table.ownerDocument.body)) {
        table.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus({preventScroll: true});
      }
      if (this.pendingDayFocus === origin) this.pendingDayFocus = null;
    }, {injector: this.injector});
  }
  protected choose(date: string | null) {
    if (this.inactive() || this.state().invalidBounds) return;
    if (date) this.active.set(date);
    if (date === this.model()) return;
    if (this.formValue() !== undefined) this.formValue.set(date);
    this.change(date); this.valueChange.emit(date);
  }
  protected leave(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) this.touch();
  }
  writeValue(value: string | null) {this.formValue.set(value ?? null);}
  registerOnChange(fn: (value: string | null) => void) {this.change = fn;}
  registerOnTouched(fn: () => void) {this.touch = fn;}
  setDisabledState(disabled: boolean) {this.formDisabled.set(disabled);}
  validate(control: AbstractControl): ValidationErrors | null {return validation('date', control.value, limits('date', this.min(), this.max(), this.calendar()));}
  registerOnValidatorChange(fn: () => void) {this.validatorChange = fn;}
  ngOnChanges(changes: SimpleChanges) {if (changes['min'] || changes['max'] || changes['calendar']) this.validatorChange();}
}
