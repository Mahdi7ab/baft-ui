/** Avoid allocating unbounded placeholders for a caller-supplied row count. */
export function skeletonLines(lines: number): number[] {
  const count = Number.isFinite(lines) ? Math.max(1, Math.min(12, Math.trunc(lines))) : 3;
  return Array.from({length: count}, (_, i) => i);
}
