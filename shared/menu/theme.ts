import {baftMenuIcons} from './icons';

export type BaftShellTheme = 'light' | 'dark';
export type BaftThemeMode = BaftShellTheme | 'system';
export type BaftThemeModeLabels = Readonly<Record<BaftThemeMode, string>>;

export const themeModes = ['light', 'dark', 'system'] as const;
export const defaultThemeModeLabels: BaftThemeModeLabels = {light: 'روشن', dark: 'تیره', system: 'مطابق سیستم'};
export const themeIcons = {light: baftMenuIcons.sun, dark: baftMenuIcons.moon, system: baftMenuIcons.display};
export const systemDarkQuery = '(prefers-color-scheme: dark)';
export const resolveTheme = (mode: BaftThemeMode, systemDark: boolean): BaftShellTheme =>
  mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;

export function listenForColorScheme(media: MediaQueryList | undefined, notify: () => void) {
  if (!media) return () => {};
  if (typeof media.addEventListener === 'function') {
    media.addEventListener('change', notify);
    return () => media.removeEventListener('change', notify);
  }
  media.addListener?.(notify);
  return () => media.removeListener?.(notify);
}
