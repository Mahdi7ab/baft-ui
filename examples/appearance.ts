import type {BaftThemeMode} from '../react/shell';
import {normalizePalette, type Palette} from './palettes';

export interface AppearancePreferences {
  theme: BaftThemeMode;
  palette: Palette;
  direction: 'rtl' | 'ltr';
  font: 'vazir' | 'system';
  textSize: 'standard' | 'large' | 'extra-large';
  density: 'standard' | 'compact';
}

export const defaultAppearance: Readonly<AppearancePreferences> = {
  theme: 'dark', palette: 'blue', direction: 'rtl', font: 'vazir', textSize: 'standard', density: 'standard',
};

const storageKeys = {
  theme: 'baft.workbench.theme',
  palette: 'baft.workbench.palette', // Keep the key used before the other preferences were saved.
  direction: 'baft.workbench.direction',
  font: 'baft.workbench.font',
  textSize: 'baft.workbench.text-size',
  density: 'baft.workbench.density',
} as const satisfies Record<keyof AppearancePreferences, string>;

export const normalizeTheme = (value: unknown) => value === 'light' || value === 'system' ? value : defaultAppearance.theme;
export const normalizeDirection = (value: unknown) => value === 'ltr' || value === 'rtl' ? value : defaultAppearance.direction;
export const normalizeFont = (value: unknown) => value === 'system' ? value : defaultAppearance.font;
export const normalizeTextSize = (value: unknown) => value === 'large' || value === 'extra-large' ? value : defaultAppearance.textSize;
export const normalizeDensity = (value: unknown) => value === 'compact' ? value : defaultAppearance.density;

export function hasSavedDirection() {
  try { return localStorage.getItem(storageKeys.direction) !== null; }
  catch { return false; }
}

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
    textSize: normalizeTextSize(read('textSize')),
    density: normalizeDensity(read('density')),
  };
}

export function saveAppearancePreference<K extends keyof AppearancePreferences>(
  key: K, value: AppearancePreferences[K], storage?: Pick<Storage, 'setItem'>,
) {
  try { (storage ?? window.localStorage).setItem(storageKeys[key], value); }
  catch { /* The selected setting remains active for this visit. */ }
}

export function resetAppearance(storage?: Pick<Storage, 'removeItem'>) {
  for (const key of Object.values(storageKeys)) {
    try { (storage ?? window.localStorage).removeItem(key); }
    catch { /* Defaults still apply for this visit. */ }
  }
  return defaultAppearance;
}
