export function splitBounds(min = 20, max = 80) {
  const low = Number.isFinite(min) ? Math.min(100, Math.max(0, min)) : 20;
  const high = Number.isFinite(max) ? Math.min(100, Math.max(low, max)) : Math.max(low, 80);
  return {min: low, max: high};
}

export function splitValue(value: number, min: number, max: number) {
  const bounds = splitBounds(min, max);
  const clamped = Math.min(bounds.max, Math.max(bounds.min, Number.isFinite(value) ? value : 50));
  return Math.min(bounds.max, Math.max(bounds.min, Math.round(clamped * 10) / 10));
}

export function splitKeyValue(value: number, key: string, min: number, max: number, rtl: boolean, shift: boolean): number | undefined {
  const step = shift ? 10 : 2;
  if (key === 'Home') return splitValue(min, min, max);
  if (key === 'End') return splitValue(max, min, max);
  if (key === 'ArrowRight') return splitValue(value + (rtl ? -step : step), min, max);
  if (key === 'ArrowLeft') return splitValue(value + (rtl ? step : -step), min, max);
  return undefined;
}

/** Shift changes the resize step. Other shortcuts and composition belong to the host. */
export function splitKeyboardValue(value: number, event: KeyboardEvent, min: number, max: number, rtl: boolean) {
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return;
  return splitKeyValue(value, event.key, min, max, rtl, event.shiftKey);
}

export function splitPointerValue(root: HTMLElement, clientX: number, min: number, max: number) {
  const rect = root.getBoundingClientRect();
  if (!rect.width) return splitValue(50, min, max);
  const offset = getComputedStyle(root).direction === 'rtl' ? rect.right - clientX : clientX - rect.left;
  const handle = root.querySelector('.bf-split-handle')?.getBoundingClientRect().width ?? 0;
  return splitValue((offset - handle / 2) / Math.max(1, rect.width - handle) * 100, min, max);
}
