export interface BaftShellLink { label: string; href: string }
export interface BaftShellGroup { label: string; links: readonly BaftShellLink[] }
export type BaftShellTheme = 'light' | 'dark';
