import { afterNextRender, Directive, computed, DestroyRef, ElementRef, inject, Injector, input, signal, viewChild, type SimpleChanges } from '@angular/core';
import { optionText, readValue, type Parts } from '../../shared/calendar';
import { edit, encode, options, validation } from '../../shared/calendar/composition';
import { shiftCalendarMonth } from '../../shared/calendar/navigation';
import { dateEdges, dateMonthLength, dateMonthName, readDate, writeDate } from '../../shared/calendar/systems';
import { CalendarAccessor } from './calendar-accessor';

export type BaftDatePickerPresentation = 'responsive' | 'dropdown' | 'modal' | 'inline';
type CalendarSurface = Exclude<BaftDatePickerPresentation, 'responsive'>;

type CalendarPeriod = 'month' | 'year';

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

@Directive({host: {'(document:click)': 'dismissOutside($event)'}})
export abstract class CalendarPicker extends CalendarAccessor {
  abstract override readonly kind: 'date' | 'time' | 'datetime';
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef, {optional: true});
  /** Responsive uses the modal at viewport widths up to 600 CSS px. */
  readonly presentation = input<BaftDatePickerPresentation>('responsive');
  private readonly dropdown = viewChild<ElementRef<HTMLElement>>('dropdown');
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private stopPositioning?: () => void;
  protected readonly surface = signal<CalendarSurface>('inline');
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');
  private readonly daysTable = viewChild<ElementRef<HTMLTableElement>>('daysTable');
  private pendingDayFocus: EventTarget | null = null;
  private readonly monthButton = viewChild<ElementRef<HTMLButtonElement>>('monthButton');
  private readonly yearButton = viewChild<ElementRef<HTMLButtonElement>>('yearButton');
  private readonly periodPicker = viewChild<ElementRef<HTMLElement>>('periodPicker');
  protected readonly period = signal<CalendarPeriod | null>(null);
  protected readonly periodFocus = signal(0);
  protected readonly open = signal(false);
  private readonly pending = signal<Parts>([]);
  protected get hasDate() { return this.kind !== 'time'; }
  protected get hasTime() { return this.kind !== 'date'; }
  protected readonly timeOffset = computed(() => this.kind === 'datetime' ? 3 : 0);
  protected readonly timeFields = computed(() => this.fields().slice(this.timeOffset()));
  protected readonly panelParts = computed(() => this.pending());
  protected readonly validDraft = computed(() => {
    const value = encode(this.kind, this.pending(), this.system());
    return value && !validation(this.kind, value, this.bounds()) ? value : null;
  });
  protected readonly active = signal('');
  protected get todayDate() { return today(); }
  protected readonly panelId = `${this.errorId}-month`;
  protected readonly english = computed(() => this.locale() === 'en');
  protected readonly inactive = computed(() => this.disabled() || this.formDisabled());
  private readonly system = computed(() => this.bounds().calendar);
  private readonly weekStart = computed(() => this.system() === 'gregorian' ? 0 : 6);
  private readonly lower = computed(() => this.bounds().lo?.text.slice(0, 10) ?? writeDate('jalali', ...dateEdges('jalali').first)!);
  private readonly upper = computed(() => this.bounds().hi?.text.slice(0, 10) ?? writeDate('jalali', ...dateEdges('jalali').last)!);
  private readonly selected = computed(() => this.dateOf(this.parts()));
  protected readonly calendarSelection = computed(() => this.kind === 'datetime' ? this.dateOf(this.pending()) : this.selected());
  private dateOf(parts: Parts) {
    const [year, month, day] = parts;
    return year == null || month == null || day == null ? null : writeDate(this.system(), year, month, day);
  }
  protected readonly selectedText = computed(() => {
    const parts = this.parts();
    const time = this.kind === 'date' ? null : encode('time', parts.slice(this.timeOffset()));
    const date = this.kind === 'time' ? null : this.selected();
    const timeText = typeof time === 'string' && !this.english() ? time.replace(/\d/g, digit => '۰۱۲۳۴۵۶۷۸۹'[+digit]) : time;
    return [date ? this.fullDate(date) : '', timeText].filter(Boolean).join(' · ');
  });
  protected readonly placeholder = computed(() => this.english()
    ? {date: 'Choose date', time: 'Choose time', datetime: 'Choose date and time'}[this.kind]
    : {date: 'انتخاب تاریخ', time: 'انتخاب ساعت', datetime: 'انتخاب تاریخ و ساعت'}[this.kind]);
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
    const short = shortWeekdays[lang][day];
    return {name: weekdays[lang][day], short, narrow: short[0]};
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

  constructor() { super(); inject(DestroyRef).onDestroy(() => this.stopPositioning?.()); }

  protected number(n: number) { return optionText('date', 2, n, this.system(), this.locale()); }
  protected monthName(n: number) { return dateMonthName(this.system(), n, this.locale()); }
  private fullDate(iso: string) {
    const [year, month, day] = readDate(this.system(), iso)!;
    return this.english() ? `${this.monthName(month)} ${day}, ${year}` : `${this.number(day)} ${this.monthName(month)} ${this.number(year)}`;
  }
  private clamp(iso: string) { return iso < this.lower() ? this.lower() : iso > this.upper() ? this.upper() : iso; }
  protected toggle() {
    if (this.open()) { this.close(); return; }
    if (this.inactive() || this.bounds().invalid) return;
    const trigger = this.trigger()?.nativeElement;
    const win = trigger?.ownerDocument.defaultView;
    if (!trigger || !win) return;
    const requested = this.presentation();
    const surface = requested === 'responsive'
      ? (win.matchMedia('(max-width: 600px)').matches ? 'modal' : 'dropdown') : requested;
    this.surface.set(surface === 'dropdown' && typeof trigger.showPopover !== 'function' ? 'inline' : surface);
    this.pending.set(this.parts());
    if (this.kind !== 'time') this.active.set(this.clamp(this.selected() ?? today()));
    this.open.set(true);
    afterNextRender(() => {
      if (!this.open()) return;
      const dropdown = this.dropdown()?.nativeElement;
      if (dropdown) {
        dropdown.showPopover();
        const position = (event?: Event) => {
          if (!event?.composedPath().includes(dropdown)) this.positionDropdown(trigger, dropdown, win);
        };
        position();
        if (!this.open()) return;
        win.addEventListener('resize', position);
        win.addEventListener('scroll', position, true);
        this.stopPositioning = () => {
          win.removeEventListener('resize', position);
          win.removeEventListener('scroll', position, true);
        };
      }
      this.dialog()?.nativeElement.showModal();
      this.focusInitialControl();
    }, {injector: this.injector});
  }
  private positionDropdown(trigger: HTMLElement, panel: HTMLElement, win: Window) {
    const gap = 8;
    const anchor = trigger.getBoundingClientRect();
    const {clientWidth: width, clientHeight: height} = trigger.ownerDocument.documentElement;
    if (anchor.bottom < 0 || anchor.top > height || anchor.right < 0 || anchor.left > width) {
      this.close(false);
      return;
    }
    const below = height - anchor.bottom - 2 * gap;
    const above = anchor.top - 2 * gap;
    const panelHeight = panel.scrollHeight + panel.offsetHeight - panel.clientHeight;
    const flip = panelHeight > below && above > below;
    panel.style.maxHeight = Math.max(0, flip ? above : below) + 'px';
    const idealLeft = win.getComputedStyle(trigger).direction === 'rtl' ? anchor.right - panel.offsetWidth : anchor.left;
    panel.style.left = Math.max(gap, Math.min(idealLeft, width - gap - panel.offsetWidth)) + 'px';
    panel.style.top = (flip ? Math.max(gap, anchor.top - gap - panel.offsetHeight) : Math.max(gap, anchor.bottom + gap)) + 'px';
  }
  protected dismissOutside(event: Event) {
    if (!this.open() || this.surface() === 'modal') return;
    const path = event.composedPath();
    if (this.host && !path.includes(this.host.nativeElement)) {
      const panel = this.dropdown()?.nativeElement;
      this.close(!!panel?.contains(panel.ownerDocument.activeElement));
    }
  }
  protected escape(event: Event) {
    const key = event as KeyboardEvent;
    if (!this.open() || event.defaultPrevented || key.isComposing || key.keyCode === 229 ||
      key.shiftKey || key.altKey || key.ctrlKey || key.metaKey) return;
    event.preventDefault();
    event.stopPropagation();
    if (this.period()) this.dismissPeriod();
    else this.close();
  }
  protected close(restoreFocus = true) {
    if (!this.open()) return;
    this.pendingDayFocus = null;
    this.open.set(false);
    this.period.set(null);
    this.stopPositioning?.();
    this.stopPositioning = undefined;
    const dropdown = this.dropdown()?.nativeElement;
    if (dropdown?.matches(':popover-open')) dropdown.hidePopover();
    this.dialog()?.nativeElement.close();
    if (restoreFocus) this.trigger()?.nativeElement.focus();
  }
  override ngOnChanges(changes: SimpleChanges) {
    super.ngOnChanges(changes);
    if (this.inactive()) this.close(false);
    else if (changes['presentation']) this.close();
    if (this.open() && (changes['calendar'] || changes['min'] || changes['max'])) {
      if (this.bounds().invalid) this.close(false);
      else {
        this.dismissPeriod(false);
        this.pending.set(this.parts());
        if (this.kind !== 'time') this.active.set(this.clamp(this.selected() ?? today()));
      }
    }
  }
  override writeValue(value: unknown) {
    super.writeValue(value);
    if (!this.open()) return;
    this.dismissPeriod(false);
    const table = this.daysTable()?.nativeElement;
    this.pending.set(this.parts());
    if (this.kind !== 'time') this.active.set(this.clamp(this.selected() ?? today()));
    if (table?.contains(table.ownerDocument.activeElement)) this.focusDay();
  }
  override setDisabledState(disabled: boolean) {
    super.setDisabledState(disabled);
    if (disabled) this.close(false);
  }
  protected choose(iso: string) {
    if (this.inactive() || this.bounds().invalid || iso < this.lower() || iso > this.upper()) return;
    if (this.kind === 'date') {
      this.commitValue(iso);
      this.close();
      return;
    }
    const next = [...readValue('date', iso, this.system()), ...this.pending().slice(3)];
    const timeFields = this.timeFields();
    for (let i = 0; i < timeFields.length; i++) {
      if (!options(this.kind, next, timeFields[i], this.bounds()).includes(next[i + 3]!)) {
        next.fill(null, i + 3);
        break;
      }
    }
    this.pending.set(next);
    this.active.set(iso);
  }
  protected editTime(index: number, control: HTMLSelectElement) {
    if (this.inactive()) return;
    const offset = this.timeOffset();
    if (!control.value) {
      this.pending.update(parts => parts.map((value, i) => i >= offset + index ? null : value));
      return;
    }
    const next = edit(this.kind, this.pending(), offset + index, control.value, this.bounds());
    this.pending.set(next);
    control.value = String(next[offset + index] ?? '');
  }
  protected apply() {
    const value = this.validDraft();
    if (this.inactive() || !value) return;
    this.commitValue(value);
    this.close();
  }
  protected clear() {
    if (!this.inactive() && this.canClear()) this.commitValue(null);
  }
  private focusInitialControl() {
    if (this.kind !== 'time') this.focusActiveDay();
    else (this.dropdown()?.nativeElement ?? this.dialog()?.nativeElement ?? this.host?.nativeElement)
      ?.querySelector<HTMLSelectElement>('.bf-calendar-time-fields select')?.focus({preventScroll: true});
  }
  protected togglePeriod(period: CalendarPeriod) {
    if (this.period() === period) { this.dismissPeriod(); return; }
    this.periodButton(period)?.focus({preventScroll: true});
    this.periodFocus.set(this.month()[period === 'year' ? 0 : 1]);
    this.period.set(period);
    this.afterPeriodRender(() => { if (this.period() === period) this.focusPeriodOption(); });
  }
  protected selectPeriod(value: number) {
    if (this.period() === 'year') this.changeYear(value);
    else if (this.period() === 'month') this.changePage(this.month()[0], value);
    this.dismissPeriod();
  }
  protected movePeriod(event: KeyboardEvent) {
    const period = this.period();
    if (!period || event.defaultPrevented || event.isComposing || event.keyCode === 229 ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const options = period === 'year' ? this.years() : this.months();
    const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
    const delta = ({ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: -3, ArrowDown: 3} as Record<string, number>)[event.key];
    const current = options.indexOf(this.periodFocus());
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1
      : delta === undefined ? undefined : Math.max(0, Math.min(options.length - 1, current + delta));
    if (next === undefined) return;
    event.preventDefault();
    this.periodFocus.set(options[next]);
    this.focusPeriodOption();
  }
  private periodButton(period: CalendarPeriod) {
    return (period === 'month' ? this.monthButton() : this.yearButton())?.nativeElement;
  }
  private dismissPeriod(restoreFocus = true) {
    const period = this.period();
    if (!period) return;
    const picker = this.periodPicker()?.nativeElement;
    if (restoreFocus || picker?.contains(picker.ownerDocument.activeElement)) {
      this.periodButton(period)?.focus({preventScroll: true});
    }
    this.period.set(null);
    this.afterPeriodRender();
  }
  private afterPeriodRender(focus?: () => void) {
    afterNextRender(() => {
      const dropdown = this.dropdown()?.nativeElement;
      const trigger = this.trigger()?.nativeElement;
      const win = trigger?.ownerDocument.defaultView;
      if (dropdown && trigger && win && this.open()) this.positionDropdown(trigger, dropdown, win);
      if (this.open()) focus?.();
    }, {injector: this.injector});
  }
  private focusPeriodOption() {
    const list = this.periodPicker()?.nativeElement;
    const option = list?.querySelector<HTMLButtonElement>('button[data-period="' + this.periodFocus() + '"]');
    if (!list || !option) return;
    option.focus({preventScroll: true});
    this.revealFocusedControl(option, list);
    const panel = this.dropdown()?.nativeElement ?? this.dialog()?.nativeElement;
    if (panel) this.revealFocusedControl(option, panel);
  }
  private changePage(year: number, month: number) {
    const day = Math.min(this.month()[2], dateMonthLength(this.system(), year, month));
    const iso = writeDate(this.system(), year, month, day);
    this.active.set(iso ? this.clamp(iso) : year === this.first()[0] && month === this.first()[1] ? this.lower() : this.upper());
  }
  private changeYear(year: number) {
    const month = Math.min(year === this.last()[0] ? this.last()[1] : 12,
      Math.max(year === this.first()[0] ? this.first()[1] : 1, this.month()[1]));
    this.changePage(year, month);
  }
  protected moveDay(event: KeyboardEvent) {
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return;
    if (this.pendingDayFocus === event.target && this.pendingDayFocus && !event.shiftKey && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault(); this.choose(this.active()); return;
    }
    const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
    const delta = ({ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: -7, ArrowDown: 7} as Record<string, number>)[event.key];
    const active = this.active();
    let next: string | null;
    if (event.key === 'PageUp' || event.key === 'PageDown') {
      next = shiftCalendarMonth(this.system(), active, (event.key === 'PageUp' ? -1 : 1) * (event.shiftKey ? 12 : 1));
    } else {
      if (event.shiftKey) return;
      const offset = (new Date(stamp(active)).getUTCDay() - this.weekStart() + 7) % 7;
      const days = event.key === 'Home' ? -offset : event.key === 'End' ? 6 - offset : delta;
      if (days === undefined) return;
      next = isoAt(stamp(active) + days * DAY);
    }
    event.preventDefault();
    if (next) {
      const date = this.clamp(next);
      if (date !== active) this.pendingDayFocus = event.target;
      this.active.set(date);
    }
    this.focusDay(event.target);
  }
  private focusActiveDay() {
    const day = this.daysTable()?.nativeElement.querySelector<HTMLButtonElement>('button[tabindex="0"]');
    day?.focus({preventScroll: true});
    const panel = this.dropdown()?.nativeElement ?? this.dialog()?.nativeElement;
    if (day && panel) this.revealFocusedControl(day, panel);
  }
  private revealFocusedControl(control: HTMLElement, panel: HTMLElement) {
    const rect = control.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();
    if (rect.bottom > panelRect.bottom - 4) panel.scrollTop += rect.bottom - panelRect.bottom + 4;
    else if (rect.top < panelRect.top + 4) panel.scrollTop -= panelRect.top + 4 - rect.top;
  }
  private focusDay(origin?: EventTarget | null) {
    afterNextRender(() => {
      const table = this.daysTable()?.nativeElement, focused = table?.ownerDocument.activeElement;
      if (!origin || focused === origin || focused === table?.ownerDocument.body) this.focusActiveDay();
      if (!origin || this.pendingDayFocus === origin) this.pendingDayFocus = null;
    }, {injector: this.injector});
  }
}
