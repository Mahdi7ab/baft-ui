/** Avoid allocating unbounded placeholders for a caller-supplied row count. */
export function skeletonLines(lines: number): number[] {
  const count = Number.isFinite(lines) ? Math.max(1, Math.min(12, Math.trunc(lines))) : 3;
  return Array.from({length: count}, (_, i) => i);
}

export type BaftSkeletonVariant = 'text' | 'avatar' | 'media';

export function normalizeSkeletonVariant(value: unknown): BaftSkeletonVariant {
  return value === 'avatar' || value === 'media' ? value : 'text';
}

/** Text keeps the original unmarked root; shapes ignore the requested line count. */
export function skeletonPlaceholder(variant: unknown, lines: number) {
  const normalized = normalizeSkeletonVariant(variant);
  return {shape: normalized === 'text' ? null : normalized, rows: normalized === 'text' ? skeletonLines(lines) : [0]};
}
