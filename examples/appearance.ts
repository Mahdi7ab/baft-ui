import type {BaftShellTheme} from '../react/shell';
import {normalizePalette, type Palette} from './palettes';

export interface AppearancePreferences {
  theme: BaftShellTheme;
  palette: Palette;
  direction: 'rtl' | 'ltr';
  font: 'vazir' | 'system';
}

const storageKeys = {
  theme: 'baft.workbench.theme',
  palette: 'baft.workbench.palette', // Keep the key used before the other preferences were saved.
  direction: 'baft.workbench.direction',
  font: 'baft.workbench.font',
} as const satisfies Record<keyof AppearancePreferences, string>;

export const normalizeTheme = (value: unknown) => value === 'light' ? 'light' : 'dark';
export const normalizeDirection = (value: unknown) => value === 'ltr' ? 'ltr' : 'rtl';
export const normalizeFont = (value: unknown) => value === 'system' ? 'system' : 'vazir';

export function readAppearance(storage?: Pick<Storage, 'getItem'>): AppearancePreferences {
  const read = (key: keyof AppearancePreferences) => {
    try { return (storage ?? window.localStorage).getItem(storageKeys[key]); }
    catch { return null; }
  };
  return {
    theme: normalizeTheme(read('theme')),
    palette: normalizePalette(read('palette')),
    direction: normalizeDirection(read('direction')),
    font: normalizeFont(read('font')),
  };
}

export function saveAppearancePreference<K extends keyof AppearancePreferences>(
  key: K, value: AppearancePreferences[K], storage?: Pick<Storage, 'setItem'>,
) {
  try { (storage ?? window.localStorage).setItem(storageKeys[key], value); }
  catch { /* The selected setting remains active for this visit. */ }
}
