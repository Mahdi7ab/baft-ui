export const palettes = {blue: 'آبی', jade: 'یشمی', plum: 'آلویی', clay: 'سفالی'} as const;
export type Palette = keyof typeof palettes;
export const normalizePalette = (value: unknown): Palette =>
  typeof value === 'string' && Object.hasOwn(palettes, value) ? value as Palette : 'blue';

const key = 'baft.workbench.palette';
export function readPalette(): Palette {
  try { return normalizePalette(window.localStorage.getItem(key)); } catch { return 'blue'; }
}
export function savePalette(value: Palette) {
  try { window.localStorage.setItem(key, value); } catch { /* In-memory selection still works. */ }
}
