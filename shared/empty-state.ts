export interface BaftEmptyAction {label: string; href?: string}

export function emptyHeadingLevel(level: number | undefined) {
  return level === 2 || level === 4 || level === 5 || level === 6 ? level : 3;
}
