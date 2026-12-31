/** Fold characters before normalizing whitespace. */
export function foldSearchCharacters(value: string): string {
  return value.normalize('NFKC').toLowerCase()
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک')
    .replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15))
    .replace(/[\u0640\u064b-\u065f\u0670\u061c\u200e\u200f]/g, '')
    .replace(/\u200c/g, ' ');
}

/** Fold common Persian and Arabic typing variants for local search. */
export function foldSearchText(value: unknown): string {
  return foldSearchCharacters(String(value ?? '')).replace(/\s+/g, ' ').trim();
}

/** Prepare the query once, including a space-free Persian match for omitted half-spaces. */
export function searchMatcher(query: string): (value: unknown) => boolean {
  const term = foldSearchText(query);
  if (!term) return () => true;
  const compact = /[\u0600-\u06ff]/u.test(term) ? term.replace(/ /g, '') : null;
  return value => {
    const text = foldSearchText(value);
    return text.includes(term) || (compact !== null && text.replace(/ /g, '').includes(compact));
  };
}
