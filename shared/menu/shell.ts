import type {BaftMenuMode} from './types';
import {baftMenuIcons} from './icons';

export const narrowShellQuery = '(max-width: 48rem)';
export const nextMenuMode: Record<BaftMenuMode, BaftMenuMode> = {open: 'icons', icons: 'closed', closed: 'open'};
export const menuModeIcons = {open: baftMenuIcons.panel, icons: baftMenuIcons.rail, closed: baftMenuIcons.hide};
export const defaultNavigationModeLabels = {open: 'باز کردن منو', icons: 'نمایش فقط آیکن‌های منو', closed: 'بستن منو'};

export const themeIcons = {light: baftMenuIcons.sun, dark: baftMenuIcons.moon} as const;
