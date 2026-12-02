export const tokenFamilies = [
  {id: 'color', label: 'رنگ'},
  {id: 'typography', label: 'تایپوگرافی'},
  {id: 'spacing', label: 'فاصله‌گذاری'},
  {id: 'size', label: 'اندازه'},
  {id: 'radius', label: 'گردی گوشه‌ها'},
  {id: 'shadow', label: 'سایه'},
  {id: 'motion', label: 'حرکت'},
  {id: 'focus', label: 'فوکوس'},
  {id: 'other', label: 'سایر'},
] as const;

export type TokenFamilyId = typeof tokenFamilies[number]['id'];

// Classify the custom-property name, not a value that varies by theme or palette.
export function tokenFamily(name: string): TokenFamilyId {
  if (!name.startsWith('--ui-')) return 'other';
  const key = name.slice('--ui-'.length);
  if (key === 'control-border' || /^(page|surface|text|border|primary|on-primary|info|success|warning|danger)(-|$)/.test(key)) return 'color';
  if (/^(font|line)-/.test(key)) return 'typography';
  if (key.startsWith('space-')) return 'spacing';
  if (/^(control-(compact|main|touch)|table-(row|header))$/.test(key)) return 'size';
  if (key.startsWith('radius-')) return 'radius';
  if (key.startsWith('shadow-')) return 'shadow';
  if (key === 'focus-width' || key === 'focus-offset') return 'focus';
  if (key.startsWith('motion-')) return 'motion';
  return 'other';
}
