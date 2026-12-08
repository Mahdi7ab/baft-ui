export const palettes = {blue: 'آبی', jade: 'یشمی', plum: 'آلویی', clay: 'سفالی', drive: 'دِرایو'} as const;
export type Palette = keyof typeof palettes;
export const normalizePalette = (value: unknown): Palette =>
  typeof value === 'string' && Object.hasOwn(palettes, value) ? value as Palette : 'blue';
