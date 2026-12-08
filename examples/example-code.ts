/** Localize authored example copy without cascading replacements or changing framework APIs. */
export function exampleCode(code: string, translations: Readonly<Record<string, string>>): string {
  const phrases = Object.keys(translations).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!phrases.length) return code;
  const pattern = phrases.map(phrase => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return code.replace(new RegExp(pattern, 'gu'), phrase => translations[phrase]);
}
