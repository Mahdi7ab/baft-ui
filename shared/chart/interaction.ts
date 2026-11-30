import type {BaftChartPoint, buildChart} from './index';

export type ChartModel = ReturnType<typeof buildChart>;
export type ChartInput = 'over' | 'out' | 'focus' | 'blur' | 'click' | 'key';
interface PointState { hover?: string; focus?: string; selected?: string }
export interface ChartInteraction extends PointState { model: ChartModel }

export function chartInteraction(model: ChartModel, state: ChartInteraction | undefined, interactive: boolean, showTooltip: boolean): {
  selected?: string; active?: string; tooltip?: {x: number; y: number; point: BaftChartPoint};
} {
  const {hover, focus, selected} = state?.model === model ? state : {};
  const pinned = interactive ? selected : undefined;
  const active = (showTooltip || interactive ? hover : undefined) ?? (interactive ? focus ?? pinned : undefined);
  return {selected: pinned, active, tooltip: showTooltip && active ? model.points.get(active) : undefined};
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
  if (input === 'focus') return update({focus: key});
  if (input === 'blur') return update({focus: undefined});
  if (input === 'click') return update({selected: current.selected === key ? undefined : key}, true);
  const keyboard = event as KeyboardEvent;
  if (keyboard.key === 'Escape' && (current.selected || current.hover || current.focus)) {
    keyboard.preventDefault();
    keyboard.stopPropagation();
    return update({hover: undefined, focus: undefined, selected: undefined});
  }
  if (keyboard.key === 'Enter' || keyboard.key === ' ') {
    keyboard.preventDefault();
    if (!keyboard.repeat) return update({focus: key, selected: current.selected === key ? undefined : key}, true);
  }
}
