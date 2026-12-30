import {controlLocale} from './control-locale';

export interface BaftGanttTask {
  id: string;
  label: string;
  /** Inclusive Gregorian civil dates in YYYY-MM-DD form. */
  start: string;
  end: string;
  /** Optional completion percentage from 0 to 100. */
  progress?: number;
}

const day = 86_400_000;
function civilDay(value: string) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000-')) return NaN;
  const time = Date.parse(value + 'T00:00:00Z');
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? time / day : NaN;
}

/** Civil dates use UTC arithmetic so daylight-saving changes do not shift bars. */
export function ganttModel(tasks: readonly BaftGanttTask[] | null | undefined, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {empty: 'کاری برای نمایش وجود ندارد.', invalid: 'داده‌های برنامهٔ زمانی معتبر نیستند.', schedule: 'برنامهٔ زمانی',
      completed: 'انجام‌شده', planned: 'برنامه‌ریزی‌شده', to: 'تا', progress: 'پیشرفت'}
    : {empty: 'No tasks to display.', invalid: 'The schedule data is invalid.', schedule: 'Schedule',
      completed: 'Completed', planned: 'Scheduled', to: 'to', progress: 'Progress'};
  if (tasks == null || (Array.isArray(tasks) && !tasks.length)) return {text, error: text.empty};
  if (!Array.isArray(tasks)) return {text, error: text.invalid};
  const ids = new Set<string>();
  let first = Infinity, last = -Infinity;
  const parsed: {task: BaftGanttTask; start: number; end: number}[] = [];
  for (const task of tasks) {
    if (!task || typeof task.id !== 'string' || !task.id.trim() || ids.has(task.id) ||
      typeof task.label !== 'string' || !task.label.trim() ||
      (task.progress != null && (!Number.isFinite(task.progress) || task.progress < 0 || task.progress > 100))) return {text, error: text.invalid};
    const start = civilDay(task.start), end = civilDay(task.end);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return {text, error: text.invalid};
    ids.add(task.id); first = Math.min(first, start); last = Math.max(last, end);
    parsed.push({task, start, end});
  }
  const dates = new Intl.DateTimeFormat(format.resolvedOptions().locale, {timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric'});
  const percent = new Intl.NumberFormat(format.resolvedOptions().locale, {style: 'percent', maximumFractionDigits: 1});
  const displayDate = (n: number) => dates.format(new Date(n * day));
  const span = last - first + 1;
  return {text, error: null, first: new Date(first * day).toISOString().slice(0, 10), last: new Date(last * day).toISOString().slice(0, 10),
    firstLabel: displayDate(first), lastLabel: displayDate(last), hasProgress: parsed.some(({task}) => task.progress != null),
    rows: parsed.map(({task, start, end}) => ({id: task.id, label: task.label.trim(), start: task.start, end: task.end,
      startLabel: displayDate(start), endLabel: displayDate(end), offset: (start - first) / span * 100,
      width: (end - start + 1) / span * 100, progress: task.progress ?? null,
      progressLabel: task.progress == null ? null : percent.format(task.progress / 100)}))};
}
