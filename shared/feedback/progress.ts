/** Null means native indeterminate progress: omit both value and max. */
export function normalizeProgress(value?: number | null, max = 1): {value: number; max: number} | null {
  if (value == null || !Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return null;
  return {value: Math.min(max, Math.max(0, value)), max};
}
