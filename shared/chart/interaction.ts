import type {BaftChartPoint, buildChart} from './index';

export type ChartModel = ReturnType<typeof buildChart>;
export type ChartInput = 'over' | 'out' | 'focus' | 'blur' | 'click' | 'key';
interface PointState { hover?: string; focus?: string; selected?: string; tabStop?: string }
export interface ChartInteraction extends PointState { model: ChartModel }

export function chartInteraction(model: ChartModel, state: ChartInteraction | undefined, interactive: boolean, showTooltip: boolean): {
  selected?: string; active?: string; tabStop?: string; tooltip?: {x: number; y: number; point: BaftChartPoint};
} {
  const {hover, focus, selected, tabStop} = state?.model === model ? state : {};
  const pinned = interactive ? selected : undefined;
  const active = (showTooltip || interactive ? hover : undefined) ?? (interactive ? focus ?? pinned : undefined);
  return {selected: pinned, active, tabStop: interactive ? (tabStop && model.points.has(tabStop) ? tabStop : model.pointOrder[0]) : undefined,
    tooltip: showTooltip && active ? model.points.get(active) : undefined};
}

/** Find the next visible point without selecting it. Missing values are skipped. */
export function chartNavigationTarget(model: ChartModel, key: string, command: string, rtl = false): string | undefined {
  const point = model.points.get(key)?.point;
  if (!point) return;
  const {pointOrder, points} = model;
  if (command === 'Home') return pointOrder[0];
  if (command === 'End') return pointOrder.at(-1);
  const horizontal = command === 'ArrowLeft' ? -1 : command === 'ArrowRight' ? 1 : 0;
  const vertical = command === 'ArrowUp' ? -1 : command === 'ArrowDown' ? 1 : 0;
  if (!horizontal && !vertical) return;
  if (model.radial || model.horizontal) {
    const step = vertical || horizontal * (rtl && !model.radial ? -1 : 1);
    return pointOrder[pointOrder.indexOf(key) + step] ?? key;
  }
  const categoryStep = horizontal * (rtl ? -1 : 1);
  const seriesStep = vertical;
  let category = point.categoryIndex + categoryStep, series = point.seriesIndex + seriesStep;
  while (category >= 0 && category < model.rows.length && series >= 0 && series < model.columns.length) {
    const next = `${series}:${category}`;
    if (points.has(next)) return next;
    category += categoryStep;
    series += seriesStep;
  }
  return key;
}

export function handleChartInput(model: ChartModel, state: ChartInteraction | undefined,
  interactive: boolean, showTooltip: boolean, input: ChartInput, event: Event) {
  if (!interactive && !showTooltip) return;
  const key = (event.target as Element | null)?.closest?.('[data-chart-point]')?.getAttribute('data-chart-point');
  if (!key || !model.points.has(key)) return;
  const point = model.points.get(key)!.point;
  const current = state?.model === model ? state : {model};
  const update = (patch: PointState, activate = false) => ({state: {...current, ...patch}, point: activate ? point : undefined});
  if (input === 'over' || input === 'out') {
    const pointer = event as PointerEvent;
    const related = (pointer.relatedTarget as Element | null)?.closest?.('[data-chart-point]');
    if (pointer.pointerType !== 'touch' && related?.getAttribute('data-chart-point') !== key) {
      if (input === 'over') return update({hover: key});
      if (current.hover === key) return update({hover: undefined});
    }
    return;
  }
  if (!interactive) return;
  if (input === 'focus') return update({focus: key, tabStop: key, hover: undefined});
  if (input === 'blur') return update({focus: undefined});
  if (input === 'click') return update({tabStop: key, selected: current.selected === key ? undefined : key}, true);
  const keyboard = event as KeyboardEvent;
  if (keyboard.defaultPrevented || keyboard.isComposing || keyboard.keyCode === 229 ||
    keyboard.altKey || keyboard.ctrlKey || keyboard.metaKey || keyboard.shiftKey) return;
  const svg = (event.target as Element | null)?.closest?.('svg');
  const rtl = svg ? getComputedStyle(svg).direction === 'rtl' : false;
  const next = chartNavigationTarget(model, key, keyboard.key, rtl);
  if (next !== undefined) {
    keyboard.preventDefault();
    keyboard.stopPropagation();
    if (next !== key) svg?.querySelector<SVGElement>(`[data-chart-point="${next}"]`)?.focus();
    return;
  }
  if (keyboard.key === 'Escape' && (current.selected || current.hover || current.focus)) {
    keyboard.preventDefault();
    keyboard.stopPropagation();
    return update({hover: undefined, focus: undefined, selected: undefined});
  }
  if (keyboard.key === 'Enter' || keyboard.key === ' ') {
    keyboard.preventDefault();
    if (!keyboard.repeat) return update({focus: key, tabStop: key, selected: current.selected === key ? undefined : key}, true);
  }
}
