import { afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, forwardRef, inject, Injector, signal, viewChild, type SimpleChanges } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';
import { optionText } from '../../shared/calendar';
import { validation } from '../../shared/calendar/composition';
import { dateEdges, dateMonthLength, dateMonthName, readDate, writeDate } from '../../shared/calendar/systems';
import { CalendarAccessor } from './calendar-accessor';

const DAY = 86_400_000;
const stamp = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const isoAt = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const today = () => {
  const now = new Date();
  return isoAt(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
};
const weekdays = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  fa: ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'],
};
const shortWeekdays = {en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], fa: ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش']};

@Component({
  selector: 'baft-date-picker', standalone: true, templateUrl: './date-picker.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {'(document:click)': 'dismissOutside($event)'},
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftDatePicker), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftDatePicker), multi: true },
  ],
})
export class BaftDatePicker extends CalendarAccessor {
  readonly kind = 'date';
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef, {optional: true});
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');
  private readonly daysTable = viewChild<ElementRef<HTMLTableElement>>('daysTable');
  protected readonly open = signal(false);
  protected readonly active = signal('');
  protected readonly panelId = `${this.errorId}-month`;
  protected readonly english = computed(() => this.locale() === 'en');
  protected readonly inactive = computed(() => this.disabled() || this.formDisabled());
  private readonly system = computed(() => this.bounds().calendar);
  private readonly weekStart = computed(() => this.system() === 'gregorian' ? 0 : 6);
  private readonly lower = computed(() => this.bounds().lo?.text ?? writeDate('jalali', ...dateEdges('jalali').first)!);
  private readonly upper = computed(() => this.bounds().hi?.text ?? writeDate('jalali', ...dateEdges('jalali').last)!);
  protected readonly selected = computed(() => {
    const [year, month, day] = this.parts();
    return year == null || month == null || day == null ? null : writeDate(this.system(), year, month, day);
  });
  protected readonly selectedText = computed(() => this.selected() ? this.fullDate(this.selected()!) : '');
  protected readonly month = computed(() => readDate(this.system(), this.active()) ?? readDate(this.system(), this.lower())!);
  private readonly first = computed(() => readDate(this.system(), this.lower())!);
  private readonly last = computed(() => readDate(this.system(), this.upper())!);
  protected readonly years = computed(() => Array.from({length: Math.max(0, this.last()[0] - this.first()[0] + 1)}, (_, n) => this.first()[0] + n));
  protected readonly months = computed(() => {
    const [year] = this.month();
    const first = year === this.first()[0] ? this.first()[1] : 1;
    const last = year === this.last()[0] ? this.last()[1] : 12;
    return Array.from({length: last - first + 1}, (_, n) => first + n);
  });
  protected readonly week = computed(() => Array.from({length: 7}, (_, i) => {
    const day = (this.weekStart() + i) % 7;
    const lang = this.english() ? 'en' : 'fa';
    return {name: weekdays[lang][day], short: shortWeekdays[lang][day]};
  }));
  protected readonly rows = computed(() => {
    const [year, month] = this.month();
    const length = dateMonthLength(this.system(), year, month);
    // The global supported window can begin or end inside a non-Jalali month.
    const anchor = Array.from({length}, (_, i) => writeDate(this.system(), year, month, i + 1));
    const index = anchor.findIndex(Boolean);
    const offset = (new Date(stamp(anchor[index]!) - index * DAY).getUTCDay() - this.weekStart() + 7) % 7;
    const cells = [...Array<null>(offset).fill(null), ...anchor.map((iso, i) => iso ? {
      iso, value: this.number(i + 1), name: this.fullDate(iso), disabled: iso < this.lower() || iso > this.upper(),
    } : null)];
    while (cells.length % 7) cells.push(null);
    return Array.from({length: cells.length / 7}, (_, n) => cells.slice(n * 7, n * 7 + 7));
  });

  protected number(n: number) { return optionText('date', 2, n, this.system(), this.locale()); }
  protected monthName(n: number) { return dateMonthName(this.system(), n, this.locale()); }
  private fullDate(iso: string) {
    const [year, month, day] = readDate(this.system(), iso)!;
    return this.english() ? `${this.monthName(month)} ${day}, ${year}` : `${this.number(day)} ${this.monthName(month)} ${this.number(year)}`;
  }
  private clamp(iso: string) { return iso < this.lower() ? this.lower() : iso > this.upper() ? this.upper() : iso; }
  protected toggle() {
    if (this.open()) { this.open.set(false); return; }
    if (this.inactive() || this.bounds().invalid) return;
    this.active.set(this.clamp(this.selected() ?? today()));
    this.open.set(true);
    this.focusDay();
  }
  protected dismissOutside(event: Event) {
    if (this.open() && !event.composedPath().includes(this.host?.nativeElement as HTMLElement)) this.open.set(false);
  }
  protected escape(event: Event) {
    if (!this.open()) return;
    event.preventDefault();
    event.stopPropagation();
    this.close();
  }
  private close() { this.trigger()?.nativeElement.focus(); this.open.set(false); }
  override ngOnChanges(changes: SimpleChanges) {
    super.ngOnChanges(changes);
    if (this.inactive()) this.open.set(false);
    if (this.open() && (changes['calendar'] || changes['min'] || changes['max'])) {
      this.active.set(this.clamp(this.active()));
      if (this.bounds().invalid) this.open.set(false);
    }
  }
  override writeValue(value: unknown) {
    super.writeValue(value);
    if (!this.open()) return;
    const table = this.daysTable()?.nativeElement;
    this.active.set(this.clamp(this.selected() ?? today()));
    if (table?.contains(table.ownerDocument.activeElement)) this.focusDay();
  }
  override setDisabledState(disabled: boolean) {
    super.setDisabledState(disabled);
    if (disabled) this.open.set(false);
  }
  protected choose(iso: string) {
    if (this.inactive() || validation(this.kind, iso, this.bounds())) return;
    this.commitValue(iso);
    this.close();
  }
  protected changePage(year: number, month: number) {
    const day = Math.min(this.month()[2], dateMonthLength(this.system(), year, month));
    const iso = writeDate(this.system(), year, month, day);
    this.active.set(iso ? this.clamp(iso) : year === this.first()[0] && month === this.first()[1] ? this.lower() : this.upper());
  }
  protected changeYear(year: number) {
    const month = Math.min(year === this.last()[0] ? this.last()[1] : 12,
      Math.max(year === this.first()[0] ? this.first()[1] : 1, this.month()[1]));
    this.changePage(year, month);
  }
  protected moveDay(event: KeyboardEvent) {
    const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
    const delta = ({ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: -7, ArrowDown: 7} as Record<string, number>)[event.key];
    if (delta === undefined) return;
    event.preventDefault();
    this.active.set(this.clamp(isoAt(stamp(this.active()) + delta * DAY)));
    this.focusDay();
  }
  private focusDay() { afterNextRender({write: () => this.daysTable()?.nativeElement.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus()}, {injector: this.injector}); }
}
