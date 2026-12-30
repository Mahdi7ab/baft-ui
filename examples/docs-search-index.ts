import {normalizeText} from '../grid/core';
import {componentCatalog, type CatalogComponent} from './component-catalog';

function searchKey(text: string): string {
  // Ignore tatweel, vowel marks and separators, including Persian half-spaces.
  return normalizeText(text.normalize('NFKC')).replace(/[^\p{Letter}\p{Number}]|\u0640/gu, '');
}

const index = componentCatalog.map(component => ({
  component,
  primary: [component.nameFa, component.nameEn, component.id, component.reactExport, component.angularExport ?? ''].map(searchKey),
  aliases: component.aliases.map(searchKey),
}));

export function searchDocs(query: string): CatalogComponent[] {
  const term = searchKey(query);
  if (!term) return [];
  // Prefer a component's own name over an equally matching alias.
  return index.flatMap(({component, primary, aliases}) => {
    const rank = primary.includes(term) ? 0 : aliases.includes(term) ? 1
      : primary.some(key => key.startsWith(term)) ? 2 : aliases.some(key => key.startsWith(term)) ? 3
      : primary.some(key => key.includes(term)) ? 4 : aliases.some(key => key.includes(term)) ? 5 : -1;
    return rank < 0 ? [] : [{component, rank}];
  }).sort((a, b) => a.rank - b.rank).map(({component}) => component);
}
